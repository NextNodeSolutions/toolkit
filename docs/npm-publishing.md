# Configure npm publishing

Once per package, the npm scope owner adds a GitHub Actions trusted publisher in the package's npm settings. Use `NextNodeSolutions` as the organization, `toolkit` as the repository, and `deploy.yml` as the workflow filename. Leave the environment empty and enable direct publishing. npm requires two-factor authentication for this authorization.

Open **Deploy plan** on the pull request that introduces the package. Its **First-time npm publisher setup** section links to npm settings for a package already listed. For a new name, it gives the command to create the registry entry and configure its publisher from the PR checkout. Complete the setup just before merging the first version so the CI can validate the authorization before it expires.

Open the **npm publisher authorization** check on the standing deployment pull request for per-package settings links and the result of the GitHub identity check. After saving a publisher, use **Re-run failed jobs** to check it again. The check confirms that npm accepts the workflow identity. The Release job verifies direct publishing permission when it publishes the first new version.

Once trusted, the [release workflow](../README.md#release-a-package) publishes versions automatically.
