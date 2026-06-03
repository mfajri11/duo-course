# Duo Course Component Reference

Use components inside Lesson bodies to structure text and information elegantly. Choosing the right component makes lesson content readable, bite-sized, and highly accessible.

---

## Component Selection & Intent Mapping

Always choose the lightest, most semantically suitable component to convey your teaching goal. Remember that **inline SVGs** are the primary standard for illustrating mechanisms, structural anatomy, processes, and quantitative trends. Pure HTML components serve as supporting metadata layers:

| Intent / Goal | Component | HTML Class Structure | Rationale |
|:---|:---|:---|:---|
| **Simulate or step-through state changes** | **Interactive Playground** | `.playground-box` wrapping controls & SVG | Best for algorithmic state machines, simulations, or mathematical parameter play. |
| **Chronological history or event flow** | **Timeline** | `.timeline` with `.timeline-item` | Best for linear sequences over time or historical developments. |
| **Side-by-side structural comparison** | **Comparison Cards** | `.comparison-grid` with `.comparison-card` | Ideal for contrasting 2 distinct options or before/after paradigms. |
| **Multi-dimensional attributes contrast** | **Comparison Table** | `.comparison-table` with standard `table` | Best for mapping several features against multiple candidates. |
| **A linear sequence of operations / steps** | **Step List** | `ol.step-list` | Perfect for a numbered process (3–6 steps maximum). |
| **A group of vocabularies / terms** | **Concept Grid** | `.concept-grid` with `.concept-card` | Best for defining 2–4 terms side-by-side. |
| **Key metrics, limits, or sizes** | **Metric Strip** | `.metrics-row` with `.metric-card` | Great for 2–4 high-impact numbers and labels. |

---

## Component Code Blueprints

Ensure generated HTML pages strictly reuse these markup patterns:

### 1. Timeline (Chronological Sequences)
```html
<div class="timeline" aria-label="Chronological progression of the database engines">
  <div class="timeline-item">
    <div class="timeline-marker"></div>
    <div class="timeline-card">
      <p class="timeline-kicker">1980s</p>
      <h3>Postgres Origins</h3>
      <p>Developed as the POSTGRES research project at UC Berkeley, prioritizing object-relational storage.</p>
    </div>
  </div>
  <div class="timeline-item">
    <div class="timeline-marker"></div>
    <div class="timeline-card">
      <p class="timeline-kicker">1990s</p>
      <h3>SQL Adoption</h3>
      <p>Postgres added SQL support, evolving into the open-source PostgreSQL engine widely used today.</p>
    </div>
  </div>
</div>
```

### 2. Comparison Cards
```html
<div class="comparison-grid">
  <div class="comparison-card">
    <h3>Standard Index scan</h3>
    <p>Hops from B-Tree leaf to the physical heap page block to verify transaction visibility flags.</p>
  </div>
  <div class="comparison-card comparison-card-accent">
    <h3>Index-Only Scan</h3>
    <p>Skips the heap page lookup completely by verifying block visibility directly inside the Visibility Map.</p>
  </div>
</div>
```

### 3. Comparison Table
```html
<div class="comparison-table">
  <table>
    <thead>
      <tr>
        <th>Aspect</th>
        <th>Standard Heap Table</th>
        <th>Clustered Index Table</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Write Speed</strong></td>
        <td>Fast (unordered appends)</td>
        <td>Slower (requires key sorting)</td>
      </tr>
      <tr>
        <td><strong>Downtime Rebuilds</strong></td>
        <td>Online (via pg_repack)</td>
        <td>Offline (forces lockouts)</td>
      </tr>
    </tbody>
  </table>
</div>
```

### 4. Step List
```html
<ol class="step-list">
  <li><strong>Traverse B-Tree</strong> to locate target keys.</li>
  <li><strong>Query Visibility Map</strong> for all-visible bit values.</li>
  <li><strong>Retrieve Row data</strong> directly from index or physical heap block.</li>
</ol>
```

