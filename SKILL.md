---
name: duo-course
description: Generate or revise bite-sized Duolingo-like course packages from a learner topic. The skill interviews for learner background and goal, proposes 3-5 Course Angles, then creates a self-contained static course app with a roadmap, Sections, Lessons, rich visuals, and 2-question Self-checks.
---

# Duo Course

Generate a complete Course Package for one Course Topic. The package should feel like a compact learning app: guided, visual, consistent, approachable, and static-host-friendly.

## When to use this skill

Use this skill when the user wants to:

- create a bite-sized course from a topic
- generate a Duolingo-like or Wondering-like learning artifact
- turn a subject into a roadmap with sections and lessons
- revise an existing generated course package

## Always read first

Before generating or revising a Course Package, read these files:

1. `./references/design-system.md`
2. `./references/page-patterns.md`
3. `./references/course-package-spec.md`
4. `./references/course-data-shape.json`

Then read as needed:

- `./references/components.md` for cards, timelines, comparisons, tables, and structured UI blocks
- `./references/diagrams.md` for inline SVG and explanatory diagrams
- `./references/charts.md` only if the course truly benefits from a chart
- `./templates/index.template.html`
- `./templates/lesson.template.html`
- `./templates/styles.template.css`
- `./templates/app.template.js`
- `./templates/theme.template.css`
- `./templates/themes/` (presets folder containing `claude.css`, `notion.css`, and `notebook.css`)
- `./example/postgres-heap-tables/README.md` when you want the canonical multipage layout example
- `./example/postgres-heap-tables/styles.css` and `./example/postgres-heap-tables/app.js` when you want the extracted shared shell patterns from that example

This skill owns its own UI, diagram, and visualization guidance. Do not depend on `../visualise/`.

## Intake flow

Default behavior is guided intake in chat.

### 1. Clarify the Course Topic first

If the learner request is ambiguous, clarify meaning before anything else.

Examples:
- `vectors` → geometric vectors, vector spaces, vector search, vector databases
- `transformers` → neural networks, electrical transformers, mathematical transforms

If the request is too broad, narrow it before generation.

Examples:
- `machine learning` → offer narrower Course Topic options
- `mathematics` → offer narrower Course Topic options

### 2. Build the Learner Profile

Ask for:
- learner background / prior knowledge
- learning goal

Ask at most 2 additional follow-up questions only if needed.
Good follow-ups:
- preferred scope or time budget
- preferred emphasis: intuition, rigor, application, fast overview
- output language, but only if unclear from the conversation

### 3. Propose Course Angles

Offer 3-5 Course Angles, with 4 as the default target.
Each Course Angle should combine:
- learner level
- emphasis
- scope
- tone

Keep them distinct enough that the learner is making a real choice.

### 4. Confirm output target

Default output location:
- `generated-courses/<course-slug>/`

If the folder already exists, ask whether to overwrite, revise in place, or create a new folder.

## Package contract

Generate a self-contained, dependency-light Course Package with:

- `index.html`
- one learner-facing HTML page per Lesson, typically `01-<lesson-slug>.html`, `02-<lesson-slug>.html`, ...
- `theme.css` (custom UI colors, fonts, and swappable background grid/dot pattern variables)
- `styles.css`
- `app.js`
- `course-data.json`

Optional extra HTML pages are allowed only when they materially improve the Course.

### Hard requirements

- multi-page course layout is the default
- `index.html` is the Course Overview page
- each Lesson usually has its own HTML page
- responsive across desktop and mobile, with mobile-first bias
- local browser persistence for progress, bookmarks if included, current position, theme, and self-check state
- static-host-friendly
- safe to open locally
- no backend
- no runtime CDN dependency unless absolutely unavoidable
- each HTML page must embed enough data to work reliably when opened directly via `file://`
- separate `course-data.json` for machine-readable content

## Course structure rules

### Overall shape

- one Course per Course Package
- one chosen Course Angle per Course Package
- adaptive Course size within a bounded range:
  - 3-5 Sections
  - 3-5 Lessons per Section
- use the smaller end for narrow topics, larger end for broader topics

### Section rules

- Section names must be conceptual, not generic difficulty labels
- include a lightweight Section intro
- Section is a grouping/orientation layer, not a replacement for Lessons

### Lesson rules

A Lesson is the smallest teaching unit.

Every Lesson must:
- cover one learnable concept or action
- have a concept-specific title
- feel bite-sized, structured as a sequence of **Slides** (each slide wrapped in a `<div class="slide">` container)
- each slide should contain 1-2 paragraphs and optionally 1 visual
- include exactly one Self-check with exactly 2 MCQs on the final slide
- include brief recap/context when it depends on prior Lessons
- work as a standalone page inside the larger Course

Use a semi-flexible lesson template. The content should be broken down into discrete `<div class="slide">...</div>` containers. Every slide should usually include:
- 1-2 paragraphs of concise explanation
- A visual block (inline SVG diagram, chart, or interactive playground) when explaining non-text concepts

Do not force decorative visuals into every Lesson.
However, **any visualization, diagram, or chart is highly preferred over HTML text/tables** when discussing non-text material. Prefer simple focused inline SVGs.

### Self-check rules

- exactly 2 MCQs per Lesson
- show immediate feedback once the learner answers
- reveal correct answers and brief explanations
- allow revisiting and retaking
- Completion can be recorded once both questions have been answered or the page-level self-check has been submitted
- no mastery system

### Progression rules

Use lightweight guided progression by default:
- all Lessons are visible from the Course Overview page
- progress is shown through completion state and next/previous lesson links
- completed Lessons remain revisitable
- bookmarks are optional but lightweight
- only add locked Sections or gated progression if the user explicitly wants it

