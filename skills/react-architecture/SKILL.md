---
name: react-architecture
description: Extend the existing React and TypeScript app without breaking its route or component boundaries.
---

# React architecture

## Purpose

Keep the app's client-side shell, routes, feature components, and shared rendering systems understandable as the product grows.

## Working rules

- Follow the existing React function-component and TypeScript patterns.
- Keep app-level view and route selection in `src/app/App.tsx`; keep workspace behavior in its feature component.
- Prefer component-owned state and derived values over duplicated state or a new global store.
- Use the established hash routes for document pages and preserve the current in-app demo flow.
- Keep reusable visual primitives separate from product-specific behavior.
- Do not add a dependency, abstraction, or file unless the requested behavior needs it.
- Clean up event listeners, observers, timers, animation loops, and WebGL resources when effects end.
- Preserve existing user changes and update directly dependent call sites consistently.

## Done when

The feature has a clear owner, typed inputs and outputs, a single source of truth, and no unrelated UI changes.
