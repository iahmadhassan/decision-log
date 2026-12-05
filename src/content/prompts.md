# Prompts behind Decision Log

This is a curated prompt archive reconstructed from the project brief and the implementation decisions. It is edited rather than a verbatim chat transcript; a few requests keep their informal working voice. Each prompt points to a project skill file in `skills/`: the prompt defines the task, while the skill gives the model reusable constraints and context.

## Intro sequence

### 01. Add the opening curtain

> Add only a preloader to my existing React app—please dont redesign the landing page. Start with a full-screen black curtain, center the quote supplied in my brief, and place “Peter F. Drucker, Managing Oneself” underneath. Keep the existing page mounted behind it and leave the rest of the UI alone.
>
> Read `skills/visual-design/SKILL.md` and `skills/motion-webgl/SKILL.md` first.

### 02. Reveal the page in eight steps

> Split the curtain into exactly eight full-height vertical strips. Lift them one at a time from left to right so the edge of the opening looks like a staircase, then remove the curtain when the last strip finishes. Use the existing GSAP setup, keep the motion smooth, and respect reduced-motion preferences.
>
> Read `skills/motion-webgl/SKILL.md` and `skills/accessibility/SKILL.md`.

## Landing page

### 03. Set the visual direction

> Look at the current app before changing anything. Keep the paper-and-ink palette, strong typography, and quiet editorial layout; make the page feel specific to a team decision log, not like a generic SaaS template. Keep the existing component structure unless a change is needed for this pass.
>
> Read `skills/visual-design/SKILL.md` and `skills/storytelling/SKILL.md`.

### 04. Build the hero around the product name

> Make the first screen immediately say what this product is. Keep the Decision Log wordmark large, use the existing cover image and type treatments, and make sure the title stays readable on a phone as well as a wide screen. Dont add extra badges or stats just to fill space.
>
> Read `skills/visual-design/SKILL.md` and `skills/storytelling/SKILL.md`.

### 05. Keep the small hero links useful

> Keep the small links above the hero quiet, but make their destinations clear and working. They should read like useful editorial notes, not a second headline; preserve keyboard focus and dont let the link text collide at narrow widths.
>
> Read `skills/visual-design/SKILL.md` and `skills/accessibility/SKILL.md`.

### 06. Explain the decision problem

> Shape the short section after the hero around the process and outcome idea already in the copy. Give each thought room to breathe, keep the text plain, and connect it back to why teams need a record of what they chose and why. Please dont turn this into a wall of product claims.
>
> Read `skills/storytelling/SKILL.md` and `skills/visual-design/SKILL.md`.

### 07. Add the logo marquee carefully

> Place the logo carousel before the problem gallery. Keep the movement calm, pause it on hover and keyboard focus, and make the reduced-motion version static. Only describe these brands as customers if that relationship is verified; otherwise make the section clearly illustrative.
>
> Read `skills/visual-design/SKILL.md`, `skills/motion-webgl/SKILL.md`, and `skills/product-accuracy/SKILL.md`.

### 08. Make the problem gallery specific

> Use the gallery to show five real decision-log problems: repeat debates, lost context, missing rationale, unclear status, and outdated decisions. Give each tile one short, readable title and a useful explanation; dont make the images do all the explaining.
>
> Read `skills/storytelling/SKILL.md` and `skills/visual-design/SKILL.md`.

### 09. Add the gooey image transition

> Give each gallery tile a gooey image reveal on hover and a larger detail state on click. Use the existing local base and hover images and the current shader files. Keep the title and controls legible, and make sure the effect still has a useful HTML image underneath if WebGL cannot initialize.
>
> Read `skills/motion-webgl/SKILL.md` and `skills/accessibility/SKILL.md`.

### 10. Let the gallery travel with the page

> Make the gallery move horizontally as the visitor scrolls through its section, but dont hijack normal vertical scrolling outside it. Keep mouse dragging and trackpad input predictable, and stop doing expensive work when the gallery is off screen or idle.
>
> Read `skills/motion-webgl/SKILL.md` and `skills/performance-validation/SKILL.md`.

### 11. Keep scroll and animation in sync

> The page uses Lenis, Motion, GSAP, and WebGL. Use the existing shared frame coordination instead of adding another always-running RAF loop. Check the cleanup for listeners, observers, timers, and renderers too—the interactions should stop cleanly when their component unmounts.
>
> Read `skills/motion-webgl/SKILL.md` and `skills/react-architecture/SKILL.md`.

### 12. Make pricing interactions real

> Add three clearly separated plan cards and a monthly/annual switch. Changing the switch should update the displayed prices and selected state, not just its color. Treat the plans and prices as concept copy until they are backed by a real offer, and dont promise working team or enterprise services that the demo does not provide.
>
> Read `skills/product-accuracy/SKILL.md`, `skills/visual-design/SKILL.md`, and `skills/accessibility/SKILL.md`.

### 13. Connect plan actions to the right next step

> Make the individual and team demo actions open the existing workspace. Keep the organization action as a clear contact link. Use a button for in-app actions and a link for navigation; show visible focus and keep the labels explicit.
>
> Read `skills/react-architecture/SKILL.md` and `skills/accessibility/SKILL.md`.

### 14. Close the page with the wordmark

> Use the large Decision Log wordmark near the bottom as a quiet closing beat. Keep it typographic, let the existing text animation do the work, and leave enough space around it so it doesnt compete with the pricing section.
>
> Read `skills/visual-design/SKILL.md` and `skills/motion-webgl/SKILL.md`.

