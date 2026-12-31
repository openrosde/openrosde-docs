// Copy the guides of the core of OpenRoSDE into the pages of this website, in the syntax of Docusaurus.
// It also copies the tables of the platforms, of the devices, and of the third-party licenses, the diagram of the overview, and the tree of the files, from the 'README.md' of the core, and the pictures that the guides show into 'static/img/guides/'.
//
// Usage: npm run copy-guides [-- <core>]
//
// <core>: Path to a checkout of https://github.com/openrosde/openrosde on the version to publish.
//         Default value is '../openrosde', beside this repository.
//
// The guides are written in the core, so change them there, then run this script again.
// Each page keeps its own front matter, and a new page needs only its front matter here before its first copy.

import {copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {join, posix} from 'node:path';
import {fileURLToPath} from 'node:url';

const docsDir = fileURLToPath(new URL('../docs/', import.meta.url));
const coreDir = process.argv[2] ?? fileURLToPath(new URL('../../openrosde', import.meta.url));
const coreUrl = 'https://github.com/openrosde/openrosde';
const picturesDir = fileURLToPath(new URL('../static/img/guides/', import.meta.url));

// Page of the website for each guide of the core.
const pages = {
  'CONTRIBUTING.md': 'project/contributing.md',
  'docs/advanced-usage.md': 'guides/advanced-usage.md',
  'docs/basic-usage.md': 'getting-started/basic-usage.md',
  'docs/command-line.md': 'guides/command-line.md',
  'docs/extensions.md': 'guides/extensions.md',
  'docs/mcp-server.md': 'guides/mcp-server.md',
  'docs/robot-models.md': 'guides/robot-models.md',
  'docs/ros2.md': 'guides/ros2.md',
  'docs/user-overlay.md': 'guides/user-overlay.md',
};

// Emoji of each second-level heading of 'CONTRIBUTING.md', which has none in the core.
const contributingEmojis = {
  'General Contribution Guidelines': '📋',
  'Shared Workflow': '🔄',
  'GitHub Project Organization': '🗂️',
  'Reporting Issues': '🐛',
  'Adding a New Robot Platform': '🤖',
  'Code Style Quick Reference': '🎨',
};

// Page of the website for the sections of the core 'README.md' that the guides link.
const readmeSections = {
  '#-supported-robot-platforms': 'platforms.md',
  '#-supported-devices': 'platforms.md#-devices',
};

// Count an emoji or an East Asian character as two columns, as a monospace font draws it.
function measureWidth(text) {
  let width = 0;
  for (const {segment} of new Intl.Segmenter('en', {granularity: 'grapheme'}).segment(text)) {
    width += /\p{Emoji_Presentation}|\uFE0F|[\u1100-\u115F\u2E80-\uA4CF\uAC00-\uD7A3\uF900-\uFAFF\uFE30-\uFE6F\uFF00-\uFF60\uFFE0-\uFFE6]/u.test(segment) ? 2 : 1;
  }
  return width;
}

function splitRow(line) {
  return line.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((cell) => cell.trim());
}

function alignTable(lines) {
  const rows = lines.map(splitRow);
  const widths = rows[0].map((_, column) => Math.max(3, ...rows.filter((_, index) => index !== 1).map((row) => measureWidth(row[column] ?? ''))));
  return rows.map((row, index) => {
    const cells = widths.map((width, column) => {
      const cell = row[column] ?? '';
      return index === 1 ? '-'.repeat(width) : cell + ' '.repeat(width - measureWidth(cell));
    });
    return `| ${cells.join(' | ')} |`;
  });
}

function convertLink(target, guide, page) {
  if (/^([a-z]+:|#)/.test(target)) {
    return target;
  }
  const [path, hash] = target.split('#');
  const anchor = hash === undefined ? '' : `#${hash}`;
  const corePath = posix.normalize(posix.join(posix.dirname(guide), path));
  const pageDir = posix.dirname(page);
  if (pages[corePath]) {
    return posix.relative(pageDir, pages[corePath]) + anchor;
  }
  if (corePath === 'README.md' && readmeSections[anchor]) {
    return posix.relative(pageDir, readmeSections[anchor]);
  }
  if (!existsSync(join(coreDir, corePath))) {
    throw new Error(`'${target}' leads to no file of the core.`);
  }
  if (corePath.startsWith('docs/images/')) {
    mkdirSync(picturesDir, {recursive: true});
    copyFileSync(join(coreDir, corePath), join(picturesDir, posix.basename(corePath)));
    return `/img/guides/${posix.basename(corePath)}`;
  }
  return `${coreUrl}/${corePath.endsWith('/') ? 'tree' : 'blob'}/main/${corePath.replace(/\/$/, '')}${anchor}`;
}

function convertGuide(text, guide, page) {
  const output = [];
  const lines = text.trimEnd().split('\n');
  let fence = null;
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const fenceStart = line.match(/^\s*(`{3,})(.*)$/);
    if (fence !== null) {
      output.push(line);
      if (fenceStart && fenceStart[1].length >= fence.length && fenceStart[2] === '') {
        fence = null;
      }
      continue;
    }
    if (fenceStart) {
      fence = fenceStart[1];
      output.push(line);
      // The website gives every Mermaid diagram its own theme, so drop the one of the core.
      if (fenceStart[2] === 'mermaid' && lines[index + 1] === '---') {
        index = lines.indexOf('---', index + 2);
      }
      continue;
    }
    const alert = line.match(/^(\s*)> \[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]$/);
    if (alert) {
      const [, indent, kind] = alert;
      const body = [];
      while (lines[index + 1]?.startsWith(`${indent}>`)) {
        index += 1;
        body.push(lines[index].slice(indent.length).replace(/^> ?/, ''));
      }
      // Docusaurus names the most serious kind 'danger'.
      const name = kind === 'CAUTION' ? 'danger' : kind.toLowerCase();
      const content = convertGuide(body.join('\n'), guide, page).split('\n').map((bodyLine) => (bodyLine === '' ? '' : indent + bodyLine));
      output.push(`${indent}:::${name}`, '', ...content, '', `${indent}:::`);
      if (lines[index + 1] !== undefined && lines[index + 1] !== '') {
        output.push('');
      }
      continue;
    }
    if (/^\|/.test(line) && /^\|[\s:|-]+\|$/.test(lines[index + 1] ?? '')) {
      const table = [];
      while (lines[index]?.startsWith('|')) {
        table.push(convertLinks(lines[index], guide, page));
        index += 1;
      }
      index -= 1;
      output.push(...alignTable(table));
      continue;
    }
    const comment = line.match(/^<!-- (.*) -->$/);
    if (comment) {
      output.push(`{/* ${comment[1]} */}`);
      continue;
    }
    const heading = guide === 'CONTRIBUTING.md' && line.match(/^## (.*)$/);
    if (heading) {
      if (!contributingEmojis[heading[1]]) {
        throw new Error(`The heading '${heading[1]}' of '${guide}' needs its emoji in this script.`);
      }
      // Keep the anchor of the core, which its links name.
      output.push(`## ${contributingEmojis[heading[1]]} ${heading[1]} {/* #${heading[1].toLowerCase().replaceAll(' ', '-')} */}`);
      continue;
    }
    output.push(convertLinks(line, guide, page));
  }
  return output.join('\n');
}

function convertLinks(line, guide, page) {
  // Leave the code spans of the line as they are.
  return line.split(/(`+[^`]*`+)/).map((part, index) => (index % 2 === 1 ? part : part.replace(/\]\(([^)\s]+)\)/g, (_, target) => `](${convertLink(target, guide, page)})`))).join('');
}

for (const [guide, page] of Object.entries(pages)) {
  const source = join(coreDir, guide);
  const destination = join(docsDir, page);
  const frontMatter = existsSync(destination) ? readFileSync(destination, 'utf8').match(/^---\n[\s\S]*?\n---\n/) : null;
  if (!frontMatter) {
    throw new Error(`'docs/${page}' needs its front matter before the first copy.`);
  }
  writeFileSync(destination, `${frontMatter[0]}\n${convertGuide(readFileSync(source, 'utf8'), guide, page)}\n`);
  console.log(`Copied '${guide}' of the core to 'docs/${page}'.`);
}

// Return the lines of the first block of a section of the core 'README.md', from the line that 'isStart' accepts to the last one that 'isInside' accepts.
function readReadmeBlock(heading, isStart, isInside) {
  const lines = readFileSync(join(coreDir, 'README.md'), 'utf8').split('\n');
  const section = lines.indexOf(heading);
  const start = lines.findIndex((line, index) => index > section && isStart(line));
  if (section === -1 || start === -1) {
    throw new Error(`The 'README.md' of the core has no block under '${heading}'.`);
  }
  let end = start + 1;
  while (isInside(lines[end])) {
    end += 1;
  }
  return lines.slice(start, end);
}

// Replace the first block of a section of a page, which the same rules delimit.
function replacePageBlock(page, heading, block, isStart, isInside) {
  const lines = readFileSync(join(docsDir, page), 'utf8').split('\n');
  const section = lines.indexOf(heading);
  const start = lines.findIndex((line, index) => index > section && isStart(line));
  if (section === -1 || start === -1) {
    throw new Error(`'docs/${page}' has no block under '${heading}'.`);
  }
  let end = start + 1;
  while (isInside(lines[end])) {
    end += 1;
  }
  lines.splice(start, end - start, ...block);
  writeFileSync(join(docsDir, page), lines.join('\n'));
  console.log(`Copied the block of the core 'README.md' under '${heading}' of 'docs/${page}'.`);
}

// The tables show the silhouettes at their source, and the website serves its own copy of them.
const useLocalSilhouettes = (line) => line.replaceAll('https://raw.githubusercontent.com/openrosde/.github/main/profile/assets/robots/', '/img/robots/');

const isRow = (line) => line?.startsWith('|') ?? false;
const isFence = (line) => line?.startsWith('```') ?? false;
const isCode = (line) => line !== undefined && !isFence(line);

for (const [readmeHeading, heading] of [
  ['## 🤖 Supported Robot Platforms', '## 🤖 Robot Platforms'],
  ['## 🔌 Supported Devices', '## 🔌 Devices'],
]) {
  replacePageBlock('platforms.md', heading, alignTable(readReadmeBlock(readmeHeading, isRow, isRow).map(useLocalSilhouettes)), isRow, isRow);
}
replacePageBlock('project/license.md', '## 📜 Third-Party Software {/* #third-party-software */}', alignTable(readReadmeBlock('## 📜 Third-Party Software', isRow, isRow)), isRow, isRow);
replacePageBlock('intro.md', '## 🔍 Overview', convertGuide(readReadmeBlock('## 🔍 Overview', isFence, isCode).join('\n'), 'README.md', 'intro.md').split('\n'), isFence, isCode);
replacePageBlock('reference/directory-structure.md', '## 📁 Core Repository', readReadmeBlock('## 📁 Directory Structure', isFence, isCode), isFence, isCode);
