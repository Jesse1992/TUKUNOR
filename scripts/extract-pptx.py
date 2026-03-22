#!/usr/bin/env python3
"""
extract-pptx.py — Extract content from a PowerPoint (.pptx) file.

Usage:
    python extract-pptx.py <file.pptx> [--output <out.json>]

Output JSON structure:
    {
      "title": "Presentation title (from first slide or file name)",
      "slide_count": 12,
      "slides": [
        {
          "index": 0,
          "title": "Slide title text",
          "body": ["bullet 1", "bullet 2", ...],
          "notes": "speaker notes text",
          "images": [
            {"name": "image001.png", "data": "<base64>", "mime": "image/png"}
          ]
        },
        ...
      ]
    }

Requirements:
    pip install python-pptx
"""

import argparse
import base64
import json
import os
import sys

try:
    from pptx import Presentation
    from pptx.util import Pt
    from pptx.enum.text import PP_ALIGN
except ImportError:
    print(
        "ERROR: python-pptx is not installed.\n"
        "Run:  pip install python-pptx",
        file=sys.stderr,
    )
    sys.exit(1)


# ── helpers ──────────────────────────────────────────────────────────────────

def shape_text(shape) -> str:
    """Return all text from a shape's text frame, joined with newlines."""
    if not shape.has_text_frame:
        return ""
    lines = []
    for para in shape.text_frame.paragraphs:
        text = "".join(run.text for run in para.runs).strip()
        if text:
            lines.append(text)
    return "\n".join(lines)


def is_title_placeholder(shape) -> bool:
    """Return True if the shape is a title placeholder."""
    from pptx.util import Emu
    from pptx.enum.shapes import PP_PLACEHOLDER
    try:
        ph = shape.placeholder_format
        return ph is not None and ph.type in (
            PP_PLACEHOLDER.TITLE,
            PP_PLACEHOLDER.CENTER_TITLE,
        )
    except Exception:
        return False


def is_body_placeholder(shape) -> bool:
    """Return True if the shape is a body / content placeholder."""
    from pptx.enum.shapes import PP_PLACEHOLDER
    try:
        ph = shape.placeholder_format
        if ph is None:
            return False
        return ph.type in (
            PP_PLACEHOLDER.BODY,
            PP_PLACEHOLDER.OBJECT,
            PP_PLACEHOLDER.SUBTITLE,
        )
    except Exception:
        return False


def extract_bullets(shape) -> list:
    """Return a flat list of bullet strings from a text frame."""
    if not shape.has_text_frame:
        return []
    bullets = []
    for para in shape.text_frame.paragraphs:
        text = "".join(run.text for run in para.runs).strip()
        if text:
            level = para.level  # 0 = top-level
            prefix = "  " * level + ("• " if level == 0 else "◦ ")
            bullets.append(prefix + text)
    return bullets


def extract_images(slide) -> list:
    """Return a list of dicts for each image embedded in the slide."""
    images = []
    for shape in slide.shapes:
        if shape.shape_type == 13:  # MSO_SHAPE_TYPE.PICTURE == 13
            try:
                img = shape.image
                ext = img.ext or "png"
                mime = img.content_type or f"image/{ext}"
                b64  = base64.b64encode(img.blob).decode("ascii")
                images.append({
                    "name": f"image_{len(images):03d}.{ext}",
                    "data": b64,
                    "mime": mime,
                })
            except Exception:
                pass
    return images


def extract_notes(slide) -> str:
    """Return speaker notes text for a slide."""
    try:
        notes_slide = slide.notes_slide
        tf = notes_slide.notes_text_frame
        lines = []
        for para in tf.paragraphs:
            text = "".join(run.text for run in para.runs).strip()
            if text:
                lines.append(text)
        return "\n".join(lines)
    except Exception:
        return ""


# ── main extraction ───────────────────────────────────────────────────────────

def extract(pptx_path: str) -> dict:
    prs = Presentation(pptx_path)

    result_slides = []
    presentation_title = os.path.splitext(os.path.basename(pptx_path))[0]

    for idx, slide in enumerate(prs.slides):
        title_text = ""
        body_bullets: list = []

        for shape in slide.shapes:
            if is_title_placeholder(shape):
                title_text = shape_text(shape)
            elif is_body_placeholder(shape):
                body_bullets.extend(extract_bullets(shape))
            elif shape.has_text_frame:
                # Non-placeholder text boxes — include as body if non-empty
                extra = extract_bullets(shape)
                if extra:
                    body_bullets.extend(extra)

        # Use first slide's title as the presentation title
        if idx == 0 and title_text:
            presentation_title = title_text

        result_slides.append({
            "index":  idx,
            "title":  title_text,
            "body":   body_bullets,
            "notes":  extract_notes(slide),
            "images": extract_images(slide),
        })

    return {
        "title":       presentation_title,
        "slide_count": len(result_slides),
        "slides":      result_slides,
    }


# ── CLI ───────────────────────────────────────────────────────────────────────

def main():
    parser = argparse.ArgumentParser(
        description="Extract content from a .pptx file to JSON."
    )
    parser.add_argument("pptx", help="Path to the .pptx file")
    parser.add_argument(
        "-o", "--output",
        help="Output JSON file path (default: stdout)",
        default=None,
    )
    parser.add_argument(
        "--no-images",
        action="store_true",
        help="Omit base64 image data from output (smaller JSON)",
    )
    args = parser.parse_args()

    if not os.path.isfile(args.pptx):
        print(f"ERROR: File not found: {args.pptx}", file=sys.stderr)
        sys.exit(1)

    data = extract(args.pptx)

    if args.no_images:
        for slide in data["slides"]:
            slide["images"] = [
                {"name": img["name"], "mime": img["mime"]}
                for img in slide["images"]
            ]

    output = json.dumps(data, ensure_ascii=False, indent=2)

    if args.output:
        with open(args.output, "w", encoding="utf-8") as f:
            f.write(output)
        print(f"Written to {args.output}", file=sys.stderr)
    else:
        print(output)


if __name__ == "__main__":
    main()
