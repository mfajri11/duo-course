# Duo Course Page Patterns

These are the default page patterns for generated Courses.

## Preferred package shape

```text
generated-courses/
  <course-slug>/
    index.html
    styles.css
    app.js
    course-data.json
    01-<lesson-slug>.html
    02-<lesson-slug>.html
    ...
```

Use this multipage layout by default. Only collapse to a single HTML app when the user explicitly asks for it.

For the canonical concrete example, study:
- `../example/postgres-heap-tables/README.md`
- `../example/postgres-heap-tables/index.html`
- `../example/postgres-heap-tables/styles.css`
- `../example/postgres-heap-tables/app.js`

## `index.html` pattern

Purpose: orient the learner and make the Course feel approachable.

Recommended order:
1. utility row with theme toggle
2. hero with title, summary, meta chips
3. one overview visual or thumbnail diagram
4. Start / Continue button
5. Section blocks with lesson links
6. optional short course brief or final references note

## Lesson page pattern

Recommended order:
1. utility row with theme toggle
2. back-to-course link and lesson position
3. thin progress bar
4. lesson title + subtitle
5. main content blocks
6. Self-check with 2 MCQs
7. previous / next navigation
8. optional completion banner on the last lesson

## Content cadence inside a Lesson

A good default rhythm is:
- opening paragraph that answers “why should I care?”
- one explanatory section
- one visual or structured comparison
- one concrete example or implication
- one takeaway callout
- Self-check

## When to add extra pages

Add extra HTML pages only when they make the Course clearer, for example:
- a dedicated glossary page
- an appendix page
- a printable cheat sheet
- a references page

Do not add extra pages just because the user said it was okay.

## Persistence expectations

Use `app.js` to persist lightweight learner state:
- theme choice
- completed lessons
- quiz answers/results
- bookmarks if included

Each page should still be useful without loading any other page first.
