/**
 * On Windows, `next build` writes the files its router preloads into nested
 * folders (`__next.work/restaurant/__PAGE__.txt`) while the browser asks for one
 * dotted name (`__next.work.restaurant.__PAGE__.txt`). This flattens them. On
 * other systems there are no such folders, so nothing changes.
 */
import { readdir, rename, rm } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';

async function flatten(parent, folder) {
  const entries = await readdir(folder, {
    recursive: true,
    withFileTypes: true,
  });
  for (const entry of entries) {
    if (!entry.isFile()) continue;
    const file = join(entry.parentPath, entry.name);
    const name = relative(parent, file).split(sep).join('.');
    await rename(file, join(parent, name));
  }
  await rm(folder, { recursive: true });
}

async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const path = join(directory, entry.name);
    if (entry.name.startsWith('__next.')) await flatten(directory, path);
    else await walk(path);
  }
}

await walk('out');
