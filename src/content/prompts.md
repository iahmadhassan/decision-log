# Prompts behind Decision Log

Here are the actual prompts I used to make this site.

## Intro sequence

### 01. Opening curtain preloader

> Don't touch the landing page yet — just put a full-screen black curtain on top with the Drucker quote centered and "Peter F. Drucker, Managing Oneself" below it. Keep the page mounted underneath. Check `skills/visual-design/SKILL.md` and `skills/motion-webgl/SKILL.md` first.

### 02. Eight-strip staircase reveal

> Split that black curtain into 8 vertical strips and animate them out left-to-right with GSAP so it opens like a staircase, then unmount once the last strip clears. Make sure reduced motion skips straight through. Use `skills/motion-webgl/SKILL.md` and `skills/accessibility/SKILL.md`.

## Landing page

### 03. Lock in the visual direction

> Read the current files before writing code. Keep the warm paper background, charcoal ink, and Instrument Sans typography throughout. I want this to feel like an editorial product log — definitely not a generic SaaS template. Follow `skills/visual-design/SKILL.md` and `skills/storytelling/SKILL.md`.

### 04. Hero around the Decision Log mark

> Make the hero immediately communicate what Decision Log is. Keep the oversized wordmark and cover image, make sure it scales cleanly on mobile without wrapping weirdly, and don't add badges or fluff stats. Use `skills/visual-design/SKILL.md`.

### 05. Quiet header notes & links

> Keep the top notes above the hero small and calm, with real working destinations (`#/case-study`, `#/prompts`). Don't let them collide on narrow phones, and keep keyboard focus clear. Check `skills/accessibility/SKILL.md`.

### 06. Process and outcome section

> Clean up the Bruce Mau section right under the hero. Give `process` and `outcome` room to breathe, tighten the spacing below it so there isn't a huge dead gap before the next section, and keep the copy plain. Follow `skills/storytelling/SKILL.md`.

### 07. Trusted-by logo marquee

> Add a borderless, clean brand carousel (`Google`, `Apple`, `Microsoft`, `GitHub`, `OpenAI`, `Figma`, `Spotify`, `Netflix`, `Vercel`) with real SVG paths — grab the exact paths via MCP so none of the logos look off. Pause on hover/focus and respect reduced motion. Read `skills/visual-design/SKILL.md` and `skills/product-accuracy/SKILL.md`.

### 08. Five real decision-log problems

> Update the gooey gallery cards to cover the five real headaches teams hit: repeat debates, lost context, missing rationale, unclear status, and outdated decisions. Keep each caption short and give the detail drawer clear copy. Use `skills/storytelling/SKILL.md`.

### 09. Gooey shader hover & detail view

> Keep the WebGL gooey transition on card hover and the smooth expansion into the detail panel on click. Make sure the HTML captions sit cleanly above the canvas and fallback images still work if WebGL fails. Read `skills/motion-webgl/SKILL.md` and `skills/accessibility/SKILL.md`.

### 10. Fix gallery scroll trapping

> Scrolling up or down over the gooey gallery gets stuck on the horizontal track — fix that. Make it a sticky horizontal scroll tied to vertical Lenis scroll so moving up or down through the section feels effortless, and kill the render loop when it's off screen. Follow `skills/motion-webgl/SKILL.md` and `skills/performance-validation/SKILL.md`.

### 11. Site-wide Lenis smooth scroll

> Wrap the whole app in `SmoothScroll` (landing page, demo workspace, and markdown pages), import `lenis.css`, and keep Motion's frame loop in sync with Lenis and R3F so nothing drifts or fights during scroll. Check cleanup on unmount using `skills/react-architecture/SKILL.md`.

### 12. Editorial pricing section

> Add a three-tier pricing section (`Solo`, `Studio`, `Organization`) with rounded sleek cards that match the warm paper aesthetic — no AI-looking glow or generic SaaS clutter. Wire up a working Monthly/Annual switch and keep Solo/Studio buttons opening the live demo. Check `skills/product-accuracy/SKILL.md` and `skills/visual-design/SKILL.md`.

### 13. Connect block with avatar

> Add a minimal, borderless "Let's connect" section right above the big `DECISION LOG` wordmark. Put my small circular avatar on the left (`public/AhmadHassan (1).png`), keep the layout asymmetric on the grid, and link email, my site, and the demo cleanly. Follow `skills/visual-design/SKILL.md`.

### 14. Clean video footer with nav links

> Keep the parallax video footer at the bottom, remove the lens/refraction shader effect from the video so it plays clean, add structured section + explore nav links over a subtle scrim, and update the author credit to Ahmad Hassan. Read `skills/visual-design/SKILL.md` and `skills/accessibility/SKILL.md`.

