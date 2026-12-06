# Adding a package

1. Create the package directory under `packages/<name>` with its own `package.json` declaring:
    - explicit public `exports`
    - a `files` list whose entries all exist (include `README.md` for published packages)
    - an independent manifest `version`
    - explicit workspace dependencies (`workspace:*`) where needed
2. Add a package-local `nextnode.toml` beside `package.json` (never `publishConfig` in `package.json`, and never `"private": true`).
3. Extend `@nextnode-solutions/standards` presets for the tools the package needs (`oxlint`, `oxfmt`, `tsdown`, `typescript`, `vitest`) instead of copying config rules.
4. Declare real check scripts recognized by `infrastructure` (`lint` using `oxlint --type-aware` with `oxlint-tsgolint`, `format:check`, `type-check`, `test:unit`, `test:integration`, `test:e2e`, `build`), reusing real suites rather than placeholders.
5. Add a scoped `packages/<name>/AGENTS.md` only if the package has non-obvious invariants not deducible from its code or manifests.
6. Run the root checks and verify packed tarball contents outside the checkout before requesting [npm publisher setup](npm-publishing.md) and the first pipeline release.
