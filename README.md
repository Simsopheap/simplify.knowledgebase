# Simplify Knowledge Base

The customer help site for Simplify, in English and Khmer, built with [Docusaurus](https://docusaurus.io/) and
published to GitHub Pages: https://simsopheap.github.io/simplify_knowledge_base/

**This repository is public.** Never put real business names, TINs, amounts or contacts (use the demo business in
screenshots), internal plans, code, server details or passwords here.

## Work on it

```bash
npm install
npm start                 # English, live reload
npm start -- --locale km  # Khmer, live reload
npm run build             # both languages, as published; broken links fail the build
npm run serve             # look at the built site
```

## Where things go

| Folder | What |
|---|---|
| `docs/` | English guide pages, one folder per section (sidebar order = `sidebar_position`) |
| `i18n/km/docusaurus-plugin-content-docs/current/` | Khmer copy of every guide page, same file names |
| `blog/` | What's new: one post per release, from the release notes |
| `i18n/km/docusaurus-plugin-content-blog/` | Khmer What's new posts |
| `i18n/km/code.json` | Khmer text of the home page and buttons (`npm run write-translations -- --locale km`) |
| `static/img/` | Logo and screenshots (`.webp`, demo business only) |

## Page template

1. What this is for
2. Before you start
3. Steps (numbered, a screenshot for each important step)
4. What happens next
5. Common problems
6. Related pages

## Publish

Every push to `main` builds the site and publishes it with GitHub Actions (`.github/workflows/deploy.yml`). Pull
requests only build, so a broken link is caught before it is published. One-time setup: **Settings → Pages →
Source: GitHub Actions**.
