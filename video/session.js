// The animation of a session, where one key of the dashboard starts each launch file of the TurtleBot3 in simulation.
// The rows, the states, and the marks are those of the dashboard, as 'docs/guides/command-line.md' describes it.

const HEIGHT = 1080;
const SCENES = [{draw: drawSession, start: 0, end: 16}];
const DURATION = 16;
const POSTER_SECONDS = 12.6;

const COMMAND = 'bash ./RUN-TMUX-SESSION.bash';
const GOOD = '#7FD6A4';
const ROWS = [
  {pane: 'robot.1', file: 'turtlebot3_bringup_default_gazebo.launch.py', start: 4.2},
  {pane: 'robot.2', file: 'turtlebot3_rviz_default_gazebo.launch.xml', start: 6.6},
  {pane: 'robot.3', file: 'turtlebot3_navigation_default_gazebo.launch.xml', start: 9},
];
// Moments when a person presses a key, 'j' for the next launch file and 'l' to start it as local.
const KEYS = [{key: 'l', time: 4}, {key: 'j', time: 5.6}, {key: 'l', time: 6.4}, {key: 'j', time: 8}, {key: 'l', time: 8.8}];
const TERMINAL = {x: 80, y: 290, width: 1160, height: 640};
const WORLD = {x: 1290, y: 290, width: 550, height: 640};
const SIZE = 25;
const ADVANCE = SIZE * 0.6;

// Write a line of the terminal at a column and a row.
function cell(column, row, content, options = {}) {
  return text(TERMINAL.x + 34 + column * ADVANCE, TERMINAL.y + 118 + row * 46, SIZE, content, {mono: true, weight: 500, anchor: 'start', ...options});
}

function formatSeconds(seconds) {
  return `0:00:${String(Math.floor(seconds)).padStart(2, '0')}`;
}

function drawDashboard(time) {
  const selected = KEYS.filter(({key, time: pressed}) => key === 'j' && time >= pressed).length;
  const rows = ROWS.map(({pane, file, start}, index) => {
    const isRunning = time >= start + 0.4;
    const since = isRunning ? cell(30, 5 + index, formatSeconds(time - start - 0.4)) : '';
    const flash = isRunning ? 1 - ramp(time, start + 0.4, start + 1.3) : 0;
    return `<rect x="${TERMINAL.x + 18}" y="${TERMINAL.y + 118 + (5 + index) * 46 - 33}" width="${TERMINAL.width - 36}" height="46" rx="10" fill="${GOOD}" opacity="${0.22 * flash}"/>`
      + cell(0, 5 + index, index === selected ? '&gt;' : '', {fill: ACCENT})
      + cell(2, 5 + index, pane)
      + cell(12, 5 + index, isRunning ? '▸ running' : '◌ waiting', {fill: isRunning ? GOOD : MUTED})
      + since + cell(39, 5 + index, file.length > 33 ? `${file.slice(0, 32)}…` : file);
  });
  return `<rect x="${TERMINAL.x + 18}" y="${TERMINAL.y + 84}" width="${TERMINAL.width - 36}" height="48" rx="10" fill="#5E5FC2"/>`
    + cell(1, 0, 'OpenRoSDE  turtlebot3-ros2 / default-gazebo', {weight: 700, fill: '#FFFFFF'})
    + cell(60, 0, `up ${formatSeconds(time - 2.4)}`, {fill: '#FFFFFF'})
    + cell(1, 1.15, 'ROS 2 Lyrical  domain 30  this machine only', {fill: MUTED})
    + cell(1, 2.1, 'container running', {fill: MUTED})
    + `<path d="M${TERMINAL.x + 34} ${TERMINAL.y + 243} H${TERMINAL.x + TERMINAL.width - 34}" stroke="${BORDER}" stroke-width="3"/>`
    + cell(2, 4, 'PANE') + cell(12, 4, 'STATE') + cell(30, 4, 'SINCE') + cell(39, 4, 'LAUNCH FILE')
    + rows.join('');
}

function drawKeys(time) {
  return [{key: 'j', name: 'next'}, {key: 'l', name: 'start'}].map(({key, name}, index) => {
    const pressed = Math.max(0, ...KEYS.filter((press) => press.key === key).map((press) => (time >= press.time ? 1 - ramp(time, press.time, press.time + 0.45) : 0)));
    const x = TERMINAL.x + 34 + index * 250;
    const y = TERMINAL.y + TERMINAL.height - 104 + 5 * pressed;
    return `<rect x="${x}" y="${y}" width="66" height="66" rx="16" fill="${pressed > 0 ? ACCENT : '#1C1F3D'}" stroke="${BORDER}" stroke-width="4"/>`
      + text(x + 33, y + 45, 34, key, {mono: true, weight: 500, fill: pressed > 0 ? '#111536' : INK})
      + text(x + 88, y + 43, 32, name, {anchor: 'start', weight: 500, fill: MUTED});
  }).join('');
}

