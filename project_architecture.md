# Project Architecture

## Current foundation

The main portfolio is a Next.js App Router shell built with TypeScript and Tailwind CSS.

```text
shell
├── landing / evidence-led narrative
├── operating-system navigation
├── shared design tokens
└── standalone tool surfaces

micro-apps
├── telemetry
├── vulnerability policy
├── CI/CD delivery
└── incident/recovery
```

## Boundaries

- The shell owns navigation, shared identity, responsive layout, and evidence framing.
- Each operating tool owns its controls and state.
- Standalone tools are served as static exports under `public/apps`.
- Demo data is explicitly labeled.
- No personal contact details or employer/customer identifiers are stored in application code.
- Production claims require a source, period, scope, and methodology.

## Quality gates

- ESLint
- TypeScript
- Prettier
- Production build
- CI lint/type/build
