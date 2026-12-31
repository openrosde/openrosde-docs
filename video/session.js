// The animation of a session, where the keys of the dashboard start the launch files of the UR5e in simulation.
// The terminal replays 'session.json', which 'scripts/record-session.py' records from a real session, and the arm beside it shows what each launch file adds.

const HEIGHT = 1200;
const SCENES = [{draw: drawSession, start: 0, end: 23.5}];
const DURATION = 23.5;
const POSTER_SECONDS = 20.5;

const COMMAND = 'bash ./RUN-TMUX-SESSION.bash';
const GOOD = '#7FD6A4';
const COLUMNS = 104;
const ROWS = 34;
const SIZE = 19.5;
const ADVANCE = SIZE * 0.6;
const LINE = 24.5;
const TERMINAL = {x: 48, y: 236, width: COLUMNS * ADVANCE + 44, height: ROWS * LINE + 86};
const WORLD = {x: 1348, y: 236, width: 524, height: 560};
const KEYBOARD = {x: 1348, y: 826, width: 524, height: TERMINAL.height - 590};

// Moments of the video and of the recording that belong together, where the time between two of them passes evenly, so that the wait for a launch file passes faster.
const MOMENTS = [[2.4, 0], [4, 2.04], [6.4, 8.1], [6.6, 8.37], [7.2, 9.4], [9.6, 15.4], [9.8, 15.73], [10.4, 16.8], [13, 22.6], [13.2, 23.3], [16.2, 26.17], [16.9, 26.79], [18.2, 27.3], [18.2, 31.71], [23.5, 36]];
const KEYS = [{key: 'l', time: 4}, {key: 'j', time: 6.6}, {key: 'l', time: 7.2}, {key: 'j', time: 9.8}, {key: 'l', time: 10.4}, {key: 'tab', time: 13.2}, {key: 'l', time: 16.2}, {key: 'tab', time: 18.2}];
const [BRINGUP, RVIZ, MOVEIT, TELEOP] = [4.4, 7.7, 10.9, 16.7];

// Moments of the recording that the guides show as a picture of the terminal alone, under the name of its file.
const SCREENSHOTS = {'session-dashboard': 22.48, 'session-panes': 24.12};

let recording = null;

function readRecording(file) {
  recording = file;
}

// Return the hexadecimal color of a number of the 256 colors of a terminal.
function colorOf(number) {
  const base = ['#171421', '#F66151', '#7FD6A4', '#E9AD0C', '#729FFF', '#C061CB', '#33C7DE', '#D0CFCC'];
  const hex = (...parts) => `#${parts.map((part) => part.toString(16).padStart(2, '0')).join('')}`;
  if (number < 16) {
    return base[number % 8];
  }
  if (number > 231) {
    return hex(...Array(3).fill(8 + (number - 232) * 10));
  }
  const levels = [0, 95, 135, 175, 215, 255];
  return hex(levels[Math.floor((number - 16) / 36)], levels[Math.floor((number - 16) / 6) % 6], levels[(number - 16) % 6]);
}

// The quarters that each block character fills, from the top left to the bottom right, and the sides that each line character reaches: left, right, up, and down.
const BLOCKS = {'█': '1111', '▀': '1100', '▄': '0011', '▌': '1010', '▐': '0101', '▖': '0010', '▗': '0001', '▘': '1000', '▝': '0100', '▙': '1011', '▛': '1110', '▜': '1101', '▟': '0111'};
const LINES = {'─': [1, '1100'], '━': [2.4, '1100'], '│': [1, '0011'], '┃': [2.4, '0011'], '┳': [2.4, '1101'], '┻': [2.4, '1110'], '╋': [2.4, '1111']};

// Draw a character that a font leaves gaps around or lacks, or return nothing for one that the font holds.
function drawSymbol(character, x, y, color) {
  const box = (left, top, width, height) => `<rect x="${(x + left).toFixed(2)}" y="${(y + top).toFixed(2)}" width="${width.toFixed(2)}" height="${height.toFixed(2)}" fill="${color}" shape-rendering="crispEdges"/>`;
  const [middle, center] = [ADVANCE / 2, LINE / 2];
  if (BLOCKS[character]) {
    // Overlap the neighbors a little, so that no seam shows between them.
    return [...BLOCKS[character]].map((isFilled, index) => (isFilled === '1' ? box((index % 2) * middle, Math.floor(index / 2) * center, middle + 0.3, center + 0.3) : '')).join('');
  }
  if (LINES[character]) {
    const [weight, [left, right, up, down]] = LINES[character];
    const [start, end] = [left === '1' ? 0 : middle - weight / 2, right === '1' ? ADVANCE + 0.3 : middle + weight / 2];
    const [top, bottom] = [up === '1' ? 0 : center - weight / 2, down === '1' ? LINE + 0.3 : center + weight / 2];
    return (left === '1' || right === '1' ? box(start, center - weight / 2, end - start, weight) : '') + (up === '1' || down === '1' ? box(middle - weight / 2, top, weight, bottom - top) : '');
  }
  if (character === '▸') {
    return `<path d="M${x + 2} ${y + center - 5.5} L${x + 10.5} ${y + center} L${x + 2} ${y + center + 5.5} Z" fill="${color}"/>`;
  }
  if (character === '◌') {
    return `<circle cx="${x + middle}" cy="${y + center}" r="4.6" fill="none" stroke="${color}" stroke-width="1.6" stroke-dasharray="1.6 2.01"/>`;
  }
  return '';
}

