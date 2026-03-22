# Animation Patterns

Drop-in CSS/JS snippets for slide transitions and in-slide animations.
Apply sparingly — one or two patterns per presentation is usually enough.

---

## Slide Transitions

### fade (default)

Already built into `viewport-base.css` via `transition: opacity 0.35s ease` on `.slide`.
No extra code needed.

### slide-left (push)

Replace the default transition with a horizontal push effect.

```css
/* In <style> after preset */
.slide {
  transform: translateX(100%);
  transition: opacity 0.4s ease, transform 0.4s ease;
}
.slide.active {
  transform: translateX(0);
}
.slide.exit {               /* add this class in JS to the outgoing slide */
  transform: translateX(-100%);
  opacity: 0;
}
```

```js
/* Replace goTo() in the template script */
function goTo(n) {
  if (n < 0 || n >= slides.length) return;
  const prev = slides[current];
  prev.classList.add('exit');
  prev.addEventListener('transitionend', () => {
    prev.classList.remove('active', 'exit');
  }, { once: true });
  current = n;
  slides[current].classList.add('active');
  curEl.textContent = current + 1;
  bar.style.width   = ((current + 1) / slides.length * 100) + '%';
}
```

---

### zoom-in

Each new slide scales up from 90 % to 100 %.

```css
.slide {
  transform: scale(0.9);
  transition: opacity 0.4s ease, transform 0.4s ease;
}
.slide.active {
  transform: scale(1);
}
```

---

### flip (3-D card)

```css
#deck { perspective: 1200px; }
.slide {
  backface-visibility: hidden;
  transform: rotateY(90deg);
  transition: opacity 0.01s 0.2s, transform 0.4s ease;
}
.slide.active {
  transform: rotateY(0deg);
  transition: opacity 0.01s, transform 0.4s ease;
}
```

---

## In-Slide Element Animations

Add these classes to individual elements inside a slide.
They trigger when the slide becomes `.active`.

```css
/* ── Staggered entrance for list items ── */
.slide.active li {
  animation: fadeUp 0.4s ease both;
}
.slide.active li:nth-child(1) { animation-delay: 0.1s; }
.slide.active li:nth-child(2) { animation-delay: 0.2s; }
.slide.active li:nth-child(3) { animation-delay: 0.3s; }
.slide.active li:nth-child(4) { animation-delay: 0.4s; }
.slide.active li:nth-child(5) { animation-delay: 0.5s; }

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(1.5em); }
  to   { opacity: 1; transform: translateY(0);     }
}
```

---

```css
/* ── Slide-in from right (for images / callouts) ── */
.slide-in-right {
  opacity: 0;
  transform: translateX(3vw);
  transition: opacity 0.5s ease, transform 0.5s ease;
}
.slide.active .slide-in-right {
  opacity: 1;
  transform: translateX(0);
}
```

Usage:
```html
<img class="slide-in-right" src="chart.png" alt="Chart">
```

---

```css
/* ── Typewriter effect for a heading ── */
@keyframes typing {
  from { width: 0; }
  to   { width: 100%; }
}
@keyframes blink {
  50% { border-color: transparent; }
}

.typewriter {
  display: inline-block;
  overflow: hidden;
  white-space: nowrap;
  border-right: 0.1em solid var(--accent);
  width: 0;
}
.slide.active .typewriter {
  animation:
    typing   2s steps(40, end)   0.3s forwards,
    blink    0.75s step-end      infinite;
}
```

Usage:
```html
<h1><span class="typewriter">Your Heading Here</span></h1>
```

---

```css
/* ── Pulse highlight for a callout ── */
@keyframes pulse-border {
  0%, 100% { border-left-color: var(--accent); }
  50%       { border-left-color: var(--accent-2); }
}
.slide.active .callout {
  animation: pulse-border 2s ease 0.5s 3;
}
```

---

## Progressive Reveal (click-to-reveal bullets)

Replace the standard keyboard handler with this version to reveal list items
one by one before advancing to the next slide.

```js
/* Wrap each <li> in .reveal items before goTo is called */
document.querySelectorAll('.slide ul, .slide ol').forEach(function (list) {
  list.querySelectorAll(':scope > li').forEach(function (li) {
    li.dataset.hidden = 'true';
    li.style.visibility = 'hidden';
  });
});

let revealIndex = 0;

function nextAction() {
  const activeSlide = slides[current];
  const hidden = activeSlide.querySelectorAll('[data-hidden="true"]');
  if (hidden.length > 0) {
    hidden[0].style.visibility = 'visible';
    hidden[0].removeAttribute('data-hidden');
    revealIndex++;
  } else {
    revealIndex = 0;
    goTo(current + 1);
  }
}

document.addEventListener('keydown', function (e) {
  switch (e.key) {
    case 'ArrowRight': case 'ArrowDown': case ' ': case 'PageDown':
      e.preventDefault(); nextAction(); break;
    case 'ArrowLeft': case 'ArrowUp': case 'PageUp':
      e.preventDefault(); goTo(current - 1); break;
  }
});
```

---

## Usage Notes

- Transitions: pick **one** and apply globally.
- Element animations: use sparingly — maximum 2–3 per slide.
- Progressive reveal: best for technical walkthroughs; skip for executive decks.
- All animations respect `prefers-reduced-motion`:

```css
@media (prefers-reduced-motion: reduce) {
  .slide, .slide *, [class*="slide-in"], .typewriter {
    animation: none !important;
    transition: none !important;
  }
}
```
