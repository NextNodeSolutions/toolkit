# Standards

This scope owns NextNode's shared lint, format, TypeScript, bundler, Tailwind, Vitest, commitlint, and lint-staged presets.

- **Treat lint and test-runner upgrades as compatibility changes.** Keep every workspace-installed tool inside `package.json`'s `peerDependencies` ranges, since these presets run against them.
- **Preserve the `oxlint`, `oxlint-tsgolint`, and `vitest` catalog pins unless running a dedicated migration.** Newer `oxlint`/`oxlint-tsgolint` releases broke unchanged diagnostic ID assertions, and the Vitest pin preserves the current runner major. Upgrade them separately rather than editing test expectations to accommodate a migration.
- **Edit `src/oxfmt/base.ts`, never `src/oxfmt/base.js`.** The build script copies `.ts` to `.js` directly.
- **Keep `package.json` ignored by `oxfmt`.** `better-sort-package-json` owns `package.json` key ordering and indentation; letting `oxfmt` format it causes flip-flopping on commit.
