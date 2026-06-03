# Duo Course Interactive Playground Guide

Interactive Playgrounds turn passive reading lessons into active learning sandboxes. Use an interactive playground when a lesson teaches a dynamic algorithm, state machine, parameter adjustments, or binary data structure that is best understood by "seeing it react."

---

## 1. When to Build a Playground

*   **Excellent Playgrounds**:
    *   **Bloom Filters**: Interactive shared bit array where typing a word hashes and lights up specific bits, and checking membership shows matches or collisions.
    *   **Cuckoo Hashing**: Step-through simulator showing displacement chains: inserting a key evicts a resident fingerprint and pushes it along the buckets.
    *   **HyperLogLog**: A virtual coin-flipper that simulates trails of zeroes and dynamically calculates and plots the cardinality estimate.
    *   **Count-Min Sketch**: A 2D counter matrix where clicking/submitting keywords increments corresponding hash columns and highlights cell minimums.
*   **Do Not Build a Playground**:
    *   If the lesson is purely historical or theoretical.
    *   If the interaction doesn't teach anything beyond what a static before/after SVG shows.
    *   If the simulation would require external libraries, canvases, or heavy runtimes.

---

## 2. Placement & Integration Rule

*   **Integrated Inline, Not Standalone**: A playground is a rich interactive element within a standard lesson, NOT a standalone lesson of its own. It should be embedded directly inline inside the regular lesson body (below the explanatory concepts and above the 2-question Self-check).
*   **Embed in Any Relevant Lesson**: Playgrounds are NOT restricted to only the last lesson in a section. Any lesson that teaches a concept requiring active user exploration or state simulation can and should host an inline playground.

---

## 3. Standard HTML Layout Specification

All playgrounds must be wrapped in a `.playground-box` and placed directly inside the lesson body. Use semantic elements:

```html
<div class="playground-box" id="hll-simulation" aria-label="Interactive HyperLogLog Register Simulator">
  <!-- A: Visual Output Frame -->
  <div class="playground-visual">
    <svg width="100%" viewBox="0 0 680 160" id="hll-svg" role="img" aria-label="Interactive registers representation">
      <!-- SVG paths, rectangles, circles with semantic class naming & IDs -->
      <g class="c-purple" id="bucket-selector">
        <rect x="20" y="30" width="100" height="40" rx="4" stroke-width="0.5"/>
        <text x="70" y="50" text-anchor="middle" dominant-baseline="central" id="status-label">Idle</text>
      </g>
    </svg>
  </div>

  <!-- B: Interactive Controls Console -->
  <div class="playground-controls">
    <div class="control-group">
      <label for="simulation-speed" class="playground-label">Simulate Flips: <span id="flip-count" class="playground-badge">100</span></label>
      <input type="range" id="simulation-speed" class="playground-slider" min="10" max="1000" step="10" value="100"/>
    </div>
    
    <div class="control-group button-group">
      <button type="button" class="playground-btn" id="run-flips">Flip Coins</button>
      <button type="button" class="playground-btn playground-btn-secondary" id="reset-flips">Reset</button>
    </div>
  </div>

  <!-- C: Explanatory Caption -->
  <p class="playground-desc">Use the slider to set the number of virtual coin flips and click Flip Coins to observe register updates in real time.</p>
</div>
```

---

## 4. Vanilla JS Scaffolding Pattern

Maintain all playground scripts inside a self-contained closure at the bottom of the HTML page, or wire it inside `app.js` using ID hooks. Always use **Vanilla JS** and a **state-to-view rendering architecture**.

### The Scaffolding Template

```javascript
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    const box = document.getElementById('hll-simulation');
    if (!box) return;

    // 1. DOM Elements
    const runBtn = box.querySelector('#run-flips');
    const resetBtn = box.querySelector('#reset-flips');
    const slider = box.querySelector('#simulation-speed');
    const badge = box.querySelector('#flip-count');
    const statusText = box.querySelector('#status-label');

    // 2. Self-Contained Local State
    const state = {
      flipsCount: 100,
      running: false,
      maxZeroes: 0
    };

    // 3. Event Listeners
    slider.addEventListener('input', function (e) {
      state.flipsCount = parseInt(e.target.value, 10);
      render();
    });

    runBtn.addEventListener('click', function () {
      if (state.running) return;
      state.running = true;
      simulateFlips();
    });

    resetBtn.addEventListener('click', function () {
      state.running = false;
      state.maxZeroes = 0;
      slider.value = 100;
      state.flipsCount = 100;
      render();
    });

    // 4. Algorithmic Simulation Logic
    function simulateFlips() {
      let currentFlips = 0;
      const interval = setInterval(() => {
        if (!state.running || currentFlips >= state.flipsCount) {
          clearInterval(interval);
          state.running = false;
          render();
          return;
        }
        
        // Statistical trial
        const zeroes = countTrailingZeroes();
        if (zeroes > state.maxZeroes) {
          state.maxZeroes = zeroes;
        }
        
        currentFlips += Math.ceil(state.flipsCount / 10);
        render();
      }, 50);
    }

    function countTrailingZeroes() {
      let count = 0;
      while (Math.random() < 0.5) {
        count++;
      }
      return Math.min(count, 8); // cap at 8 for visual reasons
    }

    // 5. State-to-View Render Loop
    function render() {
      // Synchronize slider and badge text
      badge.textContent = state.flipsCount;
      
      // Update SVG elements
      statusText.textContent = state.running ? `Flipping...` : `Max Zeroes: ${state.maxZeroes}`;
      
      // Toggle button states
      runBtn.disabled = state.running;
      runBtn.classList.toggle('disabled', state.running);
    }

    // Initialize View
    render();
  });
})();
```

---

## 5. Visual Playground Style Guidelines

Always use standard class tokens for layout consistency (defined in `styles.css`):
*   `.playground-box`: Contiguous box holding visual frame, controls, and description.
*   `.playground-visual`: Centered white/dark-card canvas frame holding the inline SVG.
*   `.playground-controls`: Flexible, responsive control bar supporting range inputs, radio groups, and buttons.
*   `.playground-slider`: Styled range inputs with uniform thumb and track behaviors.
*   `.playground-btn`: Rounded button matching standard themes (`playground-btn-secondary` for neutrals).
*   `.playground-badge`: Pill badge to reflect input numerical metrics.

---

## 6. Critical Playground Rules

1.  **Always Graceful Degradation**: The page must look excellent and be completely legible even if Javascript is disabled in the browser. The playground SVG must serve as a perfect static diagram in its initial state.
2.  **No Text Overflow**: Calculate text width boundaries explicitly inside the SVG if text changes.
3.  **Perfect Theme Integrity**: Use standard SVG styling classes (`.c-purple`, `.c-teal`, etc.) rather than hardcoding hex codes. This ensures shapes invert cleanly when light/dark themes are toggled.
4.  **No Network Resource Fetches**: Keep playgrounds fully client-side. All assets, SVGs, and states must load locally via `file://`.
