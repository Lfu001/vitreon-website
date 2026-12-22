# Vitreon website

The Docusaurus site owns the product introduction, tutorials and task guides. API contracts live in Rustdoc. Complete programs live in the examples repository.

## Build and preview

Use Node.js 24 and npm. From this checkout, run the following commands.

```sh
npm ci
npm run typecheck
npm run build
npm run serve
```

Open [the local site](http://localhost:3000/). The build checks rendered links, fragments and assets. This standalone build needs no other checkout. Without generated API pages it renders API names as plain code. Stop the server with Ctrl+C. For live edits run `npm start`.

## Deploy with Vercel

The Vercel project `vitreon-website` follows this GitHub repository. Each push to a PR branch creates a preview. Check the deployment for the PR head and open a guide directly to verify nested routes. A push to `main` builds production and updates the production domain on success. Keep the production branch set to `main` and use Node.js 24 with system environment variables enabled.

[vercel.json](vercel.json) builds the standalone site. Vercel supplies the preview hostname and production domain. Set `SITE_URL` only in production if a different canonical origin is needed. Keep the private library checkout, Rustdoc output and Git credentials out of the deployment. Until a release is configured, hosted guides use plain API names.

Production builds check that `VERCEL_GIT_COMMIT_REF` is `main`. A missing or unexpected ref stops the build before it can update the production domain.

## Include the local API and prepare Getting started

Use Git, tar, rustup and a local Vitreon repository containing the commit in `release.json`. Set `VITREON` to the absolute path of that repository. Run these commands from the website checkout.

```sh
npm run api -- "$VITREON"
npm run check:guides
npm run build
npm run serve
```

The script extracts the pinned library from Git, runs Cargo with the library lockfile and stages Rustdoc under `.preview/`. Visit [the API](http://localhost:3000/api/vitreon/) and follow the method links from the guides. To test another candidate, append its full commit SHA to the `npm run api` command and rebuild. Running the original command restores the pin.

The guide checks use the generated manifest in `.preview/shop` to run Getting started and the linked Rust snippets in a separate directory. Expect the stock table confirmation and a message verifying insertion, reservations, restoration and migration. Keep the combined preview local because Rustdoc includes source files.

## Maintain the guides

Edit `docs/` and register new pages in `sidebars.ts`. Use Rust fences for code, Bash for commands and text for output. Use `Api` with the path relative to the Vitreon Rustdoc root for API links. Build with local Rustdoc to check method anchors. Keep application instructions in the [examples repository](https://github.com/Lfu001/vitreon-examples).

Keep `version` in `release.json` set to `null` until the matching crate and docs.rs pages are available. Then set the exact version including any prerelease suffix, rebuild from a clean checkout and check the installation commands in a new project.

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

Use [GitHub Issues](https://github.com/Lfu001/vitreon-website/issues) for bug reports and suggestions. Include the page URL and the text or behavior you expected. We currently accept feedback through issues only and do not accept external pull requests.

For suspected vulnerabilities, follow the [private reporting instructions](SECURITY.md).

## License

Choose either the [MIT License](LICENSE-MIT) or the [Apache License, Version 2.0](LICENSE-APACHE).
