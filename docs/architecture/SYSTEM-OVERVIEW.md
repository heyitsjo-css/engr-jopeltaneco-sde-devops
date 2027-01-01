# System Overview

```text
Visitor
  -> GitHub Pages
     -> Next.js static portfolio shell
        -> TRACEFORGE static app
        -> VULNSCOPE static app
        -> PIPELINE CONTROL static app
        -> POLYGLOT LAB static app

Pipeline Control -> public GitHub API
TRACEFORGE -> browser import / demonstration
VULNSCOPE -> browser SBOM import / demonstration
POLYGLOT LAB -> bounded local browser execution
```

The portfolio and applications are static deployments. No backend database or arbitrary code execution service is provisioned.
