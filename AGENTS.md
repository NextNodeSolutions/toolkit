# Changing toolkit

Rules for people and agents modifying this repository. Package scopes may add their own `AGENTS.md` for package-specific invariants.

## Guarantees

A change that weakens one is wrong, even when it compiles.

1. **Keep toolkit limited to published npm packages.** Shared standards and libraries belong here; application deployment code belongs to `infrastructure`. Every package under `packages/` declares `nextnode.toml`.
2. **Keep each package independently versioned.** Its manifest owns the version, so a release never depends on an uncommitted version bump or a second version registry.
3. **Publish releases through GitHub Actions.** The npm scope owner authorizes Trusted Publishing once per package. A merge to `main` can publish any declared version still missing from npm.
4. **Preserve public exports and shipped assets.** Packaging changes can break consumers even when source tests pass.

## Checks

Run from the repository root. The root `lint` and `type-check` commands run `pnpm build` first; run `pnpm build` before an individual package's checks when it imports a built workspace dependency.

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm lint
pnpm type-check
pnpm -r run test:unit
pnpm format:check
pnpm check:repo
```

For each changed publishing package, pack outside the checkout, compare its file list with the current npm tarball, and inspect every changed public entry or asset:

```sh
pnpm --dir packages/<NAME> pack --pack-destination /tmp/toolkit-pack
```

## Boundaries

- **Always:**
    - Keep package implementation inside its owning workspace package; share code through declared workspace dependencies, never relative imports across package boundaries.
    - Keep tooling settings in `@nextnode-solutions/standards`; root and package configs extend its presets instead of maintaining copied rules.
    - Keep shared dependency versions in `pnpm-workspace.yaml`'s `catalog:`.
    - Keep checks and release logic in `infrastructure`; `.github/workflows/deploy.yml` only calls the shared workflow so npm authorizes Toolkit's identity, and per-package manifests declare check scripts.
    - Keep SDK calls behind each library's provider boundary so transport failures map into the library's public failure contract.
    - Read a package's manifest before changing its `exports` or build inputs.
    - Use Conventional Commits with one intention per commit; commit manifest and lockfile together when dependency resolution changes.
    - Read versions, dependency lists, and script definitions from manifests instead of copying them into prose.
- **Ask first:**
    - Merging any PR whose **Deploy plan** publishes packages (a user request to release named packages authorizes their CI publication).
    - Changing npm Trusted Publishing, organization rulesets, or retiring Core.
    - Resolving a conflict where existing code on `main` contradicts a normative doc.
- **Never:**
    - Add `publishConfig` to any `package.json` (infrastructure rejects it before npm login; publish settings live only in package-local `nextnode.toml`).
    - Rename a package check script without checking `infrastructure`'s script catalogue (unrecognized names do not run in pull-request Checks).
    - Create an Infisical project or identity for package development.
    - Leave temporary verification files or tarballs in the checkout.

## Documentation precedence

Normative docs (`README.md`, `AGENTS.md`, and `docs/`) describe intended behavior. Never store ephemeral task lists, audit checklists, or execution logs under `docs/`.

- If an expected task change makes a normative doc wrong, update the doc in the same commit.
- If an unintended change violates a normative doc, bring the change back in line with the doc.
- If pre-existing code on `main` contradicts a normative doc, **stop and ask**. Never silently rewrite working code to match a potentially stale doc, and never silently rewrite a normative doc to match an unconfirmed code change.

## Runbooks

Read only when the task involves these workflows:

- Pull requests, releases, and release ordering: [docs/releasing.md](docs/releasing.md)
- First-time npm Trusted Publishing setup: [docs/npm-publishing.md](docs/npm-publishing.md)
- Adding a new package under `packages/`: [docs/adding-a-package.md](docs/adding-a-package.md)
