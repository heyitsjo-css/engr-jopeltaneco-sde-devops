# Accessibility Assessment

## Method

Automated checks:

- axe-core through Playwright for WCAG 2.2 A/AA tags.
- Lighthouse accessibility on the live portfolio and independent applications.
- Playwright keyboard-focus and mobile horizontal-overflow checks.
- Manual semantic inspection of headings, navigation, forms, diagrams, and status labels.

## Automated findings

The initial axe-core pass identified:

- Five portfolio contrast violations.
- Three TRACEFORGE contrast violations.
- One unnamed TRACEFORGE severity select.
- Two VULNSCOPE contrast violations.
- One POLYGLOT LAB link distinguishability violation.
- No violations in PIPELINE CONTROL.

All identified issues were corrected:

- Darkened or replaced low-contrast labels.
- Added an accessible name to the log severity select.
- Added visible underlining to the Blood source link.
- Added mobile overflow constraints and high-contrast focus indicators.
- Added skip links, explicit search labels, live status regions, and reduced-motion handling.
- Preserved keyboard focus after pipeline-stage rerenders.
- Implemented a keyboard-operable tab pattern in POLYGLOT LAB.

The final automated run reported zero axe violations across the portfolio, TRACEFORGE, VULNSCOPE, PIPELINE CONTROL, and POLYGLOT LAB. It is the acceptance gate in `tests/e2e/ecosystem.spec.ts`.

## Lighthouse accessibility

| Experience | Score |
|---|---:|
| Portfolio | 0.96 |
| Architecture Studio | 0.95 |
| Engineering Process | 1.00 |
| TRACEFORGE | 0.86 |
| VULNSCOPE | 0.92 |
| PIPELINE CONTROL | 1.00 |
| POLYGLOT LAB | 0.94 |

These are laboratory scores, not a WCAG certification.

## Remaining manual work

- Screen-reader test with NVDA/VoiceOver.
- Full keyboard-only path for architecture node selection and canvas alternatives.
- Long-language and 200% zoom review.
- Touch-target review on narrow screens.
- Manual audit of chart and diagram text alternatives.
