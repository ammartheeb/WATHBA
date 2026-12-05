# Scroll Lab (trial, 2026-12-02)

A trial homepage in the scroll-story style of the open-source Reactive Resume landing page (MIT), rebuilt for WATHBA: the brand stays (dark ground, white, Anton). Not part of the live site: it lives outside `site/`, so the build never publishes it.

- `index.html`: the page body as published to the private claude.ai artifact https://claude.ai/artifact/SBytowHsuXAEEuxuxPBSmL
- `preview.html`: the same page wrapped in a full HTML document; open it in a browser to view it locally.
- `img/`: simplified customer drawings (shaded 3/4 views made by `tools/gen3d.py OUTDIR`, rendered by `tools/render.js OUTDIR PNGDIR`; only the overall sizes published in `content/product-facts.json`, no welds, bolts, plates or internal positions), characters and photos from `site/assets/images/`.

Scenes: hero (word fragments converge into the Home 60 drawing), choose (pinned, 63 → 93 cm), product drawings (pinned deck on desktop, swipe carousel on phone), academy with Dheeb (left) and Sakhr (right), WATHBA STANDARD, FAQ, closing.

Owner liked it (2026-12-02). Open decision: whether to move it into the real homepage (on a branch with a Vercel preview first), Factory drawings were replaced with simplified customer drawings on 2026-12-05 at the owner's request (pull-up bars and parallettes first, plus floor bars, wall dips and rings).

2026-12-05, round 2 (owner: the flat drawings looked cheap, sheets too small): drawings redone as shaded 3D views on warm paper, the drawings deck is larger and turns with the scroll on phones too, a round pager (counter, progress, prev/next) jumps to a sheet, and the closing logo is a compact row (ENGINEERED · art · FOR POWER) instead of the tall square.
