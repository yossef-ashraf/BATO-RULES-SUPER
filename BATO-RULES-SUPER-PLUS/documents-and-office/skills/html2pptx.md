# HTML to Presentation Compatibility Guide

Use when converting HTML layouts into slide artifacts.

## Workflow

- Use a fixed slide size and explicit overflow rules.
- Keep text inside safe margins and measure long text before export.
- Avoid relying on browser-only layout behavior without a rendering check.
- Render every slide to an image and inspect clipping, overlap, contrast, and RTL direction.
- Re-run after every structural change.

This is a compatibility reference bundled so the package remains portable.
