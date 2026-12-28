# Editing Vitreon guides

## Test Rust examples and API links

Use this check when you change a Rust example or a link to a type or method. The regular build links to docs.rs, so it cannot detect a missing method on the destination page.

Install the [site dependencies](README.md#preview-a-change). You also need Git, tar, rustup and a clone of [Vitreon](https://github.com/Lfu001/vitreon) containing the commit in [release.json](release.json). If the clone is next to this repository, run these commands from the website root.

```sh
npm run api -- ../vitreon
npm run check:guides
```

The first command builds Rustdoc from the specified commit without switching branches in your clone. The second runs the shop example and checks the results of queries, reservations, backup restoration and migration. Look for `Stock table ready.` followed by the verification message.

Use the `Api` component for method links. For example, [Getting started](docs/getting-started.mdx) links to the database constructor with this markup.

```mdx
<Api item="struct.Database.html#method.create">Database::create</Api>
```

Build with local Rustdoc so the link checker can verify the method anchor.

```sh
VITREON_LOCAL_API=1 npm run build
npm run serve
```

Open [Getting started](http://localhost:3000/docs/getting-started/) and follow `Database::create`. The browser should open the method under `/api/vitreon/`. Run `npm run build` again to restore links to docs.rs.

## Add a language

For example, to add Japanese, include `'ja'` in `locales` in [docusaurus.config.ts](docusaurus.config.ts). Docusaurus then shows the language selector.

Generate the interface messages and copy the English pages once for the new language.

```sh
npm run i18n:extract -- --locale ja
mkdir -p i18n/ja/docusaurus-plugin-content-docs/current
cp -R docs/. i18n/ja/docusaurus-plugin-content-docs/current/
```

Translate the interface in `i18n/ja/code.json`, the navigation and sidebar labels in the generated JSON files, and the guides in `current/`. Keep identifiers and commands unchanged.

Run `npm run build` and `npm run serve`. Open [the Japanese home page](http://localhost:3000/ja/), follow the link to Getting started and switch to English. You should still be on the same guide.
