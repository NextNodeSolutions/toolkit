# Configure npm publishing

Once per package, the npm scope owner adds a GitHub Actions trusted publisher in the package's npm settings. Use `NextNodeSolutions` as the organization, `toolkit` as the repository, and `deploy.yml` as the workflow filename. Leave the environment empty and enable direct publishing. npm requires two-factor authentication for this authorization.

For a new package name, follow the [infrastructure setup guide](https://github.com/NextNodeSolutions/infrastructure/blob/main/docs/deployment.md#setting-up-npm) to create the registry entry. Configure its publisher before merging the first version so the CI can validate the authorization before it expires.

Once trusted, the [release workflow](../README.md#release-a-package) publishes versions automatically. The job reports an npm token exchange rejection before attempting publication. Verify the package's publisher settings and the failing GitHub Actions run if npm rejects the identity.
