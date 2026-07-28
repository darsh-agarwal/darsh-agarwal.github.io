import fs from 'node:fs/promises';
import path from 'node:path';

const blogsDir = path.join(process.cwd(), 'public', 'blogs');
const manifestPath = path.join(process.cwd(), 'public', 'blog-manifest.json');

await fs.mkdir(blogsDir, { recursive: true });

let files = [];
try {
  files = (await fs.readdir(blogsDir)).filter((name) => name.endsWith('.md'));
} catch {
  files = [];
}

const posts = await Promise.all(
  files.map(async (filename) => {
    const fullPath = path.join(blogsDir, filename);
    const content = await fs.readFile(fullPath, 'utf8');
    const { meta, body } = parseFrontmatter(content);
    const slug = filename.replace(/\.md$/i, '');
    const stat = await fs.stat(fullPath);

    return {
      slug,
      title: meta.title || titleFromSlug(slug),
      date: meta.date || stat.mtime.toISOString().slice(0, 10),
      path: `/blogs/${filename}`,
      excerpt: meta.excerpt || excerptFromBody(body),
      readTime: readingTimeFromBody(body),
    };
  })
);

posts.sort((a, b) => b.date.localeCompare(a.date));

await fs.writeFile(manifestPath, JSON.stringify(posts, null, 2) + '\n', 'utf8');
console.log(`Generated ${posts.length} blog post(s) -> public/blog-manifest.json`);

function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { meta: {}, body: content.trim() };

  const meta = {};
  for (const line of match[1].split('\n')) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const value = line.slice(idx + 1).trim();
    if (key) meta[key] = value;
  }

  return { meta, body: match[2].trim() };
}

function titleFromSlug(slug) {
  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function readingTimeFromBody(body) {
  const text = body.replace(/```[\s\S]*?```/g, '').trim();
  const words = text.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 300));
  return `${minutes} min read`;
}

function excerptFromBody(body, maxLength = 160) {
  const firstParagraph = body
    .replace(/```[\s\S]*?```/g, '')
    .split(/\n\s*\n/)
    .map((paragraph) =>
      paragraph
        .replace(/^[-*]\s+/gm, '')
        .replace(/[#>*_`[\]()]/g, '')
        .replace(/\s+/g, ' ')
        .trim()
    )
    .find(Boolean);

  const text = firstParagraph || '';
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trim()}...`;
}
