# HTML Template

Use this boilerplate for every generated presentation.
Replace `{{TITLE}}`, `{{PRESET_CSS}}`, and `{{SLIDES}}` with real content.

````html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{{TITLE}}</title>
  <style>
/* ── viewport-base.css (inlined) ─────────────────────────────────── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
:root {
  --bg: #ffffff; --bg-alt: #f5f5f5; --fg: #1a1a1a; --fg-muted: #666;
  --accent: #0066cc; --accent-2: #e8f0fe;
  --heading-font: system-ui, sans-serif; --body-font: system-ui, sans-serif;
  --heading-weight: 700; --slide-radius: 0px; --shadow: none;
  --slide-w: 100vw; --slide-h: 100vh;
  --slide-pad-x: 5vw; --slide-pad-y: 4vh; --gap: 2vh;
}
html, body { width: 100%; height: 100%; overflow: hidden; background: #111;
  font-family: var(--body-font); color: var(--fg); line-height: 1.5; }
#deck { position: relative; width: var(--slide-w); height: var(--slide-h); }
.slide {
  position: absolute; inset: 0;
  width: var(--slide-w); height: var(--slide-h);
  padding: var(--slide-pad-y) var(--slide-pad-x);
  background: var(--bg); color: var(--fg);
  display: flex; flex-direction: column; justify-content: center;
  overflow: hidden; opacity: 0; pointer-events: none;
  transition: opacity 0.35s ease;
}
.slide.active { opacity: 1; pointer-events: auto; }
h1 { font-family: var(--heading-font); font-weight: var(--heading-weight);
  font-size: clamp(1.6rem, 3.5vw, 5rem); line-height: 1.15;
  color: var(--fg); margin-bottom: var(--gap); }
h2 { font-family: var(--heading-font); font-weight: var(--heading-weight);
  font-size: clamp(1.2rem, 2.6vw, 3.8rem); color: var(--fg-muted);
  margin-bottom: var(--gap); }
h3 { font-size: clamp(1rem, 2vw, 2.8rem); color: var(--accent);
  margin-bottom: calc(var(--gap) * 0.6); }
p, li { font-size: clamp(0.9rem, 1.6vw, 2.2rem); line-height: 1.5; }
p { margin-bottom: var(--gap); max-width: 80vw; }
ul, ol { padding-left: 3vw; margin-bottom: var(--gap); }
li { margin-bottom: 0.5em; }
code { font-family: monospace; font-size: 0.88em; background: var(--bg-alt);
  padding: 0.15em 0.4em; border-radius: 3px; }
pre { font-family: monospace; font-size: clamp(0.7rem, 1.3vw, 1.8rem);
  background: var(--bg-alt); padding: 2vh 2vw; border-radius: 6px;
  overflow-x: auto; margin-bottom: var(--gap); max-width: 88vw; }
img { max-width: 100%; max-height: 60vh; object-fit: contain; }
.cols { display: grid; grid-template-columns: 1fr 1fr; gap: 3vw; width: 100%; }
.cols-3 { grid-template-columns: 1fr 1fr 1fr; }
.callout { background: var(--accent-2); border-left: 4px solid var(--accent);
  padding: 1.5vh 2vw; margin-bottom: var(--gap); }
#counter { position: fixed; bottom: 1.5vh; right: 2vw;
  font-size: clamp(0.6rem, 1vw, 1.4rem); color: var(--fg-muted);
  opacity: 0.7; user-select: none; z-index: 100; }
#progress { position: fixed; bottom: 0; left: 0; height: 3px;
  background: var(--accent); transition: width 0.3s ease; z-index: 100; }
@media print {
  html, body { overflow: visible; background: white; }
  #deck { width: 100%; height: auto; }
  .slide { position: relative; inset: auto; opacity: 1 !important;
    pointer-events: auto; page-break-after: always; break-after: page;
    width: 100%; height: 100vh; padding: 5%; }
  #counter, #progress { display: none; }
}
/* ── END viewport-base.css ────────────────────────────────────────── */

/* ── Style preset ─────────────────────────────────────────────────── */
{{PRESET_CSS}}
/* ── END preset ───────────────────────────────────────────────────── */
  </style>
</head>
<body>

