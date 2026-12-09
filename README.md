# Carbon Capture Explained — Ghost backup

Backup of https://carbon-capture-explained.ghost.io/ (Ghost(Pro)), exported from Ghost Admin on 2026-12-09 (Ghost 6.82).

## Contents

| Path | What it is |
|---|---|
| `export.json` | Full Ghost content export: 12 posts (10 published, 2 drafts), 1 page, tags, author, newsletter, tiers and site settings |
| `themes/` | Installed themes (`source.zip`, `casper.zip`, `edition.zip`) incl. custom theme settings |
| `routes.yaml` | Dynamic routing config |
| `redirects.yaml` | Redirects config |
| `media/` | Images, video and audio (added separately from Ghost's emailed media export) |

Not included: members list (subscriber emails) and post analytics.

## Next.js site (`site/`)

A static Next.js rebuild of the blog, styled loosely after the Edition theme, deployed on Vercel (root directory `site`).
Content lives in `site/content/content.json`, generated from `export.json` (published posts and pages only).
Images are loaded from the old Ghost URL until the media files are copied into `site/public/content/images/`; then set `NEXT_PUBLIC_MEDIA_BASE=""` on Vercel.

## Restore into any Ghost site

1. Ghost Admin → Settings → Advanced → Import/Export → Import → upload `export.json`.
2. Settings → Design → Change theme → Upload theme → pick a zip from `themes/`.
3. Settings → Labs (or Advanced) → upload `routes.yaml` and `redirects.yaml`.
4. Copy `media/` contents into the new site's `content/images` (self-hosted), or re-upload images.

Image URLs in `export.json` point to `https://carbon-capture-explained.ghost.io/content/images/...`; on a new domain, Ghost rewrites `__GHOST_URL__` links automatically, but hard-coded absolute URLs may need a find-and-replace.
