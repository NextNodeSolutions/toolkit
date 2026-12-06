# Toolkit

NextNode's published npm packages live here: development standards and reusable libraries. GitHub Actions checks and deployment belong to [infrastructure](https://github.com/NextNodeSolutions/infrastructure).

## Start

Use the Node requirement and exact pnpm version declared in the root `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm build
```

## Documentation

- Contributor and agent rules, invariants, and local checks: [AGENTS.md](AGENTS.md)
- Pull requests, package releases, and release ordering: [docs/releasing.md](docs/releasing.md)
- First-time npm Trusted Publishing setup: [docs/npm-publishing.md](docs/npm-publishing.md)
- Adding a new package to the workspace: [docs/adding-a-package.md](docs/adding-a-package.md)