## Navigation and technical content

### 15. Working menu drawer & top header

> Pin the pill header at the top of the landing page so it doesn't follow you down on scroll, while keeping it accessible across the demo and doc routes. Wire every menu link (`Homepage`, `The reasoning`, `Examples`, `Case study`, `Prompts`) cleanly with focus trapping and Escape-to-close, and drop dead placeholders. Use `skills/react-architecture/SKILL.md` and `skills/accessibility/SKILL.md`.

### 16. Hash routing & lazy doc pages

> Keep `App.tsx` managing the landing view, `Try Demo` workspace, and `#/case-study` / `#/prompts` hash routes. Lazy-load the markdown pages, reset Lenis scroll position on view switches, and sync `document.title` for each view. Follow `skills/react-architecture/SKILL.md`.

### 17. Case study grounded in the actual repo

> Inspect the real codebase first — don't invent a backend or database that isn't there. Write `case-study.md` walking through the actual folders, state model, WebGL/Lenis setup, and engineering trade-offs. Read `skills/markdown-diagrams/SKILL.md` and `skills/product-accuracy/SKILL.md`.

### 18. Mermaid architecture diagrams

> Add clean Mermaid diagrams for the app surfaces and decision lifecycle inside the case study. Check them via the Mermaid docs/MCP if needed so syntax is valid, keep them readable on mobile, and show a clean fallback if a diagram fails to render. Use `skills/markdown-diagrams/SKILL.md`.

## Try Demo workspace

### 19. Single workspace shell

> Give the interactive demo a clean collapsible sidebar (`Home`, `My decisions`, `Analytics`) and a clear top bar to jump back to the landing site. Keep the state intact when switching tabs. Follow `skills/react-architecture/SKILL.md` and `skills/visual-design/SKILL.md`.

### 20. Focused decision capture form

> Build the decision form around four fields: what was decided, why, date, and status. Trim and normalize inputs, enforce length limits, and show inline validation errors instead of failing silently. Use `skills/decision-workflow/SKILL.md` and `skills/accessibility/SKILL.md`.

### 21. Interactive status folders

> Group active and inactive decisions into interactive folders on the workspace home view. Clicking a folder should open its actual live records, derived directly from shared state so edits never go stale. Follow `skills/decision-workflow/SKILL.md`.

### 22. Paper record dialog

> Clicking a decision should open a paper-style native `<dialog>` showing the full title, rationale, date, and status, with proper focus management, Escape to close, and an Edit button right inside. Check `skills/decision-workflow/SKILL.md` and `skills/accessibility/SKILL.md`.

### 23. Searchable decisions list

> In `My decisions`, support instant search across title and rationale, status filters, newest-first sorting, and a live result count. Add helpful empty states and direct open/edit actions on each row. Read `skills/decision-workflow/SKILL.md`.

### 24. Reversible status changes

> Let any decision toggle cleanly between `Still active` and `No longer active` and be reactivated later. Update folders, counts, and lists from the single source of truth and announce updates to screen readers. Use `skills/decision-workflow/SKILL.md` and `skills/accessibility/SKILL.md`.

### 25. Workspace analytics

> Add a clean Analytics view showing total records, active vs inactive split, and monthly activity derived directly from the current entries, with an honest empty state if everything is cleared. Follow `skills/decision-workflow/SKILL.md` and `skills/visual-design/SKILL.md`.

### 26. Honest client-state boundary

> Keep demo records in client state for now and make it obvious in the UI that it's a live local session. Don't fake auth, sync, or saved-to-cloud messages. Read `skills/product-accuracy/SKILL.md`.

## Quality & verification

### 27. Typography & asset audit

> Audit all CSS and components so the whole app uses `Instrument Sans` — remove any leftover `Georgia`, `Inconsolata`, or system-font overrides. Make sure every asset in `public/` resolves with `BASE_PATH` for GitHub Pages. Check `skills/visual-design/SKILL.md`.

### 28. Keyboard & reduced-motion sweep

> Walk through the menu drawer, forms, folders, dialog, carousel, and sticky gallery using only the keyboard, and test with `prefers-reduced-motion: reduce`. Fix any missing labels or focus rings. Use `skills/accessibility/SKILL.md`.

### 29. Live browser check via MCP

> Spin up the dev server and inspect the site in the browser using MCP tools — check desktop and mobile viewports, scroll through the gooey gallery, test the pricing toggle, open `Try Demo` to add and filter a record, and check the console for zero errors. Follow `skills/performance-validation/SKILL.md`.

### 30. Final typecheck & production build

> Run `npm run build` (`tsc --noEmit` + Vite build) after all edits and confirm a clean exit before wrapping up. Use `skills/performance-validation/SKILL.md`.