// Draw the lines of a screen of the recording from its top left corner.
function drawScreen(numbers) {
  const parts = [];
  numbers.forEach((number, row) => {
    let column = 0;
    const y = row * LINE;
    for (const [content, foreground, background, isBold] of recording.lines[number]) {
      const isReversed = foreground === 'reverse';
      const color = isReversed ? SURFACE : foreground === null ? INK : colorOf(foreground);
      if (isReversed || background !== null) {
        parts.push(`<rect x="${(column * ADVANCE).toFixed(2)}" y="${y}" width="${([...content].length * ADVANCE + 0.3).toFixed(2)}" height="${LINE + 0.3}" fill="${isReversed ? INK : colorOf(background)}" shape-rendering="crispEdges"/>`);
      }
      const letters = [...content].map((character, index) => {
        const symbol = drawSymbol(character, (column + index) * ADVANCE, y, color);
        parts.push(symbol);
        return symbol ? ' ' : character;
      }).join('');
      if (letters.trim()) {
        parts.push(text((column * ADVANCE).toFixed(2), y + LINE * 0.72, SIZE, letters.replace(/&/g, '&amp;').replace(/</g, '&lt;'), {mono: true, weight: isBold ? 700 : 400, anchor: 'start', fill: color}));
      }
      column += [...content].length;
    }
  });
  return parts.join('');
}

function screenAt(seconds) {
  return recording.screens.filter(({time}) => time <= seconds + 0.001).at(-1) ?? recording.screens[0];
}

// Return the time of the recording that a time of the video shows.
function recordedTime(time) {
  const index = MOMENTS.findLastIndex(([start]) => time >= start);
  const [start, recorded] = MOMENTS[index];
  const [end, last] = MOMENTS[index + 1] ?? [start + 1, recorded];
  return recorded + (last - recorded) * ramp(time, start, end);
}

function drawWindow({x, y, width, height}, name) {
  return `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="26" fill="${SURFACE}" stroke="${BORDER}" stroke-width="3"/>`
    + [0, 1, 2].map((dot) => `<circle cx="${x + 34 + dot * 26}" cy="${y + 34}" r="8" fill="${BORDER}"/>`).join('') + text(x + 118, y + 42, 23, name, {anchor: 'start', weight: 500, fill: MUTED});
}

function drawKeyboard(time) {
  return [{key: 'j', cap: 'j', width: 62, name: 'Next launch file'}, {key: 'l', cap: 'l', width: 62, name: 'Start as local'}, {key: 'tab', cap: time < 17 ? 'Ctrl+b 1' : 'Ctrl+b 0', width: 172, name: 'Go to a tab'}].map(({key, cap, width, name}, index) => {
    const pressed = Math.max(0, ...KEYS.filter((press) => press.key === key).map((press) => (time >= press.time - 0.12 ? 1 - ramp(time, press.time + 0.1, press.time + 0.6) : 0)));
    const x = KEYBOARD.x + 34;
    const y = KEYBOARD.y + 72 + index * 80 + 4 * pressed;
    return `<rect x="${x}" y="${y}" width="${width}" height="60" rx="14" fill="${pressed > 0 ? ACCENT : '#1C1F3D'}" stroke="${BORDER}" stroke-width="3"/>`
      + text(x + width / 2, y + 40, 28, cap, {mono: true, weight: 500, fill: pressed > 0 ? '#111536' : INK})
      + text(x + 200, y + 40, 28, name, {anchor: 'start', weight: 500, fill: pressed > 0 ? INK : MUTED});
  }).join('');
}

// Return the angles of the arm between its two poses, from 0 to 1, and with the small circle that a person draws with the teleoperation.
function poseAt(progress, circle = 0, phase = 0) {
  const shoulder = -6 * progress + 5 * circle * Math.sin(phase);
  const elbow = -44 * progress + 9 * circle * Math.cos(phase);
  return {shoulder, elbow, wrist: 0, tool: -shoulder - elbow};
}

// Return where the tip of the tool stands in the silhouette for the angles of the arm.
function tipAt(angles) {
  let [x, y] = [188, 140];
  for (let name = 'tool'; name; name = RIGS.ur5e.links[name].parent) {
    const [pivotX, pivotY] = RIGS.ur5e.links[name].pivot;
    const angle = (angles[name] * Math.PI) / 180;
    [x, y] = [pivotX + (x - pivotX) * Math.cos(angle) - (y - pivotY) * Math.sin(angle), pivotY + (x - pivotX) * Math.sin(angle) + (y - pivotY) * Math.cos(angle)];
  }
  return [x, y];
}