### 15. Finish with the existing media footer

> Keep the footer cinematic but lightweight: use the local video asset, preserve the author credit, and make sure the text remains readable over the moving image. Provide a sensible reduced-motion or paused-video experience where needed.
>
> Read `skills/visual-design/SKILL.md`, `skills/motion-webgl/SKILL.md`, and `skills/accessibility/SKILL.md`.

## Navigation and technical content

### 16. Make the site menu work

> Wire the menu to the actual destinations: the home page, its reasoning and examples sections, the case study, and Try Demo. Remove dead placeholder items rather than making them look clickable. Keep the focus trap, Escape-to-close behavior, and return focus working.
>
> Read `skills/react-architecture/SKILL.md` and `skills/accessibility/SKILL.md`.

### 17. Keep the app shell simple and direct

> Keep the app shell in charge of the landing view, the interactive demo, and the case-study route. Use the existing hash-navigation pattern for the document route, lazy-load the document page, and keep the browser title and scroll position in sync when the route changes.
>
> Read `skills/react-architecture/SKILL.md` and `skills/performance-validation/SKILL.md`.

### 18. Write the case study from the actual code

> Turn the case-study Markdown into a clear architecture explanation for an engineering recruiter. Describe the real directory structure, functional React components, state flow, rendering setup, and trade-offs. Be proud of the work, but dont invent a backend, persistence layer, or team features that are not in the repository.
>
> Read `skills/markdown-diagrams/SKILL.md` and `skills/product-accuracy/SKILL.md`.

### 19. Add diagrams that clarify the architecture

> Add Mermaid diagrams for the app surfaces and the decision-record lifecycle. Keep each diagram focused enough to read on mobile, use names that match the code, and make sure a syntax error leaves the source visible instead of a blank page.
>
> Read `skills/markdown-diagrams/SKILL.md`.

## Try Demo workspace

### 20. Make the demo feel like one workspace

> Give the demo a clear sidebar with Home, My decisions, and Analytics. Keep the workspace header and back-to-site action easy to find, and preserve the same shell while the user switches between views.
>
> Read `skills/react-architecture/SKILL.md` and `skills/visual-design/SKILL.md`.

### 21. Build a focused decision form

> Let me write what was decided, why, when, and whether it still stands. Validate the text, date, and status before saving; normalize whitespace and Unicode; keep limits visible; and show a useful error instead of silently ignoring invalid input.
>
> Read `skills/decision-workflow/SKILL.md` and `skills/accessibility/SKILL.md`.

### 22. File decisions by status

> Show active and inactive decisions in separate interactive folders. Opening a folder should reveal its actual records, and choosing a file should open that decision. Keep folder contents derived from the same decision state so an edit or status change cannot leave stale copies behind.
>
> Read `skills/decision-workflow/SKILL.md`.

### 23. Present the decision as a paper record

> When a decision is selected, open its full title, rationale, date, and current status in a paper-like detail view. Use a native dialog, move focus into it, support closing it, and let the user edit the same record from there.
>
> Read `skills/decision-workflow/SKILL.md` and `skills/accessibility/SKILL.md`.

### 24. Make the records view useful

> Build a My decisions view with search over the title and rationale, status filters, newest-first ordering, and a count of the visible results. Give the empty and no-match states a next step, and keep edit and open actions on each record.
>
> Read `skills/decision-workflow/SKILL.md` and `skills/accessibility/SKILL.md`.

### 25. Make status changes reversible

> Let a decision move between Still active and No longer active, and let the user reactivate it later. Update the record in one place, reflect the change in its folder and list, and announce the result to assistive technology.
>
> Read `skills/decision-workflow/SKILL.md` and `skills/accessibility/SKILL.md`.

### 26. Show analytics that answer a real question

> Build a compact overview of total decisions, active versus inactive status, and activity by month. Derive every number from the current records, label the time window, and show a helpful empty state when there is no data.
>
> Read `skills/decision-workflow/SKILL.md` and `skills/visual-design/SKILL.md`.

### 27. Be honest about the demo's data boundary

> Keep this prototype's decision data in the existing client state and make it clear that entries disappear on refresh. Dont add fake login, cloud sync, or persistence claims. If the product later needs an API, keep that as a separate future step rather than pretending it already exists.
>
> Read `skills/decision-workflow/SKILL.md` and `skills/product-accuracy/SKILL.md`.

## Quality pass

### 28. Check keyboard, screen-reader, and motion behavior

> Review the menu, forms, folders, record dialog, and carousel with a keyboard. Add labels and announcements where they are missing, keep focus visible, and honor reduced-motion preferences without hiding useful content.
>
> Read `skills/accessibility/SKILL.md`.

### 29. Keep the visual system responsive and performant

> Check the landing page and workspace at mobile, tablet, and desktop sizes. Keep local assets base-path aware, limit GPU work to what is visible or animating, and avoid adding packages unless the existing stack cannot solve the problem.
>
> Read `skills/visual-design/SKILL.md` and `skills/performance-validation/SKILL.md`.

### 30. Verify the complete change

> Before calling this done, run the typecheck and production build. Then open the landing page, navigate into Try Demo, create and find a decision, and visit the case study. Check the browser console and make sure errors are reported clearly; dont mark a feature complete just because it compiles.
>
> Read `skills/performance-validation/SKILL.md`.
