# Prompts behind Decision Log

Here are the actual prompts I used to make this site.

## Intro sequence

### 01. Opening curtain preloader

> dont touch the landing page yet, just put a full screen black curtain on top with the Drucker quote centered and "Peter F. Drucker, Managing Oneself" under it. Keep the page mounted behind it. read `skills/visual-design/SKILL.md` and `skills/motion-webgl/SKILL.md` first

### 02. Eight-strip staircase reveal

> Split that black curtain into 8 vertical strips and animate them out left to right with GSAP so it opens like a staircase, then unmount once the last strip clears. reduced motion should skip straight thru. use `skills/motion-webgl/SKILL.md` and `skills/accessibility/SKILL.md`

## Landing page

### 03. Lock in the visual direction

> Read the current files before writing code. Keep the warm paper background, charcoal ink, and Instrument Sans typography throughout. i want this to feel like an editorial product log — not some generic SaaS template. follow `skills/visual-design/SKILL.md` and `skills/storytelling/SKILL.md`

### 04. Hero around the Decision Log mark

> Make the hero immediately show what Decision Log is. Keep the oversized wordmark and cover image, make sure it scales cleanly on phone too without weird wrapping, and dont add extra badges or fluff stats. `skills/visual-design/SKILL.md`

### 05. Quiet header notes & links

> Keep the top notes above the hero small and calm with real working links (`#/case-study`, `#/prompts`). dont let text collide on narrow screens and keep keyboard focus visible. check `skills/accessibility/SKILL.md`

### 06. Process and outcome section

> Clean up the Bruce Mau section right under the hero. Give `process` and `outcome` room to breathe and tighten the bottom space so theres no huge empty gap before the next section, keep the copy plain. `skills/storytelling/SKILL.md`

### 07. Trusted-by logo marquee

> add a borderless brand logo carousel (Google, Apple, Microsoft, GitHub, OpenAI, Figma, Spotify, Netflix, Vercel) — pull the exact SVG paths via MCP so none of the logos look wrong. pause on hover/focus and handle reduced motion. read `skills/visual-design/SKILL.md` and `skills/product-accuracy/SKILL.md`

### 08. Five real decision-log problems

> Update the gooey gallery cards to cover the 5 real headaches teams hit: repeat debates, lost context, missing rationale, unclear status, and outdated decisions. keep captions short and give the detail panel real copy. `skills/storytelling/SKILL.md`

### 09. Gooey shader hover & detail view

> Keep the WebGL gooey transition on card hover and smooth expansion into the detail panel on click. make sure the HTML captions sit above the canvas (z-index was hiding them) and fallback imgs still work if WebGL fails. `skills/motion-webgl/SKILL.md` and `skills/accessibility/SKILL.md`

### 10. Fix gallery scroll trapping

> scrolling up or down over the gooey gallery gets stuck on the horizontal track, its super annoying — fix it so vertical Lenis scroll drives the horizontal movement smoothly without trapping you. kill the render loop when its off screen. follow `skills/motion-webgl/SKILL.md` and `skills/performance-validation/SKILL.md`

### 11. Site-wide Lenis smooth scroll

> Wrap the whole app in `SmoothScroll` (landing, demo workspace, and doc pages), import `lenis.css`, and keep Motion's frame loop synced with Lenis and R3F so nothing drifts on scroll. check unmount cleanup via `skills/react-architecture/SKILL.md`

### 12. Editorial pricing section

> add a 3 tier pricing section (`Solo`, `Studio`, `Organization`) with sleek rounded cards matching my warm paper aesthetic — no AI slop or glowing borders. wire up the Monthly/Annual switch and make Solo & Studio btns open the live demo. `skills/product-accuracy/SKILL.md` and `skills/visual-design/SKILL.md`

### 13. Connect block with avatar

> add a minimal borderless "Let's connect" section right above the big `DECISION LOG` wordmark. put my small circle avatar on left (`public/AhmadHassan (1).png`), keep the grid layout clean, and link email, my site, and the demo. `skills/visual-design/SKILL.md`

### 14. Clean video footer with nav links

> Keep the parallax video footer at the bottom, remove the lens/refraction shader effect from the video so it plays clean, add section + explore navlinks over a subtle scrim, and change footer credit to Ahmad Hassan. read `skills/visual-design/SKILL.md` and `skills/accessibility/SKILL.md`

