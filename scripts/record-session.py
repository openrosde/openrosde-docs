#!/usr/bin/env python3
"""Record a session of OpenRoSDE in simulation for the animation and the pictures of the website, into 'video/session.json'.

It opens the session in a 'tmux' server of its own, starts the launch files of the tab 'Robot' with the keys of the dashboard, and the last one in its own pane, then closes the session.

Usage: python3 scripts/record-session.py <core> <project> [<file>]

<core>: Path to a checkout of https://github.com/openrosde/openrosde on Ubuntu, whose selected setup has its images and its workspaces built.
<project>: Name of the Docker project of the session.
<file>: File to write.
        Default value is 'video/session.json' of this repository.

It runs the layout 'default-gazebo' alone, so it never reaches a real robot, and it needs Python 3.8 and 'tmux'.
"""

import json
import os
import re
import subprocess
import sys
import tempfile
import time
from pathlib import Path

COLUMNS, ROWS = 104, 34
LAYOUT = "default-gazebo"
SECONDS_PER_SCREEN = 0.2


def run(*command, **options):
    return subprocess.run(command, stdout=subprocess.PIPE, stderr=subprocess.PIPE, universal_newlines=True, **options)


class Recorder:
    """Drives a terminal inside a private 'tmux' server, and keeps each of its screens that differs from the last one."""

    def __init__(self, core, project, folder):
        self.core, self.project = core, project
        # The outer server is the terminal of the viewer, and the inner one holds the session itself.
        self.outer, self.inner = ({**os.environ, "TMUX_TMPDIR": str(folder / name), "TERM": "xterm-256color"} for name in ("outer", "inner"))
        for environment in (self.outer, self.inner):
            environment.pop("TMUX", None)
            Path(environment["TMUX_TMPDIR"]).mkdir()
        self.keys, self.screens, self.lines, self.started_at = [], [], {}, None

    def open(self):
        command = f"env -u TMUX TMUX_TMPDIR='{self.inner['TMUX_TMPDIR']}' TERM=tmux-256color bash ./RUN-TMUX-SESSION.bash {self.project} {LAYOUT}"
        run("tmux", "new-session", "-d", "-s", "viewer", "-x", str(COLUMNS), "-y", str(ROWS), command, cwd=self.core, env=self.outer)
        run("tmux", "set-option", "-t", "=viewer:", "status", "off", env=self.outer)
        run("tmux", "resize-window", "-t", "=viewer:", "-x", str(COLUMNS), "-y", str(ROWS), env=self.outer)
        self.wait(lambda text: text.count("Waiting") >= 5, 120)
        self.started_at = time.monotonic()

    def capture(self, *options):
        return run("tmux", "capture-pane", *options, "-p", "-t", "=viewer:", env=self.outer).stdout

    def wait(self, is_ready, timeout, hold=0):
        """Record until the screen is ready, then for the seconds of 'hold'."""
        deadline = time.monotonic() + timeout
        while True:
            self.keep(self.capture("-e", "-N"))
            screen = self.capture()
            if is_ready(screen):
                break
            if time.monotonic() > deadline:
                raise SystemExit(f"The screen never became ready:\n{screen}")
            time.sleep(SECONDS_PER_SCREEN)
        end = time.monotonic() + hold
        while time.monotonic() < end:
            time.sleep(SECONDS_PER_SCREEN)
            self.keep(self.capture("-e", "-N"))

    def keep(self, screen):
        if self.started_at is None:
            return
        numbers = [self.lines.setdefault(json.dumps(runs, ensure_ascii=False, separators=(",", ":")), len(self.lines)) for runs in read_runs(screen)]
        if not self.screens or self.screens[-1]["lines"] != numbers:
            self.screens.append({"time": round(time.monotonic() - self.started_at, 2), "lines": numbers})

    def press(self, *keys, name):
        self.keys.append({"time": round(time.monotonic() - self.started_at, 2), "key": name})
        run("tmux", "send-keys", "-t", "=viewer:", *keys, env=self.outer)

    def close(self):
        print(run("./openrosde", "close", "--project", self.project, cwd=self.core, env=self.inner).stdout)
        run("tmux", "kill-server", env=self.outer)
        run("tmux", "kill-server", env=self.inner)

    def save(self, file):
        lines = ",\n".join(self.lines)
        file.write_text(f'{{"columns":{COLUMNS},"rows":{ROWS},\n"keys":{json.dumps(self.keys)},\n"screens":{json.dumps(self.screens, separators=(",", ":"))},\n"lines":[\n{lines}\n]}}\n', encoding="utf-8")
        print(f"Recorded {len(self.screens)} screens over {self.screens[-1]['time']} seconds into '{file}'.")


def read_runs(screen):
    """Return each line of a screen as its runs of one style, as the text, the color of the text, the color behind it, and whether it is bold."""
    color = background = None
    is_bold = is_reversed = False
    lines = []
    for line in screen.rstrip("\n").split("\n"):
        runs = []
        for part in re.split(r"(\x1b\[[0-9;:]*m)", line):
            match = re.fullmatch(r"\x1b\[([0-9;:]*)m", part)
            if not match:
                part = re.sub(r"\x1b[()][0B]|[\x0e\x0f]", "", part)
                if part:
                    runs.append([part, "reverse" if is_reversed else color, background, int(is_bold)])
                continue
            codes = [int(code or 0) for code in re.split("[;:]", match.group(1))]
            while codes:
                code = codes.pop(0)
                if code == 0:
                    color = background = None
                    is_bold = is_reversed = False
                elif code in (1, 22):
                    is_bold = code == 1
                elif code in (7, 27):
                    is_reversed = code == 7
                elif code in (38, 48):
                    codes.pop(0)
                    color, background = (codes.pop(0), background) if code == 38 else (color, codes.pop(0))
                elif code in (39, 49):
                    color, background = (None, background) if code == 39 else (color, None)
                elif 30 <= code <= 37 or 90 <= code <= 97:
                    color = code - 30 if code < 90 else code - 82
                elif 40 <= code <= 47 or 100 <= code <= 107:
                    background = code - 40 if code < 100 else code - 92
        lines.append(runs)
    return lines


def main():
    if len(sys.argv) not in (3, 4):
        raise SystemExit(__doc__)
    file = Path(sys.argv[3]) if len(sys.argv) == 4 else Path(__file__).resolve().parent.parent / "video/session.json"
    with tempfile.TemporaryDirectory(prefix="openrosde-record-") as folder:
        recorder = Recorder(Path(sys.argv[1]).resolve(), sys.argv[2], Path(folder))
        try:
            recorder.open()
            recorder.wait(lambda text: True, 5, hold=2)
            launch_count = len(re.findall(r"\b1\.\d+ ", recorder.capture()))
            # Start every launch file but the last one from the dashboard.
            for index in range(launch_count - 1):
                if index:
                    recorder.press("j", name="j")
                    recorder.wait(lambda text: True, 5, hold=1)
                recorder.press("l", name="l")
                recorder.wait(lambda text, count=index + 1: text.count("Running, local") >= count, 90, hold=6)
            # Start the last one in its own pane, which is the current one of the tab, then come back.
            recorder.press("C-b", "1", name="1")
            recorder.wait(lambda text: f"1.{launch_count} " in text, 5, hold=3)
            recorder.press("l", name="l")
            recorder.wait(lambda text: text.count("Running, local") >= launch_count, 90, hold=5)
            recorder.press("C-b", "0", name="0")
            recorder.wait(lambda text: "Launch File" in text, 5, hold=5)
        finally:
            recorder.close()
        recorder.save(file)


if __name__ == "__main__":
    main()
