# Security Known Limitations

- GitHub Pages cannot supply arbitrary security response headers.
- Browser-only SBOM analysis cannot provide the isolation of a server-side scanner.
- No live OSV scanner is configured.
- GitHub API access is unauthenticated and subject to public rate limits.
- Polyglot Lab executes bounded algorithms locally; it does not provide arbitrary code execution.
- Security assessment does not include destructive testing of public deployments.
