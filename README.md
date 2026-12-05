# Toolkit

NextNode's published npm packages live here. Shared development standards, libraries and brand assets belong here. GitHub Actions checks and deployment belong to [infrastructure](https://github.com/NextNodeSolutions/infrastructure).

## Start

Use the Node requirement and exact pnpm version declared in the root `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm build
```

Read [AGENTS.md](AGENTS.md) before changing a package or adding one. It gives the local checks and package conventions.

## Release a package

Include the intended version in the package's `package.json` and describe its user-facing changes in the package's `CHANGELOG.md`. Merge the reviewed change into `main` after checks pass. The merge starts **Publish packages**, which calls the infrastructure pipeline to build, pack and publish versions missing from npm. It uses the standing pull request as its trigger. Leave that pull request open.

Confirm the exact version in npm after the run. If a release fails, check the registry before retrying because other packages may have published.

Packages publish independently and deployment entries run in parallel. If a change raises a runtime dependency or peer minimum to a new toolkit version, publish and verify that prerequisite in a separate deployment first. Then merge the dependent's version change. Development-only workspace links do not impose release ordering.

### First deployment and npm access

The npm scope owner follows [npm publisher setup](docs/npm-publishing.md) once per package. GitHub Actions publishes each authorized version automatically.
