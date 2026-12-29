import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

/**
 * The CDN scripts every sketch must load, described once.
 *
 * package.json is the single source of truth for versions. npm installs the very
 * files jsDelivr serves, so the local copies give us both the expected integrity
 * hash and an offline stand-in for the CDN during tests.
 */
const ROOT = new URL('../../', import.meta.url);
const { devDependencies } = JSON.parse(readFileSync(new URL('package.json', ROOT), 'utf8'));

const describeLibrary = (name, file) => {
  const body = readFileSync(new URL(`node_modules/${name}/${file}`, ROOT));
  return {
    name,
    url: `https://cdn.jsdelivr.net/npm/${name}@${devDependencies[name]}/${file}`,
    integrity: `sha384-${createHash('sha384').update(body).digest('base64')}`,
    body,
  };
};

export const LIBRARIES = [
  describeLibrary('p5', 'lib/p5.min.js'),
  describeLibrary('p5.brush', 'dist/p5.brush.js'),
];
