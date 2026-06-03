# Duo Course Charts

Most Courses do **not** need charts. Use a chart only when the learner benefits from seeing numerical change, trend, distribution, or proportion.

## Prefer these in order

1. **Simple table** when exact values matter
2. **Metric cards** when only 2-4 summary numbers matter
3. **Inline SVG bar or line chart** when the shape of change matters

Avoid external chart libraries. Build charts with inline SVG so the package stays local-open friendly.

## Good chart use cases

- latency before vs after an optimization
- memory growth over time
- cache hit rates across strategies
- rough scale comparison between algorithms or storage overheads

## Avoid charts for

- pure definitions
- binary comparisons that fit as cards
- historical stories with little quantitative data
- made-up numbers that distract more than they teach

## Minimal SVG bar chart pattern

```html
<div class="diagram-frame">
  <svg width="100%" viewBox="0 0 680 220" role="img" aria-label="Bar chart comparing three approaches">
    <line x1="60" y1="180" x2="620" y2="180" stroke="var(--border-emphasis)" stroke-width="1"/>
    <rect x="100" y="92" width="90" height="88" rx="6" fill="var(--accent-bg)" stroke="var(--accent)" stroke-width="0.5"/>
    <rect x="270" y="54" width="90" height="126" rx="6" fill="var(--teal-bg)" stroke="var(--teal)" stroke-width="0.5"/>
    <rect x="440" y="126" width="90" height="54" rx="6" fill="var(--coral-bg)" stroke="var(--coral)" stroke-width="0.5"/>
    <text x="145" y="198" text-anchor="middle" font-size="12" fill="var(--text-secondary)">A</text>
    <text x="315" y="198" text-anchor="middle" font-size="12" fill="var(--text-secondary)">B</text>
    <text x="485" y="198" text-anchor="middle" font-size="12" fill="var(--text-secondary)">C</text>
  </svg>
</div>
```

## Minimal SVG line chart pattern

```html
<div class="diagram-frame">
  <svg width="100%" viewBox="0 0 680 220" role="img" aria-label="Line chart showing growth over time">
    <line x1="60" y1="180" x2="620" y2="180" stroke="var(--border-emphasis)" stroke-width="1"/>
    <line x1="60" y1="40" x2="60" y2="180" stroke="var(--border-emphasis)" stroke-width="1"/>
    <path d="M80 160 L190 140 L300 122 L410 90 L520 64" fill="none" stroke="var(--accent)" stroke-width="2"/>
  </svg>
</div>
```

## Chart rules

- Round numbers in labels.
- Keep axes minimal.
- Do not invent precision.
- Use one highlight color and one neutral support color.
- Explain the takeaway in nearby prose, not by stuffing the chart with annotation.
