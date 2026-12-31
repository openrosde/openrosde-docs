// Render the animations of the front page, from 'video/' into 'static/video/', or the screenshots of the guides.
//
// Usage: npm run render-videos [-- <animation> [<seconds> ...]]
//        npm run render-videos -- screenshots [<core>]
//
// <animation>: 'introduction' or 'session', named as its file of 'video/'.
//              Default value is both, one after the other.
// <seconds>: Moments to render as pictures into 'video/frames/' alone, to check a scene without rendering the video.
// <core>: Path to a checkout of https://github.com/openrosde/openrosde, whose guides show the terminal of the animation 'session' as pictures of 'docs/images/', which 'npm run copy-guides' copies here.
//         Default value is '../openrosde', beside this repository.
//
// It needs Google Chrome, or the browser that 'CHROME' names, 'ffmpeg', 'cwebp' of https://developers.google.com/speed/webp, Node.js 22 or later, and the network for the fonts.

import {spawn, spawnSync} from 'node:child_process';
import {existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const [animation, ...seconds] = process.argv.slice(2);
const animations = animation ? [animation] : ['introduction', 'session'];
const moments = seconds.map(Number);
const SCREENSHOT_WIDTH = 3840;
const FRAMES_PER_SECOND = 30;
const PAGES = 4;
const chrome = [process.env.CHROME, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].find((path) => path && existsSync(path));
if (!chrome) {
  throw new Error("Google Chrome was not found, so name a browser of the Chromium family in 'CHROME'.");
}

for (const [tool, option] of [['ffmpeg', '-version'], ['cwebp', '-version']]) {
  if (spawnSync(tool, [option]).error) {
    throw new Error(`'${tool}' is not installed.`);
  }
}

const workDir = mkdtempSync(join(tmpdir(), 'openrosde-video-'));
const browser = spawn(chrome, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${join(workDir, 'profile')}`, '--hide-scrollbars', 'about:blank'], {stdio: 'ignore'});

async function openPage(name) {
  const portFile = join(workDir, 'profile', 'DevToolsActivePort');
  for (let attempt = 0; !existsSync(portFile) || !readFileSync(portFile, 'utf8').includes('\n'); attempt += 1) {
    if (attempt > 100) {
      throw new Error('The browser did not start.');
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  const port = readFileSync(portFile, 'utf8').split('\n')[0];
  const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, {method: 'PUT'})).json();
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.onopen = resolve;
    socket.onerror = reject;
  });
  const answers = new Map();
  const events = new Map();
  socket.onmessage = ({data}) => {
    const message = JSON.parse(data);
    if (message.id) {
      const {resolve, reject} = answers.get(message.id);
      answers.delete(message.id);
      if (message.error) {
        reject(new Error(message.error.message));
      } else {
        resolve(message.result);
      }
    } else {
      events.get(message.method)?.();
    }
  };
  let lastId = 0;
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    lastId += 1;
    answers.set(lastId, {resolve, reject});
    socket.send(JSON.stringify({id: lastId, method, params}));
  });
  const evaluate = async (expression) => {
    const {result, exceptionDetails} = await send('Runtime.evaluate', {expression, awaitPromise: true, returnByValue: true});
    if (exceptionDetails) {
      throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
    }
    return result.value;
  };
  const loaded = new Promise((resolve) => events.set('Page.loadEventFired', resolve));
  await send('Page.enable');
  await send('Page.navigate', {url: `${pathToFileURL(join(root, 'video/preview.html')).href}?${name}`});
  await loaded;
  const silhouettes = Object.fromEntries(readdirSync(join(root, 'static/img/robots')).filter((file) => file.endsWith('.svg')).map((file) => [file.replace('.svg', ''), readFileSync(join(root, 'static/img/robots', file), 'utf8')]));
  await evaluate(`readSilhouettes(${JSON.stringify(silhouettes)})`);
  if (name === 'session') {
    await evaluate(`readRecording(${readFileSync(join(root, 'video/session.json'), 'utf8')})`);
  }
  const hasFonts = await evaluate("Promise.all(['500 40px Inter', '600 40px Inter', '700 40px Inter', '400 40px \"JetBrains Mono\"', '500 40px \"JetBrains Mono\"', '700 40px \"JetBrains Mono\"'].map((font) => document.fonts.load(font))).then((fonts) => fonts.every((faces) => faces.length > 0))");
  if (!hasFonts) {
    throw new Error('The fonts of the website did not load.');
  }
  const [width, height, duration, poster] = await evaluate('[WIDTH, HEIGHT, DURATION, POSTER_SECONDS]');
  await send('Emulation.setDeviceMetricsOverride', {width, height, deviceScaleFactor: 1, mobile: false});
  return {
    duration,
    poster,
    async save(seconds, file) {
      await evaluate(`show(${seconds})`);
      const {data} = await send('Page.captureScreenshot', {format: 'png'});
      writeFileSync(file, Buffer.from(data, 'base64'));
    },
    // Save each screenshot of the animation under its name, in its own size.
    async saveScreenshots(folder) {
      const screenshots = await evaluate('SCREENSHOTS');
      await evaluate("document.body.style.background = 'transparent'");
      await send('Emulation.setDefaultBackgroundColorOverride', {color: {r: 0, g: 0, b: 0, a: 0}});
      for (const [screenshot, moment] of Object.entries(screenshots)) {
        const [pictureWidth, pictureHeight] = await evaluate(`picture.innerHTML = drawScreenshot(${moment}), [picture.firstChild.width.baseVal.value, picture.firstChild.height.baseVal.value]`);
        await send('Emulation.setDeviceMetricsOverride', {width: Math.ceil(pictureWidth), height: Math.ceil(pictureHeight), deviceScaleFactor: SCREENSHOT_WIDTH / Math.ceil(pictureWidth), mobile: false});
        const {data} = await send('Page.captureScreenshot', {format: 'png'});
        const file = join(workDir, `${screenshot}.png`);
        writeFileSync(file, Buffer.from(data, 'base64'));
        run('cwebp', '-quiet', '-lossless', '-z', '9', file, '-o', join(folder, `${screenshot}.webp`));
        console.log(`Rendered '${screenshot}.webp' into '${folder}'.`);
      }
    },
  };
}

function run(tool, ...options) {
  const {status, stderr} = spawnSync(tool, options, {encoding: 'utf8'});
  if (status !== 0) {
    throw new Error(`'${tool}' failed: ${stderr}`);
  }
}

async function renderVideo(name) {
  const pages = [];
  for (let index = 0; index < PAGES; index += 1) {
    pages.push(await openPage(name));
  }
  const framesDir = join(workDir, name);
  mkdirSync(framesDir);
  const count = Math.round(pages[0].duration * FRAMES_PER_SECOND);
  await Promise.all(pages.map(async (page, index) => {
    for (let frame = index; frame < count; frame += PAGES) {
      await page.save(frame / FRAMES_PER_SECOND, join(framesDir, `${String(frame).padStart(5, '0')}.png`));
    }
  }));
  const videoDir = join(root, 'static/video');
  mkdirSync(videoDir, {recursive: true});
  const input = ['-framerate', String(FRAMES_PER_SECOND), '-i', join(framesDir, '%05d.png')];
  const color = ['-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709'];
  run('ffmpeg', '-y', '-v', 'error', ...input, ...color, '-c:v', 'libx264', '-preset', 'veryslow', '-crf', '18', '-movflags', '+faststart', join(videoDir, `${name}.mp4`));
  run('ffmpeg', '-y', '-v', 'error', ...input, ...color, '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '24', '-row-mt', '1', '-deadline', 'good', '-cpu-used', '2', join(videoDir, `${name}.webm`));
  const poster = join(framesDir, 'poster.png');
  await pages[0].save(pages[0].poster, poster);
  run('cwebp', '-quiet', '-lossless', '-z', '9', poster, '-o', join(videoDir, `${name}-poster.webp`));
  console.log(`Rendered ${count} frames of '${name}' into 'static/video/'.`);
}

async function renderPictures(name) {
  const framesDir = join(root, 'video/frames');
  mkdirSync(framesDir, {recursive: true});
  const page = await openPage(name);
  for (const moment of moments) {
    await page.save(moment, join(framesDir, `${name}-${moment.toFixed(2).padStart(5, '0')}.png`));
  }
  console.log(`Rendered ${moments.length} pictures of '${name}' into 'video/frames/'.`);
}

try {
  if (animation === 'screenshots') {
    const folder = join(seconds[0] ?? join(root, '../openrosde'), 'docs/images');
    mkdirSync(folder, {recursive: true});
    await (await openPage('session')).saveScreenshots(folder);
  }
  for (const name of animation === 'screenshots' ? [] : animations) {
    await (moments.length > 0 ? renderPictures(name) : renderVideo(name));
  }
} finally {
  const closed = new Promise((resolve) => browser.once('exit', resolve));
  browser.kill();
  await closed;
  rmSync(workDir, {recursive: true, force: true, maxRetries: 5, retryDelay: 200});
}
