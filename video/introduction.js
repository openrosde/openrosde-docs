// The animation of the hero of the front page, which introduces OpenRoSDE.

const HEIGHT = 1200;

// Scenes in seconds, each one fading into the next.
const SCENES = [
  {draw: drawLogo, start: 0, end: 3.8},
  {draw: drawContainer, start: 3.8, end: 9.8},
  {draw: drawSwitch, start: 9.8, end: 18.2},
  {draw: drawSession, start: 18.2, end: 23.4},
  {draw: drawRobots, start: 23.4, end: 28},
];
const DURATION = 28;
const POSTER_SECONDS = 27;

function drawLogo(time) {
  const petals = [
    ['back', 'M186.488,86.217l-77.89285,44.97153l-0.93215,-1.61453c-2.065,-3.577 -2.065,-7.983 0,-11.56l29.169,-50.522c5.913,-10.242 -5.549,-21.705 -15.791,-15.791l-29.63615,17.11047l-28.23685,-48.90747c-5.913,-10.242 5.549,-21.704 15.791,-15.791l107.529,62.082c7.707,4.449 7.707,15.573 0,20.022z', 190, -110, 0.1],
    ['front', 'M13.512,113.783l77.89285,-44.97153l0.93215,1.61453c2.065,3.577 2.065,7.983 0,11.56l-29.169,50.522c-5.913,10.242 5.549,21.705 15.791,15.791l29.63615,-17.11047l28.23685,48.90747c5.913,10.242 -5.549,21.704 -15.791,15.791l-107.529,-62.082c-7.707,-4.449 -7.707,-15.573 0,-20.022z', -190, 110, 0.25],
    ['over', 'M121.041,51.701c10.242,-5.914 21.704,5.549 15.791,15.791l-29.169,50.522c-2.065,3.577 -2.065,7.983 0,11.56l0.93215,1.61453l-29.63615,17.11047c-10.242,5.914 -21.704,-5.549 -15.791,-15.791l29.169,-50.522c2.065,-3.577 2.065,-7.983 0,-11.56l-0.93215,-1.61453z', 0, 0, 0.75],
  ].map(([name, path, x, y, start]) => {
    const shown = smooth(ramp(time, start, start + 0.8));
    return `<path d="${path}" fill="url(#logo-${name})" opacity="${shown}" transform="translate(${x * (1 - shown)} ${y * (1 - shown)})"/>`;
  });
  const name = smooth(ramp(time, 1.2, 1.8));
  const line = smooth(ramp(time, 1.6, 2.2));
  return group(petals.join(''), {x: WIDTH / 2 - 100 * 2.5, y: 150, scale: 2.5})
    + text(WIDTH / 2, 850 + 30 * (1 - name), 168, 'OpenRoSDE', {weight: 700, opacity: name})
    + text(WIDTH / 2, 965 + 24 * (1 - line), 62, 'The same robotics environment for every contributor', {fill: MUTED, weight: 500, opacity: line});
}

const LAYERS = [
  {name: 'openrosde-base-ros1', detail: 'Ubuntu, ROS, and Gazebo', fill: 'back'},
  {name: 'ur5e-ros1-devel', detail: 'One robot and its drivers', fill: 'front'},
  {name: 'user-devel', detail: 'Your own packages', fill: 'over'},
];

// Draw the three layers, each one naming its image and what it holds by the opacity 'named'.
function drawLayers(time, named) {
  return LAYERS.map((layer, index) => {
    const start = 0.6 + 0.55 * index;
    const shown = ramp(time, start, start + 0.5);
    const y = -160 * index - 260 * (1 - settle(shown));
    const label = layer.fill === 'over' ? '#111536' : '#FFFFFF';
    const words = named > 0 ? group(text(-650, y - 55, 52, layer.name, {mono: true, weight: 500, anchor: 'start', fill: label}) + text(650, y - 56, 48, layer.detail, {weight: 500, anchor: 'end', fill: label}), {opacity: named}) : '';
    return `<g opacity="${clamp(shown * 2)}"><rect x="-700" y="${y - 142}" width="1400" height="142" rx="34" fill="url(#layer-${layer.fill})"/>${words}</g>`;
  }).join('');
}

function drawContainer(time) {
  const copied = smooth(ramp(time, 3.1, 3.9));
  const computers = ['Student', 'Researcher', 'Engineer'].map((person, index) => {
    const x = WIDTH / 2 + (index - 1) * 590 * copied;
    const check = settle(ramp(time, 4.2 + 0.18 * index, 4.6 + 0.18 * index));
    const screen = `<g opacity="${copied}"><rect x="-240" y="-330" width="480" height="330" rx="26" fill="${SURFACE}" stroke="${BORDER}" stroke-width="6"/><path d="M-268 0 H268 L244 34 Q238 42 226 42 H-226 Q-238 42 -244 34 Z" fill="${BORDER}"/></g>`;
    const mark = group(`<circle r="44" fill="${ACCENT}"/><path d="M-19 1 L-5 15 L20 -13" fill="none" stroke="#111536" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`, {x: 232, y: -326, scale: Math.max(0, check)});
    return group(screen + mark + text(0, 126, 58, person, {fill: MUTED, weight: 500, opacity: ramp(copied, 0.7, 1)}), {x, y: 800});
  });
  const named = 1 - ramp(time, 2.8, 3.1);
  const stacks = [0, 1, 2].filter((index) => index === 1 || copied > 0).map((index) => group(drawLayers(time, named), {x: WIDTH / 2 + (index - 1) * 590 * copied, y: 900 - 158 * copied, scale: 1 - 0.71 * copied}));
  return title(time, 'One container, the same for everyone') + computers.join('') + stacks.join('');
}

