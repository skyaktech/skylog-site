# skylog-site

The website of [Skylog](https://github.com/skyaktech/skylog), at [skylog.skyak.tech](https://skylog.skyak.tech). `skylog.rs` redirects there.

It is one static page, made with [Astro](https://astro.build). Cloudflare Workers serves the files.

```sh
npm install
npm run dev      # Shows the site on http://localhost:4321
npm run check    # Checks the types
npm run deploy   # Builds it, and publishes it by hand
```

Cloudflare publishes every push to `main`, with `npm run build` and `npx cf@1 deploy dist`. Every other branch gets a preview, with a link in its pull request.

`npm run deploy` needs `cf`, Cloudflare's CLI: `npm install -g cf`. Its settings are in `cloudflare.config.ts`, and the security headers in `public/_headers`.

## When a new version of Skylog comes out

- **Speed and memory:** `src/measured.ts` has the numbers for the chart and the table. The text at the top, the note below the table, the questions and `public/og.png` repeat some of them.
- **Requirements:** for macOS and Linux, the text at the top, the questions and the JSON-LD in `src/pages/index.astro`. The questions also have the steps to install it.
- **Screenshots:** `src/assets/`, copied from `docs/` of Skylog as lossless WebP. The `-narrow` ones are the left 780 by 960 pixels, for phones.
- **App icon:** `src/assets/icon.webp`, made with the `ictool` command in Skylog's `CONTRIBUTING.md`, 240 by 240 at scale 2. The flat one is `public/favicon.svg`.

The download links always go to the newest release.

## How the numbers were measured

With the log of 8 GB that `generate-log` of Skylog writes, in the file cache, one tool at a time:

- **Skylog:** `cargo bench -p skylog-core`, the benches `open 64M lines` and `scan to the end, INFO`
- **klogg:** "Indexing done" and "Searching done" in its own log (`klogg -l -dddd`), with a search for `INFO`
- **VS Code:** a new profile, from "Open Anyway" until the first line is on screen
- **less:** `less -S -N`, then `G`, and `less -S`, then `&INFO` and `G`, until the end is on screen
- **Memory:** `footprint`, with the log open, all processes of a tool together

That was on a Mac. On Linux, only Skylog was measured, with its `scripts/bench-linux.sh -p skylog-core`. Those numbers are from the README of Skylog, and only the note below the table has them.
