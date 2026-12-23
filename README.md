# Vitreon website

This Docusaurus site introduces Vitreon and hosts its tutorials and guides. Rustdoc covers the API. The [examples repository](https://github.com/Lfu001/vitreon-examples) contains complete applications.

## Build and preview

Use Node.js 24 and npm. From this checkout, run the following commands.

```sh
npm ci
npm run typecheck
npm run build
npm run serve
```

Open [the local site](http://localhost:3000/). The build checks links, fragments and assets without a library checkout. Stop the server with Ctrl+C. For live edits run `npm start`.

## Deploy with Vercel

Each push to a PR branch creates a Vercel preview. Check the deployment for the latest commit and open a guide directly to verify nested routes.

> [!IMPORTANT]
> Each successful build on `main` deploys to production. The build stops if `VERCEL_GIT_COMMIT_REF` is missing or differs from `main` in production.

The [Vercel configuration](vercel.json) builds the standalone site. Use Node.js 24 and enable system environment variables. Vercel supplies the preview hostname and production domain. Set `SITE_URL` only in production if you need a different canonical origin.

## Include the local API and prepare Getting started

Use Git, tar, rustup and a local Vitreon repository containing the commit in [release.json](release.json). Set `VITREON` to the absolute path of that repository. For local Rustdoc links, set `version` to `null` in your working copy. Run these commands from the website checkout.

```sh
npm run api -- "$VITREON"
npm run check:guides
npm run build
npm run serve
```

The script extracts the pinned library from Git, runs Cargo with the library lockfile and stages Rustdoc under `.preview/`. Visit [the API](http://localhost:3000/api/vitreon/) and follow the method links from the guides. To test another candidate, append its full commit SHA to the `npm run api` command and rebuild. Running the original command restores the pin.

The guide checks use the generated manifest in `.preview/shop` to run Getting started and the linked Rust snippets in a separate directory. Expect the stock table confirmation and a message verifying insertion, reservations, restoration and migration.

> [!CAUTION]
> Keep the combined preview local. Rustdoc includes library source files.

## Maintain the guides

Edit `docs/` and register new pages in `sidebars.ts`. Use Rust fences for code, Bash for commands and text for output. Use `Api` with the path relative to the Vitreon Rustdoc root for API links. Build with local Rustdoc to check method anchors.

The installation command and docs.rs links use the exact `version` in `release.json`, including any prerelease suffix. With `version` set to `null`, the standalone site omits the dependency command and renders API names as plain code.

## Add a language

English is the source language. Keep interface strings in `Translate` or `translate()` calls with stable IDs. Use Docusaurus links for internal pages. Keep code, identifiers and commands unchanged when translating.

For Japanese, add `'ja'` to `locales` in `docusaurus.config.ts` on a working branch. The language selector appears automatically. For a new translation only, run

```sh
npm run i18n:extract -- --locale ja
mkdir -p i18n/ja/docusaurus-plugin-content-docs/current
cp -R docs/. i18n/ja/docusaurus-plugin-content-docs/current/
```

Translate messages in `i18n/ja/code.json`, navigation and sidebar labels in the generated JSON files, and pages in `current/`. Run `npm run build` and `npm run serve`. Verify that the translated home page at `/ja/` opens `/ja/docs/getting-started/` and language switching keeps the current page. Enable a new locale in production only once its translations are ready.

## Feedback

Report bugs and suggest improvements through [GitHub Issues](https://github.com/Lfu001/vitreon-website/issues). Include the page URL and the text or behavior you expected.

## License

Choose either the [MIT License](LICENSE-MIT) or the [Apache License, Version 2.0](LICENSE-APACHE).
