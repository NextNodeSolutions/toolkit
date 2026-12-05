# Changing toolkit

These are the rules for changing this repository, for people and agents alike. A scope may add its own `AGENTS.md`.

## What the project guarantees

A change that weakens one is wrong, even when it compiles.

1. **Keep toolkit limited to published npm packages.** Application deployment code belongs to infrastructure, so package changes cannot fork the deployment program.
2. **Keep each package independently versioned.** Its manifest owns the version, so a release never depends on an uncommitted version bump or a second version registry.
3. **Publish releases through GitHub Actions.** The npm scope owner authorizes Trusted Publishing once per package. A merge to `main` can publish any declared version still missing from npm.
4. **Preserve public exports and shipped assets during a move.** Packaging changes can break consumers even when the source tests pass.

## Architecture rules

- **Keep package implementation inside its owning workspace package.** Share code through declared package dependencies rather than relative imports across package boundaries, so independent builds and npm consumers resolve the same contracts.
- **Keep tooling settings in standards.** Root and package configs extend its presets instead of maintaining copied rules.
- **Keep checks and release logic in infrastructure.** Toolkit's `deploy.yml` only calls the shared workflow so npm can authorize Toolkit's identity. Per-package manifests declare the scripts.
- **Keep publish settings only in package-local `nextnode.toml`, never `publishConfig`.** Infrastructure refuses a packed manifest containing `publishConfig` before npm login, because tarballs must not choose registry, proxy or TLS settings.
- **Keep SDK calls behind each library's existing provider boundary.** Transport failures must cross into the library's public failure contract rather than leak SDK-specific behavior into callers.

## Code rules

Use the existing oxlint, oxfmt, TypeScript and bundler presets. Read the relevant package's manifest to find its exports and build inputs before changing either.

Treat lint and test-runner upgrades as compatibility changes. Keep dependency versions in the workspace catalog when packages share them. Keep every tool the workspace installs inside standards' peer ranges, since standards' presets run against it. The catalog's oxlint and oxlint-tsgolint pins preserve the imported suites' diagnostic identifiers. Newer releases failed unchanged diagnostic assertions. The catalog's Vitest pin preserves the existing runner major. Upgrade these separately rather than editing expectations to accommodate the migration.

## Checks

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm lint
pnpm type-check
pnpm -r run test:unit
pnpm format:check
```

Build before running an individual package's checks when it imports a built workspace dependency. The root lint and type-check commands perform that build themselves. Run every existing package suite. Check infrastructure's script catalogue before renaming a package check script, since unrecognized names do not run in pull-request Checks.

Pack each changed publishing package with `pnpm --dir packages/NAME pack --pack-destination OUTPUT_DIRECTORY`. Compare its file list with the current npm tarball and inspect every changed public entry or asset. Keep tarballs and comparison output outside the checkout.

## Pull requests

1. Open the PR against `main`. State which packages it changes, what consumers will see, which checks ran, and whether a release is requested. Keep package versions unchanged for changes that should wait for a later release. For an intended release, update only the packages being released and include their changelogs.
2. Before merging, inspect **Checks** and the **Deploy plan** summary. Compare every planned publication with the authorized release scope, even on a PR without a version bump. An unpublished version already declared on `main` can also publish. Resolve failed checks and unexpected publications before merging.
3. For a first release, follow [npm publisher setup](docs/npm-publishing.md) from the plan and have the scope owner complete the one-time authorization just before merging. If a release requires a new version of another Toolkit package at runtime, follow the [release ordering rules](README.md#release-a-package).
4. Merge the reviewed PR into `main`. Keep the standing `main` → `deployments` PR open. Follow its **Publish packages** run through completion for any planned release and verify the exact version and its provenance on npm. If a release fails, inspect the failed job and check which versions npm already accepted before retrying through GitHub Actions. Report the resulting versions and link to the run.

## Commits

Use Conventional Commits with one intention per commit. Commit the manifest and lockfile together when dependency resolution changes. A release commit includes the package version and its user-facing changelog. Run the applicable checks against the commit rather than relying on a later fix.

## Documentation

Document intent, failure outcomes and conventions. Read versions, dependency lists and script definitions from the manifests instead of copying them into prose. Link setup instructions from the README.

**The docs describe the intended behavior.** That covers `docs/`, the README and the `AGENTS.md` files. When a change makes them wrong, do not just rewrite them to match. First check that the change is expected: the task asks for it, or the user confirms it.

- If it is expected, update the docs in the same commit as the change.
- If it is not, the docs win. Bring the code back in line with them, or stop and ask.

## Working against real systems

Get explicit authorization before merging a PR whose plan publishes packages. A request to release the named packages authorizes their publication through CI. Changes to npm trust, organization rulesets and retirement of Core require explicit authorization. Use local builds, tests and tarballs for pre-merge verification. Do not create an Infisical project or identity for package development. Remove temporary local verification files after use.

## Extending

Add a package under `packages/` with its own public exports, files list and manifest version. Declare workspace dependencies explicitly. Add the package's publishing declaration beside its manifest and extend the standards presets for the tools it needs. Declare real check scripts recognized by infrastructure, reusing existing suites rather than inventing placeholders. Verify its packed contents before requesting npm setup and its first pipeline release.
