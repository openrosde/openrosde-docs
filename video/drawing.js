// What the animations of the website share: the colors, the robots, and the picture of one moment.
// 'drawFrame(seconds)' returns the picture of one moment, from the time alone, so 'scripts/render-website-videos.mjs' renders the same video every time.
// Each animation, such as 'introduction.js', sets 'HEIGHT', 'SCENES', 'DURATION', and 'POSTER_SECONDS'.
// The robots are the silhouettes of 'static/img/robots/', and 'RIGS' names the joints of each one, so a silhouette that changes its shapes needs its rig checked here.

const WIDTH = 1920;
const INK = '#E9EAF6';
const MUTED = '#A0A5BF';
const ACCENT = '#99C5FF';
const PRIMARY = '#8092F0';
const SURFACE = '#13152A';
const BORDER = '#2E3152';
const BACKGROUND = '#0B0C1A';
const FADE = 0.35;

const clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
const ramp = (time, start, end) => clamp((time - start) / (end - start));
const smooth = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
const settle = (x) => 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2;
const wave = (time, period, phase = 0) => Math.sin(2 * Math.PI * (time / period + phase));

function text(x, y, size, content, {fill = INK, weight = 600, anchor = 'middle', mono = false, opacity = 1} = {}) {
  const family = mono ? "'JetBrains Mono', monospace" : 'Inter, sans-serif';
  return `<text x="${x}" y="${y}" font-family="${family}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" opacity="${opacity}" xml:space="preserve"${mono ? '' : ' letter-spacing="-0.02em"'}>${content}</text>`;
}

function group(content, {x = 0, y = 0, scale = 1, opacity = 1} = {}) {
  return `<g transform="translate(${x} ${y}) scale(${scale})" opacity="${opacity}">${content}</g>`;
}

function title(time, content) {
  const shown = smooth(ramp(time, 0.1, 0.7));
  return text(WIDTH / 2, 178 + 30 * (1 - shown), 88, content, {weight: 700, opacity: shown});
}

// Robots

// 'links' holds the pivot of each joint in the coordinates of the silhouette, and its parent.
// 'shapes' holds the link of each shape, in the order of the file, and a shape without one stays with the body.
const RIGS = {
  ur5e: {
    links: {shoulder: {pivot: [108, 168]}, elbow: {pivot: [74, 84], parent: 'shoulder'}, wrist: {pivot: [176, 58], parent: 'elbow'}, tool: {pivot: [188, 100], parent: 'wrist'}},
    shapes: [, , 'shoulder', 'elbow', 'wrist', 'tool', 'shoulder', 'elbow', 'wrist', 'tool', 'shoulder', 'elbow', 'wrist'],
    pose: (time) => {
      const shoulder = 11 * wave(time, 4);
      const elbow = -15 * wave(time, 4, 0.12);
      return {shoulder, elbow, wrist: 9 * wave(time, 4, 0.3), tool: -shoulder - elbow - 9 * wave(time, 4, 0.3)};
    },
  },
  fetch: {
    links: {head: {pivot: [87, 56]}, upper: {pivot: [104, 112]}, elbow: {pivot: [146, 96], parent: 'upper'}, wrist: {pivot: [176, 134], parent: 'elbow'}},
    shapes: [, , , , 'head', 'head', 'upper', 'elbow', 'wrist', 'upper', 'elbow', 'wrist', 'wrist'],
    pose: (time) => ({head: 5 * wave(time, 3), upper: -12 * wave(time, 2.6), elbow: 18 * wave(time, 2.6, 0.1), wrist: -14 * wave(time, 2.6, 0.2)}),
  },
  sciurus17: {
    links: {arm: {pivot: [86, 104]}, elbow: {pivot: [46, 108], parent: 'arm'}, wrist: {pivot: [38, 158], parent: 'elbow'}, head: {pivot: [128, 84]}},
    shapes: ['arm', 'elbow', 'wrist', 'elbow', 'wrist', 'wrist', ['arm', 'elbow', 'wrist', 'elbow', 'wrist', 'wrist'], , , , , 'head', 'head', 'head', 'head'],
    pose: (time, side) => {
      const phase = side === 'mirrored' ? 0.5 : 0;
      return {arm: 9 + 9 * wave(time, 2.4, phase), elbow: 16 * wave(time, 2.4, phase + 0.1), wrist: 16 * wave(time, 1.2, phase), head: 5 * wave(time, 3.2)};
    },
  },
  cobotta: {
    links: {lower: {pivot: [98, 190]}, upper: {pivot: [90, 88], parent: 'lower'}, tool: {pivot: [188, 80], parent: 'upper'}},
    shapes: ['lower', 'upper', 'upper', 'upper', , 'tool', 'tool', 'tool', 'tool'],
    pose: (time) => {
      const lower = 7 * wave(time, 2.8);
      const upper = 12 * wave(time, 2.8, 0.15);
      return {lower, upper, tool: -lower - upper};
    },
  },
  hsr: {
    links: {head: {pivot: [116, 74]}, arm: {pivot: [138, 128]}, elbow: {pivot: [176, 150], parent: 'arm'}},
    shapes: [, , , 'head', 'head', 'head', 'head', 'head', 'arm', 'elbow', 'arm', 'elbow', 'elbow'],
    pose: (time) => ({head: 6 * wave(time, 3), arm: -8 - 10 * wave(time, 1.8), elbow: 16 * wave(time, 1.8, 0.1)}),
  },
  'reachy-mini': {
    links: {head: {pivot: [128, 132]}, left: {pivot: [96, 62], parent: 'head'}, right: {pivot: [160, 62], parent: 'head'}},
    shapes: ['left', 'right', 'left', 'right', , , 'head', 'head', 'head', 'head', 'head', 'head', 'head', 'head'],
    pose: (time) => ({head: 9 * wave(time, 1.8), left: 16 * wave(time, 0.9, 0.2), right: 16 * wave(time, 0.9, 0.6)}),
  },
  spacenav: {
    links: {cap: {pivot: [128, 176]}},
    shapes: [, , , 'cap', 'cap'],
    pose: (time) => ({cap: 7 * wave(time, 4, 0.05)}),
  },
};

