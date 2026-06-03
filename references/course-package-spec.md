# Duo Course Package Spec

This file defines the default architecture and quality bar for generated Course Packages.

## Package layout

```text
generated-courses/
  <course-slug>/
    index.html
    theme.css
    styles.css
    app.js
    course-data.json
    01-<lesson-slug>.html
    02-<lesson-slug>.html
    ...
```

Use this multipage layout by default.

## Architecture

- `index.html` is the Course Overview page
- each Lesson is usually a dedicated HTML page
- `theme.css` isolates all color, border, radius, font, and background pattern tokens (like notebook grids or dot grids) to allow simple theme-swapping.
- `styles.css` owns the persistent, layout-only house style (sizing, positioning, margins, Flexbox/Grid systems) and should be shared across the whole package rather than repeated inline per page.
- `app.js` owns theme switching, progress persistence, bookmarks if included, and self-check interaction
- `course-data.json` stores content-focused Course Data
- every HTML page should embed the page data it needs so the package still works when opened locally via `file://`

## App shell expectations

The package should include:

- overview hero with title, summary, meta, and thumbnail visual
- Section blocks with nested Lesson links
- main lesson pages with centered reading layout
- previous / next lesson navigation
- lightweight progress indicators
- Self-check state and completion persistence
- final wrap-up or completion moment near the last Lesson or back on the Overview page

## Runtime behavior

### Persistence

Use browser-local persistence for:
- completed Lessons
- current position or continue target
- submitted or answered Self-check results
- bookmarks/favorites if the Course includes them
- theme choice

### Progression

- all Lessons are normally visible from the Course Overview page
- the default experience is guided but open, not locked
- completed Lessons are revisitable
- Lesson pages should make the next step obvious

### Completion

A Lesson becomes complete when its Self-check is recorded as done.
This can happen after both MCQs are answered or after a page-level submit action.
The learner does not need to achieve a threshold score.

## Content rules

### Course brief

Display a compact brief with:
- Course Topic
- intended learner level
- chosen Course Angle
- learning goal
- scope
- estimated total time
- subtle generated-from-input disclosure

### Section

Each Section should have:
- conceptual title
- short description
- lightweight intro
- 3-5 Lessons by default unless the topic is unusually narrow or broad within the allowed range

### Lesson

Each Lesson should have:
- concept-specific title
- short time estimate
- explanation block
- example or analogy block
- visual block when useful (can be a static inline SVG or an embedded Interactive Playground)
- recap / key takeaway block
- Self-check with exactly 2 MCQs

### Self-check

Each question should include:
- prompt
- answer options
- correct answer marker or index
- short explanation

## Visual rules

- stable house style across Courses
- quiet editorial layout over dashboard chrome
- overview thumbnail plus lesson-level visuals
- use diagrams only when they add explanatory value
- prefer focused visuals over dense visual overload
- prefer inline SVG for structural, mechanism, and before/after explanations
- if a diagram becomes too dense, replace it with timelines, comparison cards, tables, concept grids, or step lists

## Accessibility

Always include:
- semantic landmarks
- logical heading hierarchy
- accessible button and form labeling
- focus states
- contrast-safe color usage
- keyboard support for navigation and Self-checks
- text alternative or caption for visuals
- reduced-motion-safe transitions

## Delivery constraints

- self-contained and dependency-light
- static-host-friendly
- local-open-friendly
- no backend
- no README required in generated output
