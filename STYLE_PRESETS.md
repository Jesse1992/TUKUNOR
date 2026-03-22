# Style Presets

Reference these CSS variables and overrides when applying a theme to slides.
Inject the chosen preset's `<style>` block after `viewport-base.css`.

---

## minimal

Clean white background, dark text, thin accents. Works for any audience.

```css
/* preset: minimal */
:root {
  --bg:          #ffffff;
  --bg-alt:      #f5f5f5;
  --fg:          #1a1a1a;
  --fg-muted:    #555555;
  --accent:      #0066cc;
  --accent-2:    #e8f0fe;
  --heading-font: 'Georgia', serif;
  --body-font:   'Helvetica Neue', Arial, sans-serif;
  --heading-weight: 600;
  --slide-radius: 0px;
  --shadow:      none;
}
.slide { border-top: 4px solid var(--accent); }
h1 { font-size: 3.5vw; }
h2 { font-size: 2.8vw; }
```

---

## dark

Dark background with high-contrast light text. Great for demos and tech talks.

```css
/* preset: dark */
:root {
  --bg:          #0d1117;
  --bg-alt:      #161b22;
  --fg:          #e6edf3;
  --fg-muted:    #8b949e;
  --accent:      #58a6ff;
  --accent-2:    #1f3a5f;
  --heading-font: 'Segoe UI', system-ui, sans-serif;
  --body-font:   'Segoe UI', system-ui, sans-serif;
  --heading-weight: 700;
  --slide-radius: 0px;
  --shadow:      none;
}
.slide { background: var(--bg); color: var(--fg); }
code, pre { background: var(--bg-alt); color: #79c0ff; border-radius: 4px; padding: 0.2em 0.4em; }
h1 { font-size: 3.8vw; color: var(--accent); }
h2 { font-size: 3vw; }
```

---

## corporate

Professional blue/grey palette. Suitable for business presentations.

```css
/* preset: corporate */
:root {
  --bg:          #ffffff;
  --bg-alt:      #eef2f7;
  --fg:          #1c2b3a;
  --fg-muted:    #5a6a7a;
  --accent:      #003580;
  --accent-2:    #cfd8e3;
  --heading-font: 'Calibri', 'Arial', sans-serif;
  --body-font:   'Calibri', 'Arial', sans-serif;
  --heading-weight: 700;
  --slide-radius: 2px;
  --shadow:      0 1px 4px rgba(0,0,0,0.12);
}
.slide { border-bottom: 6px solid var(--accent); }
.slide-header {
  background: var(--accent);
  color: #fff;
  padding: 2vh 4vw;
  margin: -4vh -4vw 3vh;
}
h1 { font-size: 3.2vw; }
h2 { font-size: 2.5vw; color: var(--accent); }
```

---

## creative

Bold colours, playful typography. Good for marketing and creative pitches.

```css
/* preset: creative */
:root {
  --bg:          #fdf6ec;
  --bg-alt:      #fff3e0;
  --fg:          #1a0533;
  --fg-muted:    #6b4f72;
  --accent:      #e91e8c;
  --accent-2:    #7c3aed;
  --heading-font: 'Poppins', 'Trebuchet MS', sans-serif;
  --body-font:   'Inter', 'Helvetica Neue', sans-serif;
  --heading-weight: 800;
  --slide-radius: 12px;
  --shadow:      0 8px 32px rgba(233,30,140,0.10);
}
.slide {
  background: linear-gradient(135deg, var(--bg) 0%, var(--bg-alt) 100%);
  border-radius: var(--slide-radius);
  box-shadow: var(--shadow);
}
h1 {
  font-size: 4vw;
  background: linear-gradient(90deg, var(--accent), var(--accent-2));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
h2 { font-size: 3vw; color: var(--accent-2); }
```

---

## academic

Neutral serif type, structured layout. Suits research, lectures, and papers.

```css
/* preset: academic */
:root {
  --bg:          #fafaf8;
  --bg-alt:      #f0ede6;
  --fg:          #1c1c1c;
  --fg-muted:    #4a4a4a;
  --accent:      #8b1a1a;
  --accent-2:    #d4aa70;
  --heading-font: 'Palatino Linotype', 'Book Antiqua', Palatino, serif;
  --body-font:   'Times New Roman', Times, serif;
  --heading-weight: 700;
  --slide-radius: 0px;
  --shadow:      none;
}
.slide { border-left: 5px solid var(--accent); padding-left: 4vw; }
h1 { font-size: 3.2vw; color: var(--accent); font-style: italic; }
h2 { font-size: 2.6vw; border-bottom: 1px solid var(--accent-2); padding-bottom: 0.3em; }
blockquote {
  border-left: 3px solid var(--accent-2);
  padding-left: 2vw;
  color: var(--fg-muted);
  font-style: italic;
}
```

---

## How to apply a preset

1. Include `viewport-base.css` first (provides the layout foundation).
2. Add the preset's `<style>` block **after** the base styles.
3. Optionally override individual variables in a third `<style>` block.

```html
<style>/* viewport-base.css contents */</style>
<style>/* chosen preset contents */</style>
<style>
  /* per-presentation overrides */
  :root { --accent: #ff6600; }
</style>
```