## Navigation and technical content

### 15. Working menu drawer & top header

> fix the header at top in the landing page so it doesnt move down while scrolling, keep it working across demo and doc routes. wire every menu link (`Homepage`, `The reasoning`, `Examples`, `Case study`, `Prompts`) with focus trap + Escape to close, drop dead placeholders. `skills/react-architecture/SKILL.md` and `skills/accessibility/SKILL.md`

### 16. Hash routing & lazy doc pages

> Keep `App.tsx` handling landing, `Try Demo`, and `#/case-study` / `#/prompts` hash routes. Lazy-load the markdown pages, reset Lenis scroll on view switch, and sync `document.title`. `skills/react-architecture/SKILL.md`

### 17. Case study grounded in the actual repo

> check the actual codebase first — dont invent a backend or DB that isnt there. write `case-study.md` covering the real folders, state flow, WebGL/Lenis setup, and tradeoffs. read `skills/markdown-diagrams/SKILL.md` and `skills/product-accuracy/SKILL.md`

### 18. Mermaid architecture diagrams

> Add clean Mermaid diagrams for the app surfaces and decision lifecycle in the case study. verify syntax against docs via MCP if needed, keep them readable on mobile, and show a clean fallback if one fails to render. `skills/markdown-diagrams/SKILL.md`

## Try Demo workspace

### 19. Single workspace shell

> Give the demo a clean collapsible sidebar (`Home`, `My decisions`, `Analytics`) and a clear top bar to get back to the landing site. dont lose state when switching tabs. `skills/react-architecture/SKILL.md` and `skills/visual-design/SKILL.md`

### 20. Focused decision capture form

> Build the decision form around 4 fields: what was decided, why, date, and status. trim + normalize inputs, enforce length limits, and show inline validation errors instead of ignoring bad input. `skills/decision-workflow/SKILL.md` and `skills/accessibility/SKILL.md`

### 21. Interactive status folders

> Group active and inactive decisions into interactive folders on the workspace home view. clicking a folder opens its actual live records, derived from shared state so edits never go stale. `skills/decision-workflow/SKILL.md`

### 22. Paper record dialog

> clicking a decision should open a paper-style native `<dialog>` with full title, rationale, date, and status, proper focus handling, Escape to close, and an Edit button inside. `skills/decision-workflow/SKILL.md` and `skills/accessibility/SKILL.md`

### 23. Searchable decisions list

> In `My decisions`, add instant search over title + rationale, status filters, newest-first sorting, and live result count. give empty states a clear next step and keep open/edit actions on each row. `skills/decision-workflow/SKILL.md`

### 24. Reversible status changes

> Let any decision toggle between `Still active` and `No longer active` and reactivate later. update folders, counts, and lists from the same state and announce changes for screen readers. `skills/decision-workflow/SKILL.md` and `skills/accessibility/SKILL.md`

### 25. Workspace analytics

> Add an Analytics view showing total records, active vs inactive split, and monthly activity derived directly from current entries, with an honest empty state if cleared. `skills/decision-workflow/SKILL.md` and `skills/visual-design/SKILL.md`

### 26. Honest client-state boundary

> keep demo records in client state for now and make it clear in the UI its a local session — dont fake login, sync, or saved-to-cloud messages. `skills/product-accuracy/SKILL.md`

## Quality & verification

### 27. Typography & asset audit

> audit all CSS and components so the whole app uses `Instrument Sans` — strip out any `Georgia`, `Inconsolata`, or system font overrides. make sure every file in `public/` resolves with `BASE_PATH` for GitHub Pages. `skills/visual-design/SKILL.md`

### 28. Keyboard & reduced-motion sweep

> Walk thru the menu drawer, forms, folders, dialog, carousel, and sticky gallery using only keyboard, and check `prefers-reduced-motion: reduce`. fix any missing labels or focus rings. `skills/accessibility/SKILL.md`

### 29. Live browser check via MCP

> spin up the dev server and inspect the site in browser via MCP — check desktop + mobile viewports, scroll thru the gooey gallery, test the pricing toggle, open `Try Demo` to add/filter a record, and check console for zero errors. `skills/performance-validation/SKILL.md`

### 30. Final typecheck & production build

> run `npm run build` (`tsc --noEmit` + Vite build) after all edits and make sure it passes clean before wrapping up. `skills/performance-validation/SKILL.md`
