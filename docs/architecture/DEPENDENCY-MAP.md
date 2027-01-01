# Dependency Map

```text
portfolio shell
  -> static assets
  -> independent app URLs

TRACEFORGE
  -> browser
  -> JSON import

VULNSCOPE
  -> browser
  -> SBOM JSON import

PIPELINE CONTROL
  -> public GitHub REST API

POLYGLOT LAB
  -> browser JavaScript runtime
```

No application imports runtime code from another application.