### 5. Concept Grid (Vocabulary Terms)
```html
<div class="concept-grid">
  <div class="concept-card">
    <div class="concept-term">FSM (Free Space Map)</div>
    <div class="concept-def">Companion fork file tracking available bytes across physical block pages.</div>
  </div>
  <div class="concept-card">
    <div class="concept-term">VM (Visibility Map)</div>
    <div class="concept-def">Companion fork file tracking clean, dead-row-free pages for scan routing.</div>
  </div>
</div>
```

### 6. Metric Strip
```html
<div class="metrics-row">
  <div class="metric-card">
    <p class="metric-value">8 KB</p>
    <p class="metric-label">Page Block Size</p>
  </div>
  <div class="metric-card">
    <p class="metric-value">23 Bytes</p>
    <p class="metric-label">Row Header Size</p>
  </div>
</div>
```

### 7. Callouts (Takeaways, Tips, Cautions)
Use callout structures to highlight critical warnings, tips, or summaries:
```html
<div class="callout callout-key">
  <span class="callout-badge key">★</span>
  <div class="callout-content">
    <strong>Key takeaway</strong>
    Explain the primary takeaway of the lesson clearly and concisely.
  </div>
</div>

<div class="callout callout-tip">
  <span class="callout-badge tip">💡</span>
  <div class="callout-content">
    <strong>Developer Tip</strong>
    Share a practical performance configuration or development tip here.
  </div>
</div>

<div class="callout callout-warn">
  <span class="callout-badge warn">⚠️</span>
  <div class="callout-content">
    <strong>Performance Warning</strong>
    Highlight write-amplification or memory-consumption locks here.
  </div>
</div>
```

### 8. Interactive Playgrounds (Vanilla JS Simulation Box)
Use this standard markup container to structure interactive playgrounds, grouping inline SVG graphics directly with range sliders, triggers, and state display elements.

```html
<div class="playground-box" id="hashing-playground" aria-label="Interactive hash collision simulator">
  <div class="playground-visual">
    <!-- Inline SVG Graphic showing active state -->
    <svg width="100%" viewBox="0 0 680 140" id="playground-svg" role="img" aria-label="Simulated bucket array">
      <rect x="10" y="30" width="100" height="40" rx="4" class="playground-node c-purple" id="bucket-0"/>
      <rect x="130" y="30" width="100" height="40" rx="4" class="playground-node c-blue" id="bucket-1"/>
      <rect x="250" y="30" width="100" height="40" rx="4" class="playground-node c-blue" id="bucket-2"/>
      <text x="60" y="50" text-anchor="middle" dominant-baseline="central" fill="var(--accent-text)" font-size="11" font-weight="600" id="bucket-0-text">Active</text>
    </svg>
  </div>
  
  <div class="playground-controls">
    <div class="control-group">
      <label for="hash-range" class="playground-label">Hash Parameter (Salt): <span id="salt-val" class="playground-badge">1</span></label>
      <input type="range" id="hash-range" class="playground-slider" min="1" max="10" value="1"/>
    </div>
    
    <div class="control-group button-group">
      <button type="button" class="playground-btn" id="simulate-step">Next Step</button>
      <button type="button" class="playground-btn playground-btn-secondary" id="reset-sim">Reset</button>
    </div>
  </div>
  
  <p class="playground-desc">Drag the slider to adjust hash seed distribution, or click Next Step to trigger an insertion displacement simulation.</p>
</div>
```

---

## Design and Symmetry Rules

1. **Keep it lightweight**: Do not stack multiple heavy components back-to-back. Let paragraphs of explanatory prose separate your tables, timelines, or card grids.
2. **Round all metrics**: Avoid overly precise or unrounded numbers in metric values unless they represent technical constants (e.g., `8 KB`, `23 Bytes`).
3. **No text clipping**: Ensure all tables use appropriate horizontal cell scaling and are responsive under mobile viewports (e.g., stacking grids on smaller screens).
