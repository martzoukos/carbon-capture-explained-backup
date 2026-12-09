# Carbon Capture Explained — Ghost backup

Backup of https://carbon-capture-explained.ghost.io/ (Ghost(Pro)), exported from Ghost Admin on 2026-12-09 (Ghost 6.82).

## Contents

| Path | What it is |
|---|---|
| `export.json` | Full Ghost content export: 12 posts (10 published, 2 drafts), 1 page, tags, author, newsletter, tiers and site settings |
| `themes/` | Installed themes (`source.zip`, `casper.zip`, `edition.zip`) incl. custom theme settings |
| `routes.yaml` | Dynamic routing config |
| `redirects.yaml` | Redirects config |
| `site/public/content/images/` | Every image the posts and site use |

Not included: members list (subscriber emails) and post analytics.

## Next.js site (`site/`)

A static Next.js rebuild of the blog, styled loosely after the Edition theme, deployed on Vercel (root directory `site`).
Content lives in `site/content/content.json`, generated from `export.json` (published posts and pages only).
All images (86 files) are self-hosted in `site/public/content/images/`, downloaded from the Ghost site by the manual `Fetch Ghost media` GitHub Action.

## Restore into any Ghost site

1. Ghost Admin → Settings → Advanced → Import/Export → Import → upload `export.json`.
2. Settings → Design → Change theme → Upload theme → pick a zip from `themes/`.
3. Settings → Labs (or Advanced) → upload `routes.yaml` and `redirects.yaml`.
4. Copy `site/public/content/images/` into the new site's `content/images` (self-hosted).

Image URLs in `export.json` point to `https://carbon-capture-explained.ghost.io/content/images/...`; on a new domain, Ghost rewrites `__GHOST_URL__` links automatically, but hard-coded absolute URLs may need a find-and-replace.