// The UR5e comes last and on ROS 1, since the next scene shows it as a real robot, which has never run on ROS 2.
const PLATFORMS = ['turtlebot3-ros2', 'fetch-ros1', 'hsr-ros1', 'kachaka-ros2', 'sciurus17-ros1', 'reachy-mini-ros2', 'cobotta-ros1', 'ur5e-ros1'];

function drawSwitch(time) {
  const step = 0.95;
  const current = clamp((time - 0.5) / step, 0, PLATFORMS.length - 1);
  const index = Math.floor(current);
  const position = index + smooth(ramp(current - index, 0.62, 1));
  const robots = PLATFORMS.map((platform, place) => {
    const distance = place - position;
    const near = clamp(1 - Math.abs(distance));
    return {near, content: Math.abs(distance) < 2.2 ? robot(platform.replace(/-ros[12]$/, ''), time, WIDTH / 2 + distance * 620, 820, 1.25 + 1.15 * near, clamp(1.9 - Math.abs(distance)) * (0.35 + 0.65 * near)) : ''};
  }).sort((first, second) => first.near - second.near).map(({content}) => content);
  const typed = PLATFORMS[Math.round(position)];
  const since = Math.round(position) === 0 ? time - 0.3 : time - 0.5 - (Math.round(position) - 0.19) * step;
  const letters = typed.slice(0, Math.ceil(clamp(since / 0.3) * typed.length));
  const command = '$ bash ./SWITCH-ROBOT-PLATFORM.bash ';
  const size = 45;
  const advance = size * 0.6;
  const cursor = Math.floor(time * 2) % 2 === 0 || since < 0.5 ? `<rect x="${225 + (command.length + letters.length) * advance + 6}" y="962" width="22" height="50" fill="${ACCENT}"/>` : '';
  return title(time, 'Switch the robot with one command')
    + `<path d="M160 822 H1760" stroke="${BORDER}" stroke-width="5" stroke-linecap="round"/>`
    + robots.join('')
    + `<rect x="170" y="910" width="1580" height="150" rx="30" fill="${SURFACE}" stroke="${BORDER}" stroke-width="4"/>`
    + text(225, 1002, size, command, {mono: true, weight: 500, anchor: 'start'})
    + text(225 + command.length * advance, 1002, size, letters, {mono: true, weight: 500, anchor: 'start', fill: ACCENT})
    + cursor;
}

function drawSession(time) {
  const panels = [
    {x: 510, name: 'Simulation', layout: 'default-gazebo', start: 0.4},
    {x: 1410, name: 'Real robot', layout: 'default-realworld', start: 0.6},
  ].map(({x, name, layout, start}) => {
    const shown = smooth(ramp(time, start, start + 0.6));
    let floor = `<path d="M-330 210 H330" stroke="${BORDER}" stroke-width="5" stroke-linecap="round"/>`;
    if (name === 'Simulation') {
      const lines = [];
      for (let line = -6; line <= 6; line += 1) {
        lines.push(`M${line * 34} 120 L${line * 60} 290`);
      }
      for (const y of [120, 148, 186, 234, 290]) {
        const half = 6 * (34 + (26 * (y - 120)) / 170);
        lines.push(`M${-half} ${y} H${half}`);
      }
      floor = `<path d="${lines.join(' ')}" stroke="${PRIMARY}" stroke-opacity="0.45" stroke-width="3" fill="none"/>`;
    }
    const arm = robot('ur5e', time, 0, 212, 2.05, name === 'Simulation' ? 0.72 : 1);
    return group(`<rect x="-400" y="-330" width="800" height="640" rx="40" fill="${SURFACE}" stroke="${BORDER}" stroke-width="4"/>${floor}${arm}` + text(0, 400, 62, name, {weight: 700}) + text(0, 470, 46, layout, {mono: true, weight: 500, fill: ACCENT}), {x, y: 600 + 40 * (1 - shown), opacity: shown});
  });
  const mouse = smooth(ramp(time, 1.1, 1.6));
  return title(time, 'The same session, simulated or real') + panels.join('') + group(robot('spacenav', time, 0, 0, 0.88), {x: WIDTH / 2, y: 1130, opacity: mouse});
}

function drawRobots(time) {
  const rows = [
    {names: ['turtlebot3', 'fetch', 'sciurus17', 'hsr'], y: 520, gap: 400, scale: 1.12},
    {names: ['kachaka', 'ur5e', 'reachy-mini', 'cobotta'], y: 850, gap: 400, scale: 1.12},
  ];
  let place = 0;
  const robots = rows.flatMap(({names, y, gap, scale}) => names.map((name, index) => {
    const shown = ramp(time, 0.3 + 0.09 * place, 0.75 + 0.09 * place);
    place += 1;
    return robot(name, time, WIDTH / 2 + (index - (names.length - 1) / 2) * gap, y, scale * Math.max(0.01, settle(shown)), clamp(shown * 2));
  }));
  const name = smooth(ramp(time, 1.3, 1.8));
  const line = smooth(ramp(time, 1.6, 2.1));
  return text(WIDTH / 2, 160, 88, 'Your robot, on ROS 1 and ROS 2', {weight: 700, opacity: smooth(ramp(time, 0.1, 0.7))})
    + robots.join('')
    + text(WIDTH / 2, 1030, 100, 'openrosde.org', {weight: 700, opacity: name, fill: ACCENT})
    + text(WIDTH / 2, 1110, 52, 'Open source, under the Apache License 2.0', {fill: MUTED, weight: 500, opacity: line});
}
