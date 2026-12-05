---
name: motion-webgl
description: Coordinate GSAP, Motion, Lenis, Three.js, and React Three Fiber effects safely.
---

# Motion and WebGL

## Working rules

- Reuse the installed libraries and the existing Motion frame coordination.
- Do not add a second permanent animation loop when a shared or on-demand render path exists.
- Start expensive rendering only while an effect is visible or actively changing; stop it when idle.
- Respect texture loading and WebGL initialization failures; retain readable DOM content beneath visual effects.
- Keep pixel ratio bounded for shader-heavy surfaces and verify the effect on mobile-sized screens.
- Clean up timers, observers, event handlers, textures, materials, geometries, and renderers.
- Use GSAP for the existing timeline-style interactions; use Motion for coordinated scroll and frame updates.
- Honor `prefers-reduced-motion` by shortening or removing movement without removing information.
- For curtain reveals, preserve the existing React page underneath and animate only the overlay.

## Done when

Motion is smooth, tied to the user's action, bounded in cost, and does not leave a renderer or event listener running after its surface is gone.
