# How I built Decision Log

Decision Log is a browser-based product prototype for capturing the reasoning behind team decisions: what was decided, why, when, and whether it still stands. The implementation brings a decision-record workflow together with an editorial landing page, a shader-driven image gallery, and a small analytics workspace.

The interesting engineering problem is coordination. Navigation, form state, dialogs, smooth scrolling, DOM animation, and WebGL all run in one client application, so each part needs a clear owner and a predictable lifecycle.

## Architecture at a glance

```mermaid
flowchart TD
  Browser --> Entry["main.tsx"]
  Entry --> Scroll["SmoothScroll and AppShell"]
  Scroll --> Nav["Site navigation"]
  Scroll --> Surface{"Current surface"}
  Surface -->|Landing| Home["HomePage"]
  Surface -->|Demo| Workspace["DecisionWorkspace"]
  Surface -->|Case study| Markdown["MarkdownPage"]
  Surface -->|Prompts| Markdown
  Home --> SharedCanvas["WebGLProvider and R3F media"]
  Home --> Gallery["GooeyHoverGallery and custom shaders"]
  Workspace --> Editor["DecisionEditor"]
  Editor --> State["In-memory decision state"]
  State --> Records["Search, filters, and records"]
  State --> Folders["Active and inactive folders"]
  Folders --> Paper["Decision Paper dialog"]
  State --> Analytics["Status and monthly activity"]
  Markdown --> Renderer["ReactMarkdown and GFM"]
  Renderer --> Diagrams["Mermaid, loaded on demand"]
```

## A function-based, feature-oriented structure

The application is built from React function components and hooks. The app shell owns navigation between the landing page, interactive demo, and document pages; each feature owns the state and effects that belong to it. Shared rendering and scrolling concerns are composed around the app rather than repeated in each page.

The document pages use hash routes (`#/case-study` and `#/prompts`). This keeps them directly addressable without requiring server-side route rewrites. The landing page and demo are two views managed by the app shell; the demo is intentionally an in-app view rather than a separate URL route.

```text
src/
├── app/
│   ├── main.tsx                 React entry, fonts, and StrictMode
│   ├── App.tsx                  App shell, navigation state, and page routing
│   ├── CaseStudyPage.tsx        Case-study Markdown wrapper
│   ├── PromptsPage.tsx          Prompt Markdown wrapper
│   └── MarkdownPage.tsx         Shared Markdown, GFM, and Mermaid renderer
├── content/
│   ├── case-study.md            This architecture case study
│   └── prompts.md               Editable prompt-page content
├── decision-log/
│   ├── components/
│   │   ├── DecisionWorkspace.tsx
│   │   ├── HomePage.tsx
│   │   ├── gooey-hover/          Gallery component, styles, and GLSL shaders
│   │   ├── webgl-provider/       Shared React Three Fiber render surface
│   │   ├── lens-media/           Lens-distorted media
│   │   ├── liquid-media/         Liquid media effect
│   │   ├── pixel-media/          Pixelated media effect
│   │   └── smooth-scroll/        Lenis and Motion frame coordination
│   ├── hooks/                    Browser and rendering hooks
│   ├── lib/                      Shared media and object-fit math
│   └── constants.ts              Base-path-aware public asset paths
├── components/ui/                Reusable visual primitives, including folders
└── shared/ui/                    Shared app UI, including the intro preloader

public/
├── gooey-hover/                  Gallery textures
├── images/                       Supporting static imagery
├── img-cover.webp                Landing-page cover
└── video-footer.mp4              Footer media
```

## Decision capture and state flow

The workspace models a decision as a small typed record:

```text
Decision = {
  id,
  title,
  rationale,
  decidedAt,
  status: "active" | "inactive"
}
```

`DecisionEditor` normalizes and validates input before it reaches the workspace. Titles are limited to 140 characters, reasons to 2,000, search to 200, and dates must be real ISO calendar dates. New records receive a UUID; edits and status changes update the matching record without replacing unrelated entries.

```mermaid
flowchart LR
  Capture["What, why, when, status"] --> Validate["Normalize and validate"]
  Validate --> State["DecisionWorkspace state"]
  State --> Derived["Chronological order and status groups"]
  Derived --> Folders["Active and inactive folders"]
  Folders --> Select["Select a decision"]
  Select --> Paper["Read or edit the decision paper"]
  State --> Search["Search title and rationale"]
  State --> Analytics["Status totals and six-month activity"]
```

The workspace derives its folders, filtered record list, counts, and monthly activity from the same state. The status folders and analytics stay in sync with the records; search and status filters are applied to the records view, while analytics summarize the full set. Selecting a folder item opens a native dialog containing the full record; editing from either the list or paper returns the user to the editor.

This is a front-end demo: decisions are held in React state and are cleared on refresh. There is no API, database, authentication, or cross-user synchronization in this build. Keeping that boundary explicit makes the interaction model testable without implying that a persistence layer already exists.

## Rendering and motion

The landing page combines DOM content with several GPU-backed effects. `WebGLProvider` hosts the React Three Fiber canvas used by the media and text components. Its render loop is set to manual mode and advanced by a shared Motion frame driver, allowing mounted canvases to render in a coordinated phase. Portals separate the base scene, overlay content, and post-processing effects.

The gooey gallery has a separate Three.js renderer because its tiles use their own shader materials and per-tile textures. It maps vertical page progress to a horizontal gallery track, caps pixel ratio at 1.5, observes visibility and size, and stops its animation loop while idle. Hover, selection, and scroll restart rendering only when needed. Reduced-motion preferences shorten or remove the gallery transitions.

`SmoothScroll` runs Lenis from Motion's frame scheduler instead of starting another independent animation clock. A `ResizeObserver` keeps its dimensions current as views and content change. This shared timing is important: scroll-linked DOM transforms, motion effects, and WebGL rendering should respond to the same frame rather than drift against one another.

## Content pages and diagrams

The case study and prompts are Markdown files under `src/content/`. `App.tsx` lazy-loads their page wrappers, while `MarkdownPage` provides the shared layout and GitHub-Flavored Markdown rendering. Mermaid is dynamically imported only when a Mermaid code fence is present. Diagram failures are reported in the page and the source is shown, so the content remains inspectable instead of disappearing.

## Interaction and accessibility

- Forms use associated labels, native date/select controls, field limits, and announced validation errors.
- Workspace views expose their active navigation state; result updates and save confirmations are announced to assistive technology.
- Decision details use the native dialog element, with focus moved to the close action when opened.
- The site menu traps keyboard focus while open and supports Escape to close.
- Gallery motion checks `prefers-reduced-motion`.

## Engineering trade-offs

This project puts complexity where the product experience needs it: derived decision views, predictable component-owned state, lazy document routes, and synchronized interactive rendering. It does not yet solve server concerns such as durable storage, permissions, audit history, or simultaneous editing. A production data layer could replace the demo's in-memory state while preserving the record model and the UI boundaries around capture, browsing, and review.
