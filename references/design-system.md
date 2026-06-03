# Duo Course Visual Design System

The Duo Course skill owns its own visual language. Do not depend on `../visualise/` when generating course UI, diagrams, or interactive teaching blocks.

## Design goals

- **Editorial first**: pages should feel like polished lesson notes, not a dashboard.
- **Compact but calm**: centered reading column, generous whitespace, low chrome.
- **Structured**: learners should always know where they are in the Course.
- **Diagram-led when useful**: use inline SVG to explain mechanisms, layouts, flows, and comparisons.
- **Static-friendly**: everything must work from local files without a backend.

## Core page shapes

### Course Overview page

Use `index.html` as the Course Overview page.

Expected elements:
- theme toggle in a light utility row
- title, summary, lesson count, estimated time, learner level
- one strong thumbnail visual near the hero
- Start / Continue link
- Section blocks with flat lesson links
- optional compact course brief or wrap-up note

### Lesson Page

Each Lesson should usually live on its own HTML page.

Expected elements:
- back-to-course link
- lesson position and progress bar
- lesson title and short subtitle
- narrative content in a centered column
- inline SVG or structured visual blocks where they help
- exactly one Self-check with 2 MCQs
- previous / next lesson navigation

## Tokens

All tokens are isolated inside `theme.css` so that the course theme and background can be swapped instantly without editing layout or structure styles.

Use these default CSS variables in generated pages and templates:

```css
:root {
  --bg-page: #F9FAFB;
  --bg-card: #FFFFFF;
  --bg-secondary: #F3F4F6;
  --bg-muted: #F8F6F1;
  --text-primary: #1F2937;
  --text-secondary: #6B7280;
  --text-tertiary: #9CA3AF;
  --border-default: rgba(0,0,0,0.10);
  --border-emphasis: rgba(0,0,0,0.20);
  --accent: #534AB7;
  --accent-bg: #EEEDFE;
  --accent-text: #3C3489;
  --teal: #0F6E56;
  --teal-bg: #E1F5EE;
  --coral: #993C1D;
  --coral-bg: #FAECE7;
  --amber: #854F0B;
  --amber-bg: #FAEEDA;
  --success: #059669;
  --success-bg: #ECFDF5;
  --error: #DC2626;
  --error-bg: #FEF2F2;
  --radius-md: 8px;
  --radius-lg: 12px;
  --font-sans: system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-mono: "SF Mono", "Fira Code", "Cascadia Code", monospace;

  /* Swappable Background Patterns (e.g. Ruled, Dot, or Grid notebook paper) */
  --bg-pattern: none;
  --bg-pattern-size: auto;
}
```

Mirror these with dark-mode overrides. Keep fills flat. No gradients, blurs, glow, mesh, or decorative shadows unless specified by the background pattern.

## Typography

- `h1`: 28-34px on course/lesson titles
- `h2`: 20-22px for section headings inside lessons
- body text: 16px
- muted helper text: 13-14px
- micro labels: 11-12px uppercase only when orientation materially benefits

Keep line length around 65-75 characters in lesson prose.

## Layout rules

- Overview and lesson pages both target a centered column around 720px wide.
- Use simple vertical rhythm. Let content breathe.
- Reserve strong card borders for concept blocks, callouts, quizzes, and comparison cards.
- Avoid sidebars unless the user explicitly asks for one.
- Prefer links and progress labels over complex navigation chrome.

## Visual rules

- Prefer **inline SVG** for diagrams more complex than 2-3 cards.
- Use 0.5px strokes for box borders and diagram containers.
- Use at most 2-3 semantic color families in one diagram.
- Put explanatory prose outside the diagram whenever possible.
- If a diagram becomes dense, switch to one of the structured UI components from `components.md`.

## Interaction rules

- Theme toggle is allowed and recommended.
- Progress, bookmarks, quiz state, and current position may persist in `localStorage`.
- Do not require search, gating, or heavy app-shell behavior unless the user asks for it.
- Lesson pages should still make sense with JavaScript disabled; JS enhances state and quiz persistence.

## Accessibility baseline

Always include:
- semantic landmarks
- visible focus styles
- keyboard-accessible links and buttons
- sufficient contrast in both themes
- text alternatives or captions for diagrams
- reduced-motion-safe interactions

## What not to do

- no dependency on the `visualise` skill at generation time
- no mermaid, canvas, or remote chart library by default
- no dashboard sidebar as the default layout
- no decorative gamification, XP, streaks, mascot UI, or fake app chrome
- no dense rainbow diagrams
