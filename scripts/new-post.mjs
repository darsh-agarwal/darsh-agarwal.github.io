import fs from 'node:fs/promises';
import path from 'node:path';
import { spawn } from 'node:child_process';

const blogsDir = path.join(process.cwd(), 'public', 'blogs');

const args = process.argv.slice(2);
const titleArg = readArg('--title');
const slugArg = readArg('--slug');
const dateArg = readArg('--date');

if (!titleArg) {
  console.error('Missing required argument: --title "My Post Title"');
  process.exit(1);
}

const slug = slugArg || toSlug(titleArg);
const date = dateArg || new Date().toISOString().slice(0, 10);
const markdownFullPath = path.join(blogsDir, `${slug}.md`);

await fs.mkdir(blogsDir, { recursive: true });

try {
  await fs.access(markdownFullPath);
  console.error(`A post already exists at public/blogs/${slug}.md`);
  process.exit(1);
} catch {
  // file does not exist yet
}

const markdownTemplate = `---
title: ${titleArg}
date: ${date}
---

Write your post here.
`;

await fs.writeFile(markdownFullPath, markdownTemplate, 'utf8');
await runManifestGenerator();

console.log(`Created public/blogs/${slug}.md`);
console.log('Run npm start (or npm run build) to see it on the site.');

function readArg(name) {
  const idx = args.indexOf(name);
  if (idx === -1) return null;
  return args[idx + 1] || null;
}

function toSlug(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function runManifestGenerator() {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ['scripts/generate-blog-manifest.mjs'], {
      cwd: process.cwd(),
      stdio: 'inherit',
    });
    child.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`manifest generator exited ${code}`))));
  });
}