function drawAxes(x, y, length, shown) {
  return [[1, 0, '#F27A7A'], [0, -1, '#7FD6A4'], [-0.62, 0.55, '#729FFF']].map(([stepX, stepY, color]) => `<path d="M${x} ${y} l${stepX * length * shown} ${stepY * length * shown}" stroke="${color}" stroke-width="6" stroke-linecap="round"/>`).join('');
}

function drawWorld(time) {
  const lines = [];
  for (let line = -6; line <= 6; line += 1) {
    lines.push(`M${262 + line * 26} 396 L${262 + line * 41} 540`);
  }
  for (const y of [396, 418, 449, 489, 540]) {
    const half = 6 * (26 + (15 * (y - 396)) / 144);
    lines.push(`M${262 - half} ${y} H${262 + half}`);
  }
  const scale = 1.6;
  const ground = {x: 232, y: 490};
  const place = ([x, y]) => [ground.x + (x - 128) * scale, ground.y + (y - 228) * scale];
  const spawned = ramp(time, BRINGUP, BRINGUP + 0.5);
  const framed = smooth(ramp(time, RVIZ, RVIZ + 0.6));
  const planned = smooth(ramp(time, MOVEIT, MOVEIT + 0.7));
  const progress = smooth(ramp(time, MOVEIT + 0.9, MOVEIT + 2.5)) - smooth(ramp(time, MOVEIT + 3.3, MOVEIT + 4.9));
  const steered = smooth(ramp(time, TELEOP, TELEOP + 0.7));
  const angles = poseAt(progress + 0.35 * steered, steered, 2.4 * (time - TELEOP));
  const path = Array.from({length: 41}, (_, index) => place(tipAt(poseAt((index / 40) * planned))).map((value) => value.toFixed(1)).join(' '));
  const [goalX, goalY] = place(tipAt(poseAt(1)));
  const [tipX, tipY] = place(tipAt(angles));
  const goal = planned > 0 ? `<g opacity="${1 - steered}"><path d="M${path.join(' L')}" fill="none" stroke="${ACCENT}" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 13"/><circle cx="${goalX}" cy="${goalY}" r="${(15 + 3 * wave(time, 1)) * planned}" fill="none" stroke="${ACCENT}" stroke-width="5"/></g>` : '';
  const arrows = steered > 0 ? [0, 90, 180, 270].map((angle) => `<path transform="translate(${tipX} ${tipY}) rotate(${angle})" d="M30 0 H54 M45 -9 L55 0 L45 9" fill="none" stroke="${ACCENT}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="${steered}"/>`).join('') : '';
  return `<g transform="translate(${WORLD.x} ${WORLD.y})"><path d="${lines.join(' ')}" stroke="${PRIMARY}" stroke-opacity="0.35" stroke-width="3" fill="none"/>`
    + (spawned > 0 ? robot('ur5e', time, ground.x, ground.y, scale * Math.max(0.01, settle(spawned)), clamp(spawned * 2), angles) : '')
    + goal + (framed > 0 ? drawAxes(...place([108, 226]), 64, framed) + drawAxes(tipX, tipY, 42 * (1 - 0.35 * steered), framed) : '') + arrows + '</g>';
}

function drawSession(time) {
  const shown = smooth(ramp(time, 0.2, 0.8));
  const letters = COMMAND.slice(0, Math.ceil(ramp(time, 0.9, 2) * COMMAND.length));
  const prompt = text(0, LINE * 0.72, SIZE, `$ ${letters}`, {mono: true, weight: 500, anchor: 'start'}) + `<rect x="${(letters.length + 2) * ADVANCE + 2}" y="2" width="10" height="${LINE - 4}" fill="${ACCENT}"/>`;
  const captions = [[0.1, 'One command opens the session'], [3.4, 'One key starts each launch file'], [13.2, 'Each launch file has its own pane'], [18.2, 'The robot is ready']];
  const [since, caption] = captions.filter(([start]) => time >= start).at(-1) ?? captions[0];
  return text(WIDTH / 2, 150, 84, caption, {weight: 700, opacity: smooth(ramp(time, since, since + 0.4))})
    + group(drawWindow(TERMINAL, 'Terminal') + drawWindow(WORLD, 'Simulation') + drawWindow(KEYBOARD, 'Keys') + drawKeyboard(time) + drawWorld(time)
      + group(time >= 2.4 ? drawScreen(screenAt(recordedTime(time)).lines) : prompt, {x: TERMINAL.x + 22, y: TERMINAL.y + 62}), {opacity: shown});
}

// Draw the terminal alone at a time of the recording, on a transparent background.
function drawScreenshot(seconds) {
  const margin = 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${TERMINAL.width + 2 * margin}" height="${TERMINAL.height + 2 * margin}" viewBox="${TERMINAL.x - margin} ${TERMINAL.y - margin} ${TERMINAL.width + 2 * margin} ${TERMINAL.height + 2 * margin}">${drawWindow(TERMINAL, 'Terminal')}${group(drawScreen(screenAt(seconds).lines), {x: TERMINAL.x + 22, y: TERMINAL.y + 62})}</svg>`;
}
