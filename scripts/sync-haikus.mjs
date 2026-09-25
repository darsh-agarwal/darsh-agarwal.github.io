import fs from 'node:fs/promises';
import path from 'node:path';

const SOURCE_DIR = process.env.HAIKU_SOURCE || '/Users/yashagarwal/Darsh/Haikus';
const OUT_DIR = path.join(process.cwd(), 'public', 'creative');
const MANIFEST_PATH = path.join(process.cwd(), 'public', 'creative-manifest.json');

const IMAGE_EXT = new Set(['.png', '.jpg', '.jpeg', '.webp']);
// Deliberately not shown on the site; skipped so a re-sync doesn't re-add them.
const EXCLUDED = new Set(['opener']);

await fs.mkdir(OUT_DIR, { recursive: true });

let entries = [];
try {
  const names = await fs.readdir(SOURCE_DIR);
  entries = names
    .filter((name) => IMAGE_EXT.has(path.extname(name).toLowerCase()))
    .filter((name) => !/ copy/i.test(name))
    .filter((name) => !EXCLUDED.has(path.basename(name, path.extname(name)).toLowerCase()))
    .map((name) => ({ name, fullPath: path.join(SOURCE_DIR, name) }));
} catch (error) {
  // The synced images and manifest are committed, so a missing source dir just
  // means "nothing to refresh from here" — only fail if there is no manifest yet.
  const hasManifest = await fs
    .access(MANIFEST_PATH)
    .then(() => true)
    .catch(() => false);

  if (hasManifest) {
    console.warn(`Skipping haiku sync — could not read ${SOURCE_DIR} (${error.code}).`);
    console.warn('Set HAIKU_SOURCE to your haiku folder to refresh them.');
    process.exit(0);
  }

  console.error(`Could not read ${SOURCE_DIR}:`, error.message);
  process.exit(1);
}

const usedSlugs = new Set();
const posts = [];

for (const { name, fullPath } of entries) {
  const stat = await fs.stat(fullPath);
  const slug = uniqueSlug(slugify(name), usedSlugs);
  const dest = path.join(OUT_DIR, `${slug}${path.extname(name).toLowerCase()}`);
  await fs.copyFile(fullPath, dest);

  posts.push({
    id: slug,
    src: `/creative/${path.basename(dest)}`,
    caption: captionFromFilename(name),
    date: stat.mtime.toISOString().slice(0, 10),
    sortKey: sortKeyFromFilename(name),
  });
}

posts.sort((a, b) => a.sortKey.localeCompare(b.sortKey, undefined, { numeric: true }));

const manifest = posts.map(({ id, src, caption, date }) => ({ id, src, caption, date }));
await fs.writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n', 'utf8');

console.log(`Synced ${manifest.length} haiku images -> public/creative/`);
console.log(`Wrote ${MANIFEST_PATH}`);

function slugify(filename) {
  const base = path.basename(filename, path.extname(filename));
  return base
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || 'haiku';
}

function uniqueSlug(slug, used) {
  let candidate = slug;
  let i = 2;
  while (used.has(candidate)) {
    candidate = `${slug}-${i}`;
    i += 1;
  }
  used.add(candidate);
  return candidate;
}

function captionFromFilename(filename) {
  const base = path.basename(filename, path.extname(filename));
  const haikuMatch = base.match(/^(.+?)(?:-\d+)?$/);
  if (base.includes(',') && base.length > 20) {
    return base
      .replace(/-\d+$/, '')
      .replace(/\.$/, '')
      .split(',')
      .map((line) => line.trim())
      .join('\n');
  }
  if (/^\d+[_-]?\d*$/.test(base.replace(/-365$/, '').replace(/_365$/, ''))) {
    const day = base.match(/(\d+)/)?.[1];
    return day ? `Day ${day}` : base;
  }
  if (base === 'opener') return 'Opener';
  if (base === '365' && !/-365$/.test(filename)) return '365';
  return haikuMatch?.[1]?.replace(/-/g, ' ') || base;
}

function sortKeyFromFilename(filename) {
  const base = path.basename(filename, path.extname(filename));
  if (base === 'opener') return '00000';
  const day365 = base.match(/^(\d+)[_-]365$/);
  if (day365) return day365[1].padStart(5, '0');
  if (base === '365') return '99999';
  const dayOnly = base.match(/^(\d+)$/);
  if (dayOnly) return dayOnly[1].padStart(5, '0');
  if (base.includes(',')) {
    const variant = base.match(/-(\d+)$/)?.[1] || '0';
    return `100000-${variant.padStart(3, '0')}`;
  }
  return `200000-${base}`;
}
