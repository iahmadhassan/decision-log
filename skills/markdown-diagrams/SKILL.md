---
name: markdown-diagrams
description: Author safe, maintainable Markdown pages with readable Mermaid diagrams.
---

# Markdown and diagrams

## Working rules

- Keep document content in `src/content/` and use the shared `MarkdownPage` renderer.
- Use standard Markdown and supported GitHub-Flavored Markdown features.
- Put architecture diagrams in Mermaid code fences and keep each diagram focused.
- Match node names and flows to code that exists; do not depict an API, database, or feature that is not implemented.
- Keep Mermaid syntax simple enough to read on small screens.
- Preserve the renderer's strict Mermaid security configuration and its visible error/source fallback.
- Do not use raw HTML to bypass the Markdown renderer.

## Done when

The page reads well without diagrams, each Mermaid block renders, and a diagram error still leaves its source available.