## UI and content quality bar

### Tone

- approachable but not childish
- **No emojis** inside the course content, headings, summaries, or titles. The tone should remain highly professional, clean, and technical without casual chat icons.
- correctness-first with gentle simplification
- analogies are allowed when clearly marked as intuition rather than definition

### Visual design

- **Visual Quality Bar**: Every course page must wow the learner at first glance. Use polished typography, consistent vertical spacing, and highly tailored color palettes.
- **Tokens and Standards**: Always use the predefined CSS variables from `design-system.md` and reuse the color classes and line styles specified in `diagrams.md`.
- **Inline SVG Priority**: Prefer **inline SVG** as the primary visual standard for any custom illustration, spatial architecture, or mechanical system view. Avoid using generic icons or text-only boxes for complex visualizations. Inline SVG allows rich spatial, structural, and mechanical representations that map light/dark modes perfectly.
- **Route on the Verb (Visual Component Selection)**: Never force a random illustration. Select the visual element based on the pedagogical intent:

| Learning Goal | Visual Component Type | Preferred Implementation |
|:---|:---|:---|
| "how does X work" / explaining a mechanism | **Illustrative Diagram** | Inline SVG showing physical shapes, overlapping paths, or active states |
| "what are components of X" / containment | **Structural Diagram** | Inline SVG showing rounded nested regions with generous 20px padding |
| "walk me through steps / lifecycle" | **Flowchart / Step List** | Inline SVG flowchart (≤ 5 nodes) with clear arrows or sequential SVG paths |
| "how does it change over time / history" | **Timeline** | HTML `div.timeline` component with accompanying visual SVG indicators if beneficial |
| "compare X vs Y" / contrasts | **Comparison Cards / Table** | Side-by-side HTML `.comparison-grid` / `.comparison-table` with SVG icons |
| "explain multiple definitions / terms" | **Concept Grid** | HTML `.concept-grid` with `.concept-card` blocks and SVG illustrations |
| "show quantities / trend lines" | **SVG Chart** | Custom inline SVG bar or line chart inside `.diagram-frame` (never pure text/tables) |
| "simulate / play with X's behavior or state" | **Interactive Playground** | Inline SVG coupled with simple Vanilla JS inputs/controls in a `.playground-box` |

- **Interactive Playgrounds**: If a lesson teaches an algorithmic state machine, a binary data structure, or mathematical equations, it is highly preferred to embed an **Interactive Playground** directly inside that lesson page. Do NOT isolate playgrounds into separate, standalone pages or restrict them only to the end of a section; a playground is a core visual/interactive component of the lesson itself and should be placed inline alongside the explanatory text and the 2-question Self-check where it is most pedagogically useful. A playground consists of a `.playground-box` container with controls (sliders, range inputs, state toggle buttons) that dynamically manipulate an inline SVG visual in real time via local Vanilla JS. Do NOT force a playground if the lesson topic is purely theoretical or historical (in such cases, a high-fidelity static inline SVG is preferred).
- **Design Symmetry**: Match custom visual elements with descriptive prose and clear captions. Keep diagrams readable, avoiding crossed arrows, floating labels, or extreme visual clutter.

### Accessibility baseline

Always include:
- semantic HTML
- keyboard-accessible links, buttons, and Self-checks
- visible focus states
- sufficient contrast
- responsive text and layout
- captions or text alternatives for diagrams
- reduced-motion-safe interactions

### Navigation and review

- overview page should make the whole Course legible at a glance
- use previous / next lesson links on Lesson pages
- bookmarks are optional and lightweight
- search is optional and should be added only when the Course size materially benefits from it

### Course brief

Include a compact visible course brief in the app:
- Course Topic
- intended learner level
- chosen Course Angle
- learning goal
- scope
- subtle disclosure that the course was generated from learner input
- coarse estimated total Course time

Use simple per-Lesson time estimates if useful.

### References

Include a lightweight go-further / references area near the final wrap-up, not inside every Lesson unless truly necessary.

## Revision workflow

Support targeted revision for:
- one Lesson
- one Section
- the Course Overview page
- visual density or explanation style in specific places
- generated diagrams or structured visual blocks

Use full regeneration for:
- new Course Topic
- major Learner Profile changes
- different Course Angle
- a fundamental page layout change

Targeted revision updates the existing Course Package in place, but confirm before destructive rewrites.

## Safety behavior

If the requested Course Topic is unsafe or not appropriate for instructional generation:
- refuse when necessary
- otherwise redirect toward a safe adjacent Course Topic

## Implementation guidance

1. Read the Duo Course visual reference files first.
2. Read existing generated files before revising.
3. Use the template files as a scaffold, not as a cage.
4. Keep Course Data content-focused; keep presentation logic in the page shell and `app.js`.
5. Prefer inline SVG for custom visuals and structured blocks for standard patterns.
6. Prefer the multi-page editorial layout exemplified in `example/postgres-heap-tables/`.
7. Keep the package dependency-light and durable.
8. Prefer clarity over visual flourish.
9. **Strictly ban the use of Markdown formatting inline markers** (such as `**bold**`, `*italic*`, or `` `code` ``) inside the generated HTML content. The browser will render them literally. **Always use standard semantic HTML tags instead**: `<strong>` for bold, `<em>` for italics, and `<code>` for inline code.

## Output expectations

When you generate the package:

- create the output folder under `generated-courses/`
- write all package files
- if helpful, summarize what was generated and where
- do not create extra learner-facing files beyond the package contract unless the user asks
