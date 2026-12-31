// Copy the silhouettes of the robots and devices of OpenRoSDE into this website.
//
// Usage: npm run copy-silhouettes [-- <profile>]
//
// <profile>: Path to a checkout of https://github.com/openrosde/.github, which holds the source of the logo and of the silhouettes.
//            Default value is '../.github', beside this repository.
//
// The silhouettes are drawn in that repository, so change them there, then run this script again.

import {copyFileSync, mkdirSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';

const profileDir = process.argv[2] ?? fileURLToPath(new URL('../../.github', import.meta.url));
const sourceDir = join(profileDir, 'profile/assets/robots');
const destinationDir = fileURLToPath(new URL('../static/img/robots/', import.meta.url));

mkdirSync(destinationDir, {recursive: true});
for (const file of readdirSync(sourceDir).filter((name) => name.endsWith('.svg'))) {
  copyFileSync(join(sourceDir, file), join(destinationDir, file));
  console.log(`Copied '${file}'.`);
}
