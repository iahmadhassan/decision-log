---
name: accessibility
description: Make Decision Log navigation, forms, folders, dialogs, and motion usable with assistive technology.
---

# Accessible interactions

## Working rules

- Use native links for navigation, buttons for actions, and labeled form controls.
- Keep keyboard focus visible and move it intentionally when menus, dialogs, or views open.
- Return focus to the trigger when a modal interaction closes; support Escape where appropriate.
- Use `aria-current`, `aria-pressed`, `role="alert"`, and live regions only where they describe real state.
- Do not leave dead or decorative items in the tab order.
- Ensure empty states, validation errors, and status changes are announced.
- Respect reduced motion and do not make color the only status indicator.

## Done when

The requested flow can be completed using a keyboard, control names make sense out of context, and state changes are communicated without relying on animation alone.
