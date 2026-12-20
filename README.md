# Vitreon website

The Docusaurus site owns the product introduction, tutorials and task guides. API contracts live in Rustdoc. Complete programs live in the examples repository.

## Build and preview

Use Node.js 24 and npm. From this checkout, run the following commands.

```sh
npm ci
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
npm run build
npm run serve
```

The script extracts the pinned library from Git, runs Cargo with the library lockfile and stages Rustdoc under `.preview/`. Visit [the API](http://localhost:3000/api/vitreon/) and follow the method links from the guides. To test another candidate, append its full commit SHA to the `npm run api` command and rebuild. Running the original command restores the pin.

The script also sets up `.preview/shop` with the local dependency and toolchain. Open that directory for [Getting started](http://localhost:3000/docs/getting-started/). Replace `src/main.rs` with the tutorial, run `cargo run` and check for `Stock table ready.` Rebuilding the API preserves that file but refreshes the generated manifest and toolchain. Keep generated files and the combined preview private.

Use the examples checkout at `9cddc58111eeb8a644f0eb958245841b9ffbe01b` for the command-line programs and the Iced task list. Follow its README to install dependencies and run the checks. The screenshot shows the software renderer in temporary mode.

## Maintain the guides

Edit `docs/` and register new pages in `sidebars.js`. Use Rust fences for code, Bash for commands and text for output. Use `Api` with the path relative to the Vitreon Rustdoc root for API links. Run `npm run build` with local Rustdoc to check item names and method anchors. Verify linked headings and try the examples on macOS or Linux.

Leave `version` and `examplesUrl` in `release.json` unset until the crate, matching versioned docs.rs reference and examples repository are available. After verifying them, set the exact version and examples clone URL, set `SITE_URL` to the chosen origin and build from a clean checkout. Check the generated Cargo commands in an empty directory and verify external destinations separately. Local Rustdoc is excluded when a release version is configured.
