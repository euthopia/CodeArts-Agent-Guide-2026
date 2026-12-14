# CodeArts Agent Guide 2026

Starter guide for Huawei Cloud CodeArts Agent.

| Version | Path | Notes |
|---|---|---|
| v2 | [`v2/index.html`](v2/index.html) | Redesigned guide: action steps (Click / Type / Select) with hover tooltips and aligned highlights, starred CodeArts features, light and dark themes, Spec-driven wait plan (~40 min) with console detour, sample shop, FAQ with common errors |
| v1 | [`v1/index.html`](v1/index.html) | Original Starter Pack |
| Sample | [`samples/luma-shop/`](samples/luma-shop/) | Luma Home — build-free responsive shop demo (HTML/CSS/vanilla JS) |

## Live site (GitHub Pages)

After Pages is enabled on `main` (root), the pages are published at:

- Landing page: `https://euthopia.github.io/CodeArts-Agent-Guide-2026/`
- Luma Home sample: `https://euthopia.github.io/CodeArts-Agent-Guide-2026/samples/luma-shop/`
- v2 guide: `https://euthopia.github.io/CodeArts-Agent-Guide-2026/v2/`
- v1 starter pack: `https://euthopia.github.io/CodeArts-Agent-Guide-2026/v1/`

## Editing v2

Content lives in `v2/src/data.js` (chapters, steps, FAQ). Each step's box is `[x, y, w, h]` in the screenshot's own pixels.
Screenshots are in `v2/src/screens/`. Rebuild the single-file page with `python3 v2/src/build.py` (needs Pillow).
