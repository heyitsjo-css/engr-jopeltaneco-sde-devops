# Operations Runbook

## Application unavailable

1. Confirm the GitHub Pages URL returns a response.
2. Inspect the latest Pages deployment workflow.
3. Inspect browser console and static asset paths.
4. Confirm the repository subpath is present in `basePath` and `assetPrefix`.
5. Roll back to the previous known-good commit if a deployed build is invalid.

## Pipeline Control unavailable

1. Confirm public GitHub API availability.
2. Check unauthenticated rate-limit responses.
3. Verify repository owner/name input.
4. Switch to demonstration mode.
5. Do not present a missing source as zero findings or a clean scan.

## Static asset failure

1. Inspect failed `/_next` or application asset requests.
2. Verify repository subpath deployment.
3. Rebuild and redeploy.
4. Confirm deep links and browser refresh.
