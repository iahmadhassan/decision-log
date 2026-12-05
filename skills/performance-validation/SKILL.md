---
name: performance-validation
description: Verify changes with the smallest meaningful build and browser checks.
---

# Performance and validation

## Working rules

- Inspect the affected feature and existing scripts before choosing a test.
- Run `npm run typecheck` for type-sensitive changes and `npm run build` for production readiness.
- For navigation or UI behavior, test the actual route and interaction in a browser rather than relying only on compilation.
- Watch the browser console for runtime errors and confirm the requested content or state is visible.
- Keep local assets base-path aware and avoid unnecessary third-party requests.
- For animated or GPU-heavy content, check idle behavior, resize behavior, and reduced motion.
- Report warnings separately from errors; do not claim a check passed if it was not run.

## Done when

The requested behavior is verified in its real entry point, the production build succeeds, and unrelated checks or files remain untouched.
