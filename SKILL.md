# Frontend Slides Skill

Create beautiful, interactive HTML/CSS presentation slides from descriptions, outlines, or PowerPoint files.

## Trigger Conditions

Use this skill when the user:
- Asks to create a presentation, slide deck, or slides
- Wants to convert a PPTX/PowerPoint file to HTML
- Requests "slides for [topic]"
- Asks to make content "presentation-ready"

## Capabilities

- Generate complete single-file HTML presentations
- Apply style presets (minimal, dark, corporate, creative, academic)
- Support slide transitions and animations
- Extract and convert PPTX files via `scripts/extract-pptx.py`
- Responsive viewport-based layouts that scale to any screen size

## Workflow

### From a description or outline

1. Ask for (or infer) the **style preset** and **number of slides**
2. Generate a complete HTML file using `html-template.md` as the base
3. Apply the chosen preset from `STYLE_PRESETS.md`
4. Add animations from `animation-patterns.md` as appropriate
5. Output a single self-contained `.html` file

### From a PPTX file

1. Run `python scripts/extract-pptx.py <file.pptx>` to extract content
2. Parse the JSON output (slides with title, body, notes, images)
3. Generate HTML using the extracted content
4. Apply a matching style preset

## Output Format

Always produce a **single self-contained HTML file** that:
- Works without any external dependencies
- Uses viewport units (`vw`/`vh`) for scaling
- Includes keyboard navigation (arrow keys, space)
- Has a slide counter
- Prints cleanly (one slide per page)

## Usage Examples

```
User: Create a 10-slide presentation on climate change
User: Convert my deck.pptx to a web presentation
User: Make slides for my project proposal, use the dark theme
User: Turn this outline into a presentation: [outline]
```

## Files in This Skill

| File | Purpose |
|------|---------|
| `SKILL.md` | This file — skill definition and workflow |
| `STYLE_PRESETS.md` | CSS theme presets (minimal, dark, corporate, creative, academic) |
| `viewport-base.css` | Base CSS using viewport units for responsive scaling |
| `html-template.md` | Full HTML boilerplate with navigation JS included |
| `animation-patterns.md` | CSS/JS animation snippets for slide transitions |
| `scripts/extract-pptx.py` | CLI tool to extract PPTX content to JSON |
