# Duo Course Diagram Reference

Use inline SVG for diagrams that materially improve the learner's understanding. In this course system, inline SVG is the absolute default for any visual representing spatial, systemic, structural, or mechanical relationships.

## Core Visual Parameters

- **Standard Lesson Diagram**: `viewBox="0 0 680 H"` (where `H` is typically between 120 and 240 depending on density).
- **Overview Thumbnail Diagram**: 320-420px wide visual centered under the hero in `index.html` (minimalist, 2-5 shapes, no dense text).
- **Stroke widths**: `0.5` for standard bounding box borders, `1` to `1.5` for connector arrows and emphasis paths.
- **Corner rounding**: `rx="4"` for default boxes, `rx="8"` for high-emphasis blocks.
- **Typography**: 14px for bold section/box titles (`font-weight="600"`), 12px for regular subtitles/descriptions, 10-11px only for micro-labels.
- **Symmetry**: Keep fills flat. No gradients, shadows, glows, blurs, or noise textures.

---

## Diagram Types & Selection Criteria

### 1. Illustrative Diagrams (Physical or Abstract Mechanisms)
Draw the actual mechanism or system geometry to build physical intuition. 
- **Trigger words**: *"how does X work"*, *"explain the process under the hood"*, *"visualize the physical structure"*
- **Rules**:
  - Shapes are freeform (paths, circles, ellipses, curves).
  - Geometry follows the subject's physical nature (e.g., memory pages, block pointers), not a rigid grid.
  - Overlay threads and arrow vectors are encouraged to trace data flow.
  - Labels must sit cleanly outside the shapes, typically aligned on one side with subtle leader lines.

### 2. Structural Diagrams (Containment & Anatomy)
Show nested structural relationships—things inside other things.
- **Trigger words**: *"what is the architecture of X"*, *"anatomy of X"*, *"what does X consist of"*
- **Rules**:
  - Use nested rounded rectangles.
  - **Nesting margins**: Enforce a minimum of 20px padding inside every container region.
  - Outer containers get the lightest background fills; internal regions get progressively darker fills (using CSS semantic classes).
  - Max 2-3 levels of nesting.

### 3. Flowcharts (Process Sequences)
Represent clear linear processes, request/response cycles, or transaction steps.
- **Trigger words**: *"walk me through the stages"*, *"what happens first"*, *"request path"*
- **Rules**:
  - Keep flows moving in a single direction (typically left-to-right or top-to-bottom).
  - Limit to a maximum of 4-5 nodes. Decompose if there are more.
  - Gaps: Enforce 60px between boxes and 24px padding inside.
  - Arrows must never cross boxes. If direct lines cross an element, route them around using L-bends.

---

## Precision Sizing & Text Fitting

To prevent text from clipping or overflowing, calculate rectangle widths using character lengths:
- At 14px font size, **each character is approximately 8px wide**.
- A label with 15 characters (e.g., `"Buffer Pool"`) requires a width of at least `15 × 8 + 24 (padding) = 144px`.
- Enforce these standard box dimensions:

### Single-Line Node (44px Height)
```svg
<g class="c-blue">
  <rect x="100" y="20" width="180" height="44" rx="6" stroke-width="0.5"/>
  <text class="th" x="190" y="42" text-anchor="middle" dominant-baseline="central" font-size="12" font-weight="600" fill="var(--accent-text)">Label</text>
</g>
```

### Two-Line Node (56px Height)
```svg
<g class="c-purple">
  <rect x="100" y="20" width="200" height="56" rx="8" stroke-width="0.5"/>
  <text class="th" x="200" y="38" text-anchor="middle" dominant-baseline="central" font-size="12" font-weight="600" fill="var(--accent-text)">Title</text>
  <text class="ts" x="200" y="56" text-anchor="middle" dominant-baseline="central" font-size="10" fill="var(--text-secondary)">Subtitle</text>
</g>
```

---

## Safe SVG Boilerplate & Arrows

Always declare clean definitions and reuse standard arrow markers to keep lines tidy.

```svg
<svg width="100%" viewBox="0 0 680 180" role="img" aria-label="Descriptive accessibility title">
  <defs>
    <!-- Multi-theme compatible arrowhead -->
    <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>
  
  <!-- L-Bend Arrow Route -->
  <path d="M 100 50 L 150 50 L 150 100 L 200 100" fill="none" stroke="var(--border-emphasis)" stroke-width="1.5" marker-end="url(#arrow)"/>
</svg>
```

---

## Standard Semantic Color Ramps

Use the following semantic class conventions in your SVG markup. Do not hardcode raw hex values inside shape styles; use classes so they toggle beautifully in dark mode.

- **`.c-purple`** (Accent/Current Focus):
  - Shape fill: `var(--accent-bg)` | stroke: `var(--accent)`
  - Text: `var(--accent-text)`
- **`.c-teal`** (Live / Enabled / Success path):
  - Shape fill: `var(--teal-bg)` | stroke: `var(--teal)`
  - Text: `var(--teal)`
- **`.c-coral`** (Obsolete / Dead / Error path):
  - Shape fill: `var(--coral-bg)` | stroke: `var(--coral)`
  - Text: `var(--coral)`
- **`.c-amber`** (Warning / Reserved capacity):
  - Shape fill: `var(--amber-bg)` | stroke: `var(--amber)`
  - Text: `var(--amber)`
- **`.c-blue`** (General structural support):
  - Shape fill: `var(--bg-secondary)` | stroke: `var(--border-emphasis)`
  - Text: `var(--text-primary)`

---

## Designing SVGs for Interactivity

To enable seamless interactivity in playgounds, follow these guidelines when writing your inline SVGs:

1. **Unique Selectors**: Assign descriptive `id` attributes to every element that needs state changes (e.g., `id="cell-0"`, `id="hash-connector-2"`, `id="counter-display"`).
2. **Interactive Affordance**: Add the class `.svg-interactive` (which maps `cursor: pointer` and pointer events) to any shape the user should be able to click directly.
3. **Dynamic Text Targets**: Ensure labels targeted for text changes (like value readouts or indexes) have a specific `id` and include `dominant-baseline="central"` and `text-anchor="middle"` so text stays perfectly centered even when string length changes.
4. **Interactive SVG States**: Leverage these CSS-supported semantic state classes:
   - **`.is-active`**: Highlight elements currently being computed (e.g., cell selected by the hash prefix).
   - **`.is-disabled`**: Fade out inactive paths or indices to reduce cognitive load during step-throughs.
   - **`.is-highlighted`**: Draw attention to a specific node using high-contrast bounds.

---

## Common Failures Checklist

1. **Arrow through a box**: Check start/end coordinates against physical box rectangles.
2. **Connector without `fill="none"`**: If omitted, standard browser renderers fill paths with solid black. Always write `fill="none"` on connectors.
3. **Missing `dominant-baseline="central"`**: Omit this and the text sits 4-5px too high relative to its vertical coordinate.
4. **Too many colors**: Limit to a maximum of 2-3 ramps in a single lesson.
5. **No text captions**: Always place descriptive captions underneath your `.diagram-frame` elements.
6. **Hardcoded Inline State Values**: Do not modify inline style values via JS if possible. Toggle CSS semantic classes (`.is-active`, `.is-disabled`) on SVG containers instead to preserve accessibility and theme safety.
