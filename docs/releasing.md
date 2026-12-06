# Pull requests and releases

## Pull requests

1. Open the PR against `main`. State which packages it changes, what consumers will see, which checks ran, and whether a release is requested.
2. Keep package versions unchanged for changes that should wait for a later release.
3. For an intended release, update only the released packages' `package.json` versions and describe user-facing changes in each package's `CHANGELOG.md`. Include both in the release commit.
4. Run all applicable checks against the commit rather than relying on a later fix.

## Pre-merge review

Before merging into `main`, inspect **Checks** and the **Deploy plan** summary.

- Compare every planned publication with the authorized release scope, even on a PR without a version bump. An unpublished version already declared on `main` can also publish on merge.
- Resolve failed checks and unexpected publications before merging.
- For a first release of a new package, complete [npm publisher setup](npm-publishing.md) just before merging.

## Release ordering

Packages publish independently and deployment entries run in parallel.

- If a change raises a runtime dependency or peer minimum to a new toolkit version, publish and verify that prerequisite in a separate deployment first, then merge the dependent's version change.
- Development-only workspace links (`devDependencies`) do not impose release ordering.

## Merge and verification

1. Merge the reviewed PR into `main`. Keep the standing `main` -> `deployments` pull request open.
2. The merge updates the standing pull request and starts **Publish packages**. GitHub Actions builds, packs, signs, and publishes the selected versions through npm Trusted Publishing. Already published versions are skipped.
3. Follow **Publish packages** through completion and verify the exact version on npm. To verify the provenance signature, install that version in a consumer project and run `npm audit signatures`.
4. If a release fails, inspect the failed job and check which versions npm already accepted before retrying through GitHub Actions.
5. Report the resulting versions and link to the workflow run.
