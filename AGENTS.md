# Maintain the Vitreon website

Run `npm ci` and `npm run build` for this Docusaurus site. Follow the README to verify links with local Rustdoc. Write in English and answer users in their language. Keep guides here, API contracts in Rustdoc and complete applications in the examples repository. Test instructions against the revision in `release.json` before changing them. Pause affected work and bring changes to approved guarantees to the coordinator.

The coordinator pins the base, scope and acceptance checks. The implementer checks the staged diff, commits each tested change separately, opens the PR against main and owns fixes and CI follow-up. An independent reviewer checks the pinned candidate in a fresh context and records evidence for each criterion. The coordinator merges only an up-to-date head with independent approval and successful PR CI for that exact SHA. Repeat both checks after changes. Verify main CI after merging and pause integration if it fails.
