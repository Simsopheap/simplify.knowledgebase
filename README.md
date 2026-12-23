# Simplify Help

The help site for Simplify: <https://simsopheap.github.io/simplify.knowledgebase/>

Angular + PrimeNG + Tailwind. The pages are Markdown files in `content/`, in English (`content/en`) and Khmer (`content/km`).

## Write a page

1. Add or change a `.md` file in `content/en/docs/<section>/`. The top of the file sets the title and the order:

   ```md
   ---
   title: Purchases
   description: One line for search and link previews.
   sidebar_position: 2
   ---
   ```

2. The Khmer page has the same path under `content/km/docs/`. Until it exists, the English page shows with a short notice.
3. A note box:

   ```md
   :::tip[Good to know]
   Text of the note.
   :::
   ```

   Types: `info`, `tip`, `caution`, `danger`.

4. Link to another page with its file path, for example `[Sales](../monthly-tax/sales.md)`. A broken link stops the build.

## Look at it on your computer

```bash
npm install
npm start          # http://localhost:4200/simplify.knowledgebase/  (live reload while you write)
npm run build      # the site as it is published, in dist/simplify-help/browser
npm run serve      # http://localhost:4200/simplify.knowledgebase/  (the built site; stop npm start first)
```

`npm start` and `npm run build` first run `scripts/build-content.mjs`, which turns `content/` into the pages, the menu and the search index (`src/generated/`, `public/search/`; not in git).

## Publish

Work goes on `dev`. A push to `release` builds the site and publishes it with GitHub Actions
(Settings → Pages → Source: **GitHub Actions**).

## Visitor statistics

The published site counts its visits with [GoatCounter](https://www.goatcounter.com/) (`src/app/core/stats.service.ts`); the numbers are at `https://<code>.goatcounter.com`, with the code from `STATS` in `src/app/core/links.ts`. An empty code counts nothing. `npm start` and `npm run serve` never count.

To leave out your own visits, open the site once in your browser with `#toggle-goatcounter` at the end of the address.
