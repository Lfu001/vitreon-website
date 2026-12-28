# Vitreon website

This repository contains the Docusaurus site for [Vitreon](https://github.com/Lfu001/vitreon), an embedded relational database. To use Vitreon in a Rust application, [create your first database](https://github.com/Lfu001/vitreon#get-started) or [browse the API reference](https://docs.rs/vitreon/).

## Preview a change

With Node.js 24 and npm installed, run these commands from the repository root.

```sh
npm ci
npm start
```

Open [Getting started](http://localhost:3000/docs/getting-started/) and edit [docs/getting-started.mdx](docs/getting-started.mdx). Save the file to see your changes in the browser.

- Edit the [home page](src/pages/index.tsx) to change the interactive query or database target examples.
- To add a guide, create an MDX file in [docs/](docs/) and add its ID to [sidebars.ts](sidebars.ts).
- [Test Rust examples and API links](MAINTAINING.md#test-rust-examples-and-api-links) when editing code, or [add a language](MAINTAINING.md#add-a-language) to translate the site.

## Check your changes

Stop the development server with Ctrl+C, then run these commands.

```sh
npm run typecheck
npm run build
```

These commands check TypeScript and build the site. The build reports broken internal links, missing anchors and missing assets. Run `npm run serve` to inspect the built pages at [localhost:3000](http://localhost:3000/).

## License

Choose either the [MIT License](LICENSE-MIT) or the [Apache License, Version 2.0](LICENSE-APACHE).
