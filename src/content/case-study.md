# How I made Decision Log

Decision Log is a browser-based prototype for keeping the reasons behind team decisions. Each record says what was decided, why, when, and whether it still stands. The aim is simple: make the thinking behind a choice easier to find when the same question comes up again.

The project has three parts: an editorial landing page, a small workspace for creating and reviewing decisions, and supporting pages that explain the project.

## Design philosophy

### Make the reason as visible as the result

A decision is incomplete without its context. The workspace gives the choice, rationale, date, and status equal importance. Those fields also shape search, folders, and analytics, so the interface follows the way a team might revisit a decision.

### Use a quiet visual language

The landing page uses a paper-colored background, dark ink, a fine texture, and a compact grid. Large type sets the hierarchy; small labels carry supporting information. A script accent appears sparingly beside the main wordmark. The visual system is meant to feel like a considered record, not a generic software dashboard.

### Let motion explain the interaction

Motion is reserved for moments that benefit from it: revealing the page, responding to a pointer, moving through the gallery, or opening a record. It should support orientation rather than compete with the content. Reduced-motion preferences are respected where the gallery animates.

### Keep important information in reach

Navigation stays available across the site. The demo uses direct labels and familiar controls, and a selected decision opens as a paper-like record. The visual metaphor adds character without replacing readable text or usable controls.

## System overview

The app is a client-side React application. The app shell selects the landing page, demo workspace, or a document page. The workspace owns decision state; its lists, folders, and analytics are derived from that same state.

```mermaid
flowchart TD
  Browser --> Entry["App entry"]
  Entry --> Shell["App shell"]
  Shell --> Navigation["Shared navigation"]
  Shell --> View{"Current view"}
  View -->|Home| Landing["Landing page"]
  View -->|Demo| Workspace["Decision workspace"]
  View -->|Case study or prompts| Documents["Document pages"]
  Landing --> Media["Shared media rendering"]
  Landing --> Gallery["Interactive image gallery"]
  Landing --> Connect["Pricing, contact, and demo actions"]
  Workspace --> State["In-memory decision state"]
  State --> Records["Searchable records"]
  State --> Folders["Status folders"]
  State --> Analytics["Decision totals and activity"]
  Documents --> Markdown["Markdown content"]
  Markdown --> Diagrams["Diagrams rendered when needed"]
```

## App structure and navigation

`main.tsx` mounts the app. `App.tsx` coordinates the top-level view and navigation:

- The landing page is the default view.
- Try Demo switches to the workspace inside the app; it does not navigate to a separate page.
- The case study and prompt archive use the `#/case-study` and `#/prompts` hash routes.
- Document pages are loaded only when requested, keeping them separate from the initial landing view.

The landing page, workspace, and document pages have distinct responsibilities. Shared navigation and scrolling are composed around them, while each feature keeps its own content and behavior.

The landing page moves from the product introduction and context through the image gallery, plan information, contact details, and a final wordmark and footer. Navigation, pricing, and contact actions all lead to the same demo workspace. Customer, pricing, and service statements should be treated as concept content until they are supported by real evidence.

## Decision records and data flow

Each decision has a small, typed shape:

```text
Decision = {
  id: string,
  title: string,
  rationale: string,
  decidedAt: string,
  status: "active" | "inactive"
}
```

The capture form normalizes whitespace and Unicode, checks required fields, validates the calendar date and status, and enforces length limits. A valid record is added to or updates the workspace state.

```mermaid
flowchart LR
  Form["What, why, when, status"] --> Clean["Normalize and validate"]
  Clean --> Save["Create or update record"]
  Save --> State["One workspace state"]
  State --> Folders["Active and inactive folders"]
  State --> List["Search, filters, and ordering"]
  State --> Metrics["Status totals and monthly activity"]
  Folders --> Select["Select a record"]
  List --> Select
  Select --> Paper["Read or edit the paper"]
  Paper --> Save
```

The record list, folders, visible counts, and monthly activity are calculated from the same state. This avoids separate copies getting out of sync when a decision changes status or is edited. Search covers the title and rationale; status filters apply to the record list, while the analytics summarize all records.

Selecting a record opens a native dialog with its full details. The record can be edited from that view or from the list. The form reports invalid input instead of silently ignoring it.

### Data boundary

This is a front-end demo. Records live in React state and disappear when the page is refreshed. There is no server, database, sign-in, permissions model, or sharing between people. The current record shape and UI boundaries make those possible future additions, but they are not implemented here.

## Rendering and animation

The landing page combines ordinary page content with WebGL effects for selected text and media. A shared rendering surface coordinates those effects. The gooey gallery uses a separate renderer for its tile images and shader transitions.

Smooth scrolling and shared visual effects use a coordinated frame schedule rather than starting unrelated clocks. The gallery also watches its size and visibility and can pause when it has no active work. Public asset URLs account for the app's deployment base path.

The image and text effects enhance the page but are not the only way to understand it: headings, links, controls, and decision content remain regular page elements. Motion can be reduced for visitors who request it.

## Content pages

The case study and prompt archive are Markdown files under `src/content/`. Their page wrappers share one renderer for headings, links, tables, and code. Diagrams are rendered only when a document contains one; if a diagram cannot render, its source remains available to inspect.

## Accessibility and reliability

- Form fields have visible labels, native controls, character limits, and clear validation messages.
- Navigation exposes its active state and supports keyboard use.
- The menu can be closed with Escape and keeps keyboard focus inside while open.
- Decision details use a native dialog with a clear close action.
- Gallery motion responds to reduced-motion preferences.
- Validation and build checks can be run with `npm run typecheck` and `npm run build`.

## Project map

```text
src/
├── app/
│   ├── main.tsx                 App entry
│   ├── App.tsx                  View selection and navigation
│   ├── CaseStudyPage.tsx        Case-study page wrapper
│   ├── PromptsPage.tsx          Prompt archive wrapper
│   └── MarkdownPage.tsx         Shared document renderer
├── content/
│   ├── case-study.md            This document
│   └── prompts.md               Prompt archive
├── decision-log/
│   ├── components/
│   │   ├── HomePage.tsx
│   │   ├── DecisionWorkspace.tsx
│   │   ├── gooey-hover/         Gallery, styles, and shaders
│   │   ├── webgl-provider/      Shared visual rendering surface
│   │   ├── lens-media/          Media effects
│   │   ├── trusted-by/          Logo carousel
│   │   ├── pricing/             Plan information and demo actions
│   │   ├── lets-connect/        Contact and workspace actions
│   │   └── smooth-scroll/       Site-wide scroll coordination
│   ├── hooks/                   Browser and rendering hooks
│   ├── lib/                     Shared rendering calculations
│   └── constants.ts             Deployment-aware asset paths
└── shared/ui/                   Intro animation

public/
├── gooey-hover/                 Gallery images and textures
├── images/                      Page texture
├── img-cover.webp               Landing-page image
└── video-footer.mp4             Footer video
```

## What comes next

A production version would need durable storage, user access rules, and a history of changes. It would also need clear behavior when several people edit the same decision. These belong behind the current capture, browse, and review flows rather than being implied by this demo.

Any customer, pricing, or service claims on the landing page should be backed by real evidence before the site is presented as a live product.
