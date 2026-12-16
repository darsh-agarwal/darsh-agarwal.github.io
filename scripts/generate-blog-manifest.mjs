import fs from 'node:fs/promises';
import path from 'node:path';

const SITE = 'https://darsh-agarwal.github.io';
const blogsDir = path.join(process.cwd(), 'public', 'blogs');
const manifestPath = path.join(process.cwd(), 'public', 'blog-manifest.json');
// Generated, git-ignored: one share page per post, see sharePage() below.
const sharePagesDir = path.join(process.cwd(), 'public', 'blog');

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
      image: meta.image, // optional link-preview picture; dropped from the JSON when unset
    };
  })
);

posts.sort((a, b) => b.date.localeCompare(a.date));

await fs.writeFile(manifestPath, JSON.stringify(posts, null, 2) + '\n', 'utf8');
console.log(`Generated ${posts.length} blog post(s) -> public/blog-manifest.json`);

await fs.rm(sharePagesDir, { recursive: true, force: true });
for (const post of posts) {
  const dir = path.join(sharePagesDir, post.slug);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, 'index.html'), sharePage(post), 'utf8');
}
if (posts.length) console.log(`Wrote ${posts.length} share page(s) -> public/blog/<slug>/`);

// LinkedIn, X, Slack and WhatsApp previews don't run JavaScript and drop everything
// after '#', so a /#/blog?post=x link would preview as the home page. This static
// page at /blog/<slug>/ carries the post's own tags; people are sent straight on.
function sharePage({ slug, title, excerpt, date, image }) {
  const url = `${SITE}/blog/${slug}/`;
  const img = !image ? `${SITE}/og-card.png` : /^https?:\/\//.test(image) ? image : `${SITE}/${image.replace(/^\//, '')}`;
  const target = `/#/blog?post=${encodeURIComponent(slug)}`;
  const [t, d] = [escapeHtml(title), escapeHtml(excerpt)];

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${t} | Darsh Agarwal</title>
    <meta name="description" content="${d}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="Darsh Agarwal" />
    <meta property="og:title" content="${t}" />
    <meta property="og:description" content="${d}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${escapeHtml(img)}" />
    <meta property="article:published_time" content="${escapeHtml(date)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${t}" />
    <meta name="twitter:description" content="${d}" />
    <meta name="twitter:image" content="${escapeHtml(img)}" />
    <script>
      // Hand the real referrer (e.g. LinkedIn) to GoatCounter on the main page.
      try { sessionStorage.setItem('gc-referrer', document.referrer); } catch (e) {}
      location.replace(${JSON.stringify(target)});
    </script>
  </head>
  <body>
    <a href="${target}">${t}</a>
  </body>
</html>
`;
}

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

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
