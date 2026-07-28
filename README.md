# Portfolio Website + Blog

This project is a React portfolio with:
- static pages (`About`, `My Work`, `Creative`, `Resume`)
- Markdown-based blog posts (Jekyll/Hugo-style frontmatter)
- GitHub Pages deployment support

## Local Development

```bash
npm install
npm start
```

## Blog Posts (Markdown Only)

Put `.md` files in `public/blogs/`. Each file should start with frontmatter:

```md
---
title: My Post Title
date: 2025-05-28
---

Your content here...
```

- The filename becomes the URL slug (`my-post.md` -> `?post=my-post`).
- On `npm start` / `npm run build`, posts are auto-discovered and written to `public/blog-manifest.json`.
- No CSV or database needed.

### Create a new post quickly

```bash
npm run new:post -- --title "How I Built This"
```

Optional flags: `--slug your-slug`, `--date YYYY-MM-DD`

### Manual workflow

1. Add `public/blogs/your-post.md` with frontmatter.
2. Commit and push.
3. Run `npm run deploy`.

## Deploy To GitHub Pages

1. Create a GitHub repository for this project.
2. Push your code to the `main` branch.
3. Deploy:

```bash
npm run deploy
```

4. In GitHub: **Settings -> Pages** -> source `gh-pages` branch.
5. Site URL: `https://<your-github-username>.github.io/<repo-name>/`

## Notes

- `HashRouter` is used so deep links work on GitHub Pages.
- Add `public/resume.pdf` to enable the resume page.
- View counts are stored in the visitor's browser only (not server-side analytics).
