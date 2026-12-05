# Toolkit

NextNode's published npm packages live here. Shared development standards, libraries and brand assets belong here. GitHub Actions checks and deployment belong to [infrastructure](https://github.com/NextNodeSolutions/infrastructure).

## Start

Use the Node requirement and exact pnpm version declared in the root `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm build
```

Follow [AGENTS.md](AGENTS.md) for package conventions, local checks and the pull-request workflow.

## Release a package

For a release, update the package's `package.json` version and describe the changes in its `CHANGELOG.md`. Review **Deploy plan** before merging into `main`. It shows every missing version the merge can publish.

The merge updates the standing `main` → `deployments` pull request and starts **Publish packages**. GitHub Actions builds, packs, signs and publishes the selected versions through npm Trusted Publishing. Already published versions are skipped. Verify the exact version on npm after the run. To verify the provenance signature, install that version in a consumer project and run `npm audit signatures`.

Packages publish independently and deployment entries run in parallel. If a change raises a runtime dependency or peer minimum to a new toolkit version, publish and verify that prerequisite in a separate deployment first. Then merge the dependent's version change. Development-only workspace links do not impose release ordering.

### First deployment and npm access

The first release needs a one-time npm authorization from the scope owner. **Deploy plan** on the package PR links to the setup. Follow [npm publisher setup](docs/npm-publishing.md) just before merging.
