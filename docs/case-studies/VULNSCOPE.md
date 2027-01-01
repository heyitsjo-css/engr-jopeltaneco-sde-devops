# VULNSCOPE Case Study

## Problem

Dependency risk is difficult to understand without package, severity, affected/fixed version, and provenance context.

## Motivation

Demonstrate software composition analysis and remediation reasoning safely.

## Research

CycloneDX and SPDX JSON structures are parsed in the browser. Live OSV scanning is explicitly not configured.

## Requirements

SBOM import, package inventory, finding presentation, remediation context, scan-state semantics, and safe failures.

## Architecture

Independent Vite application with typed domain parsing and deterministic demonstration findings.

## Important decisions

- Browser parsing avoids uploading files to an untrusted backend.
- Import is limited to five megabytes.
- Unsupported formats and malformed files produce explicit failures.
- Missing scan data is never treated as zero vulnerabilities.

## Implementation

CycloneDX/SPDX parsing, package search, severity summary, findings, remediation guidance, and sample SBOM downloads.

## Security

No arbitrary file execution, no filesystem access, no credentials, output encoding, and explicit file limits.

## Testing

Vitest tests cover severity summaries, package search, supported formats, invalid input, and output escaping.

## Deployment

Independent static build and Netlify/GitHub Pages-compatible configuration.

## Limitations

No live OSV scanner or authoritative vulnerability database.

## Lessons learned

Scan provenance and failure semantics are more important than a visually impressive finding count.

## Future improvements

Isolated backend scanner, OSV integration, SBOM relationships, and signed scan provenance.