// Robots without joints drive back and forth instead, by this distance.
const DRIVES = {turtlebot3: 14, kachaka: 14};
const shapesOfRobots = {};
let sharedDefinitions = '';

// Read the silhouettes, given as the text of each SVG by name.
function readSilhouettes(files) {
  for (const [name, file] of Object.entries(files)) {
    const root = new DOMParser().parseFromString(file, 'image/svg+xml').documentElement;
    const definitions = root.querySelector('defs');
    sharedDefinitions += definitions.innerHTML;
    shapesOfRobots[name] = [...root.children].filter((child) => child !== definitions).map((child) => (child.tagName === 'g' ? {transform: child.getAttribute('transform'), shapes: [...child.children].map((shape) => shape.outerHTML)} : child.outerHTML));
  }
}

function drawShape(shape, link, rig, angles) {
  let transform = '';
  for (let name = link; name; name = rig.links[name].parent) {
    transform = `rotate(${angles[name].toFixed(3)} ${rig.links[name].pivot.join(' ')}) ${transform}`;
  }
  return transform ? `<g transform="${transform}">${shape}</g>` : shape;
}

// Draw a robot that stands on the ground at 'x' and 'y'.
function robot(name, time, x, y, scale, opacity = 1) {
  const rig = RIGS[name] ?? {links: {}, shapes: [], pose: () => ({})};
  const content = shapesOfRobots[name].map((shape, index) => {
    const link = rig.shapes[index];
    if (typeof shape === 'string') {
      return drawShape(shape, link, rig, rig.pose(time));
    }
    return `<g transform="${shape.transform}">${shape.shapes.map((part, part_index) => drawShape(part, link?.[part_index], rig, rig.pose(time, 'mirrored'))).join('')}</g>`;
  });
  return group(`<ellipse cx="128" cy="230" rx="96" ry="7" fill="#000000" opacity="0.28"/>${content.join('')}`, {x: x + ((DRIVES[name] ?? 0) * wave(time, 3) - 128) * scale, y: y - 228 * scale, scale, opacity});
}

// Draw a robot that keeps its place and its joints still, for an animation that moves it itself.
function robotStanding(name, x, y, scale) {
  return robot(name, 0, x, y, scale);
}

// Draw the whole picture at a time in seconds.
function drawFrame(seconds) {
  const gradient = (name, stops) => `<linearGradient id="${name}" x1="0" y1="0" x2="1" y2="1">${stops.map(([offset, color]) => `<stop offset="${offset}" stop-color="${color}"/>`).join('')}</linearGradient>`;
  const logoGradient = (name, stops) => `<linearGradient id="logo-${name}" x1="194.853" y1="147.427" x2="5.147" y2="52.573" gradientUnits="userSpaceOnUse">${stops.map(([offset, color]) => `<stop offset="${offset}" stop-color="${color}"/>`).join('')}</linearGradient>`;
  const definitions = sharedDefinitions
    + logoGradient('back', [[0, '#D9D9D9'], [0.5, '#5E5FC2'], [1, '#D9D9D9']])
    + logoGradient('front', [[0, '#729FFF'], [0.5, '#5E5FC2'], [1, '#729FFF']])
    + logoGradient('over', [[0.25, '#99C5FF'], [0.5, '#8092F0'], [0.75, '#99C5FF']])
    + gradient('layer-back', [[0, '#7879CB'], [1, '#5E5FC2']])
    + gradient('layer-front', [[0, '#729FFF'], [1, '#5E5FC2']])
    + gradient('layer-over', [[0, '#99C5FF'], [1, '#8092F0']])
    + '<radialGradient id="glow" cx="0.5" cy="0.42" r="0.62"><stop offset="0" stop-color="#5E5FC2" stop-opacity="0.32"/><stop offset="1" stop-color="#5E5FC2" stop-opacity="0"/></radialGradient>'
    + '<pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse"><path d="M80 0 H0 V80" fill="none" stroke="#8092F0" stroke-opacity="0.07" stroke-width="2"/></pattern>';
  const scenes = SCENES.filter(({start, end}) => seconds >= start && seconds < end).map((scene) => {
    const time = seconds - scene.start;
    return `<g opacity="${Math.min(ramp(time, 0, FADE), ramp(scene.end - seconds, 0, FADE))}">${scene.draw(time)}</g>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}"><defs>${definitions}</defs><rect width="${WIDTH}" height="${HEIGHT}" fill="${BACKGROUND}"/><rect width="${WIDTH}" height="${HEIGHT}" fill="url(#grid)"/><rect width="${WIDTH}" height="${HEIGHT}" fill="url(#glow)"/>${scenes.join('')}</svg>`;
}
