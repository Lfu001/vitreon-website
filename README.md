# Vitreon website

Build the private preview with Python 3.11 or newer. The site uses only the standard library and works without a library checkout, network connection or JavaScript.

## Preview a change

From this checkout, run the following commands.

```sh
python3 -m unittest
python3 build.py
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open [the local preview](http://127.0.0.1:8000/), follow **Create a database**, then select **API reference**. Stop the server with Ctrl+C. Rebuild and refresh after edits.

## Add a page

Write an HTML fragment in `pages/`, add its title to `TITLES` in `build.py` and link it from an existing page. Shared navigation lives in `layout.html`. Use relative filenames and unique heading IDs. Build from a fresh checkout for distribution so removed pages cannot linger in `dist/`.

CI runs the unit tests and builds the site. The build checks local HTML links, asset references and fragment IDs. It accepts external HTTPS URLs without fetching them. Verify external destinations with repository access before sharing a change.

## Update the preview

`REVISION` in `build.py` pins the private library commit used in source links and installation commands. Use `$revision` for the full SHA and `$short` for the display form. To change the pin, check the library toolchain, rebuild and follow the generated tutorial in a fresh directory with GitHub SSH access. Verify the output and open the generated Rustdoc. Keep the local API instructions until a corresponding hosted release is available.

## Link the guides to generated Rustdoc

The ordinary build links API items to pinned source definitions. For a local reference, run `cargo doc --locked -p vitreon --no-deps` in the examples checkout specified on the guides page. Set `DOC` to the absolute path of that checkout’s generated `target/doc` directory. From the website root, run the following commands.

```sh
python3 build.py --rustdoc "$DOC"
python3 -m http.server 8000 --bind 127.0.0.1 --directory "$DOC"
```

Open [the combined preview](http://127.0.0.1:8000/guides/). This build writes to `$DOC/guides/` and checks the referenced Rustdoc files and method anchors. Keep the local preview private. It includes generated source pages.

Update the `API` mapping when changing the pinned commit. Check each source line against that revision and run the combined build. Leave `DOCS_RS_VERSION` unset until the matching release and its API pages are available. After verifying them, set it to the exact published version to route the ordinary build’s API links to docs.rs.