function drawWorld(time) {
  const lines = [];
  for (let line = -6; line <= 6; line += 1) {
    lines.push(`M${275 + line * 24} 300 L${275 + line * 43} 610`);
  }
  for (const y of [300, 340, 392, 462, 550, 610]) {
    const half = 6 * (24 + (19 * (y - 300)) / 310);
    lines.push(`M${275 - half} ${y} H${275 + half}`);
  }
  const [bringup, rviz, navigation] = ROWS.map(({start}) => start + 0.4);
  const spawned = ramp(time, bringup, bringup + 0.5);
  const scanned = ramp(time, rviz, rviz + 0.5);
  const target = ramp(time, navigation, navigation + 0.4);
  const driven = smooth(ramp(time, navigation + 0.7, navigation + 3.1));
  const arrived = ramp(time, navigation + 3.1, navigation + 3.5);
  const x = 175 + 190 * driven;
  const y = 540 - 100 * driven;
  const scale = 0.8 - 0.16 * driven;
  const beams = Array.from({length: 13}, (_, index) => {
    const angle = Math.PI * (index / 12) + 0.05 * wave(time, 1.4);
    const length = (150 + 40 * wave(time, 2.2, index / 5)) * scanned;
    return `M${x} ${y - 100 * scale} L${x - Math.cos(angle) * length} ${y - 100 * scale - Math.sin(angle) * length}`;
  });
  const flag = target > 0 ? `<g transform="translate(365 ${440 - 70 * (1 - settle(target))})" opacity="${target * (1 - arrived)}"><path d="M0 0 V-120" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M4 -120 L74 -96 L4 -70 Z" fill="${ACCENT}"/></g><ellipse cx="365" cy="442" rx="${46 + 5 * wave(time, 1)}" ry="13" fill="none" stroke="${ACCENT}" stroke-width="5" opacity="${target}"/>` : '';
  const check = arrived > 0 ? group(`<circle r="34" fill="${GOOD}"/><path d="M-15 1 L-4 12 L16 -10" fill="none" stroke="#111536" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`, {x: 365, y: 250, scale: settle(arrived)}) : '';
  return `<g transform="translate(${WORLD.x} ${WORLD.y})"><path d="${lines.join(' ')}" stroke="${PRIMARY}" stroke-opacity="0.35" stroke-width="3" fill="none"/>`
    + `<path d="${beams.join(' ')}" stroke="${ACCENT}" stroke-opacity="${0.5 * scanned}" stroke-width="3" stroke-linecap="round" fill="none"/>`
    + flag
    + (spawned > 0 ? group(robotStanding('turtlebot3', x, y, scale * Math.max(0.01, settle(spawned))), {opacity: clamp(spawned * 2)}) : '')
    + check + '</g>';
}

function drawSession(time) {
  const shown = smooth(ramp(time, 0.2, 0.8));
  const window = ({x, y, width, height}, name) => `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="30" fill="${SURFACE}" stroke="${BORDER}" stroke-width="4"/>`
    + [0, 1, 2].map((dot) => `<circle cx="${x + 40 + dot * 30}" cy="${y + 40}" r="9" fill="${BORDER}"/>`).join('') + text(x + 140, y + 50, 26, name, {anchor: 'start', weight: 500, fill: MUTED});
  const letters = COMMAND.slice(0, Math.ceil(ramp(time, 0.9, 2) * COMMAND.length));
  const isOpen = time >= 2.4;
  const cursor = `<rect x="${TERMINAL.x + 34 + (letters.length + 2) * ADVANCE + 3}" y="${TERMINAL.y + 95}" width="13" height="29" fill="${ACCENT}"/>`;
  const caption = ['One command opens the session', 'One key starts each launch file', 'The robot is ready'][time < 3.4 ? 0 : time < 13 ? 1 : 2];
  const since = time < 3.4 ? time - 0.1 : time < 13 ? time - 3.4 : time - 13;
  return text(WIDTH / 2, 185, 84, caption, {weight: 700, opacity: smooth(ramp(since, 0, 0.4))})
    + group(window(TERMINAL, 'Dashboard') + window(WORLD, 'Simulation') + (isOpen ? drawDashboard(time) + drawKeys(time) : cell(0, 0, `$ ${letters}`) + cursor) + drawWorld(time), {opacity: shown});
}