<div id="deck">

  <!-- ═══════════════════════════════════════════════════════════════
       SLIDES  —  each .slide block = one slide
       First slide gets class "active"; rest start hidden.
       ═══════════════════════════════════════════════════════════════ -->

  <!-- TITLE SLIDE -->
  <div class="slide active" id="slide-1">
    <h1>{{TITLE}}</h1>
    <h2>{{SUBTITLE}}</h2>
  </div>

  {{SLIDES}}

  <!-- FINAL SLIDE (optional "thank you" / Q&A) -->
  <div class="slide" id="slide-last">
    <h1>Thank You</h1>
    <p>Questions?</p>
  </div>

</div><!-- /#deck -->

<!-- Slide counter -->
<div id="counter"><span id="cur">1</span> / <span id="tot"></span></div>

<!-- Progress bar -->
<div id="progress"></div>

<script>
(function () {
  'use strict';

  const slides  = Array.from(document.querySelectorAll('.slide'));
  const curEl   = document.getElementById('cur');
  const totEl   = document.getElementById('tot');
  const bar     = document.getElementById('progress');
  let   current = 0;

  totEl.textContent = slides.length;

  function goTo(n) {
    if (n < 0 || n >= slides.length) return;
    slides[current].classList.remove('active');
    current = n;
    slides[current].classList.add('active');
    curEl.textContent  = current + 1;
    bar.style.width    = ((current + 1) / slides.length * 100) + '%';
  }

  /* Keyboard navigation */
  document.addEventListener('keydown', function (e) {
    switch (e.key) {
      case 'ArrowRight': case 'ArrowDown': case ' ': case 'PageDown':
        e.preventDefault(); goTo(current + 1); break;
      case 'ArrowLeft': case 'ArrowUp': case 'PageUp':
        e.preventDefault(); goTo(current - 1); break;
      case 'Home': e.preventDefault(); goTo(0); break;
      case 'End':  e.preventDefault(); goTo(slides.length - 1); break;
    }
  });

  /* Click / tap to advance */
  document.getElementById('deck').addEventListener('click', function (e) {
    /* Right-half click → next; left-half → prev */
    if (e.clientX > window.innerWidth / 2) { goTo(current + 1); }
    else                                   { goTo(current - 1); }
  });

  /* Touch swipe */
  let touchX = null;
  document.addEventListener('touchstart', function (e) {
    touchX = e.touches[0].clientX;
  }, { passive: true });
  document.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) < 30) return;
    goTo(dx < 0 ? current + 1 : current - 1);
  }, { passive: true });

  /* Initialise progress bar */
  bar.style.width = (1 / slides.length * 100) + '%';
})();
</script>

</body>
</html>
````

---

## Slide snippets

Use these patterns inside `{{SLIDES}}`:

### Bullet list slide

```html
<div class="slide" id="slide-N">
  <h2>Section Title</h2>
  <ul>
    <li>First point with supporting detail</li>
    <li>Second point</li>
    <li>Third point</li>
  </ul>
</div>
```

### Two-column slide

```html
<div class="slide" id="slide-N">
  <h2>Comparison</h2>
  <div class="cols">
    <div>
      <h3>Option A</h3>
      <ul><li>Pro 1</li><li>Pro 2</li></ul>
    </div>
    <div>
      <h3>Option B</h3>
      <ul><li>Pro 1</li><li>Pro 2</li></ul>
    </div>
  </div>
</div>
```

### Image + text slide

```html
<div class="slide" id="slide-N">
  <h2>Visual</h2>
  <div class="cols">
    <div><img src="image.png" alt="Description"></div>
    <div>
      <p>Explanatory text goes here alongside the image.</p>
    </div>
  </div>
</div>
```

### Code slide

```html
<div class="slide" id="slide-N">
  <h2>Code Example</h2>
  <pre><code>function hello(name) {
  return `Hello, ${name}!`;
}</code></pre>
  <p>Brief explanation of what the code does.</p>
</div>
```

### Callout / quote slide

```html
<div class="slide" id="slide-N">
  <h2>Key Insight</h2>
  <div class="callout">
    <p>"The best way to predict the future is to create it."</p>
  </div>
  <p>— Peter Drucker</p>
</div>
```

### Section divider slide

```html
<div class="slide" id="slide-N" style="justify-content: center; text-align: center;">
  <h1 style="font-size: 5vw;">Part 2</h1>
  <h2>Subtitle for this section</h2>
</div>
```
