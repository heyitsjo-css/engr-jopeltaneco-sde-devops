# Recovery Guide

## Invalid deployment

Revert the offending commit, rebuild all applications, and redeploy. Verify the prior known-good commit and static asset paths.

## External API outage

Pipeline Control must retain explicit unavailable/error states and demonstration mode. Do not infer success.

## Browser parsing failure

Reject malformed or oversized input, preserve the previous valid dataset, and present a source-unavailable or scan-failed state.
