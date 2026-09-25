# Portfolio Website + Blog

This project is a React portfolio with:
- a single-page home (`#about`, `#news`, `#experience`, `#work`), each section
  reachable by its own route (`/#/work`, `/#/experience`, ...)
- separate `Blog` and `Creative` pages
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
5. Site URL: `https://<username>.github.io/<repo-name>/`, or
   `https://<username>.github.io/` if the repo is named `<username>.github.io`.

## GitHub account rename (done)

`Blastemperor406` -> `darsh-agarwal`, Aug 2026. Commit attribution survived
because the git identity uses the ID-prefixed noreply form
(`68748407+...@users.noreply.github.com`) and GitHub matches on the numeric id.

Already updated: the 3 absolute URLs in `public/index.html`, the `gh` social link
and the AQVis project link in `src/data/profile.js`, and the `origin` remotes of
this repo, `aq-extract` and `bpp-work`.

Still outstanding:

- `public/resume.pdf` prints `github.com/blastemperor406`, which now 404s since
  the old handle was released. Regenerate from source.
- The profile-README repo is still named `Blastemperor406`. That special repo has
  to match the username exactly, so the profile README no longer renders —
  rename it to `darsh-agarwal`.
- Site URL is `https://darsh-agarwal.github.io/` — this repo must be renamed to
  exactly `darsh-agarwal.github.io` for that to serve. The OG tags in
  `index.html` already assume the root path, so they are wrong until the rename
  happens. After renaming, point the remote at the new name:
  `git remote set-url origin https://github.com/darsh-agarwal/darsh-agarwal.github.io.git`
- A user site still needs **Settings -> Pages** pointed at the `gh-pages` branch,
  since `npm run deploy` publishes there rather than to `main`.
- If a push 403s, the stale osxkeychain entry is why:
  `security delete-internet-password -s github.com -a Blastemperor406`

## Notes

- `HashRouter` is used so deep links work on GitHub Pages.
- `public/resume.pdf` is what the Download CV button serves.
- View counts are stored in the visitor's browser only (not server-side analytics).
