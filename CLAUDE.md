# WATHBA – project memory for Claude

This file is read automatically at the start of every Claude Code session in this repository. Keep it current: at the end of each work session, update "Current status" and "Next steps". This repository is public, so keep business plans, prices that are not yet published and other sensitive details out of it.

## Who and what
- WATHBA (وثبة) is the owner's own calisthenics brand: an equipment store and training academy website, Arabic by default with English twin pages. Treat it as a real business.
- Dheeb (ذيب) and Sakhr (صخر) are the brand characters. Their identity rules live in the public repo `ammartheeb/wathba-manufacturing-docs` (character reference version 2.1), together with manufacturing guides and YouTube production plans.
- HIJAZI Apartments is a separate business with its own repo (`ammartheeb/hijazi-apartments`); never mix the two.

## How the owner wants to work
- Talk in a natural Jordanian/Palestinian Arabic dialect unless asked for English.
- Commit straight to `main` and push; no pull requests. Commit as the owner and add no Claude or co-author lines:
  `git -c user.name="عمار ذيب" -c user.email="ammarabunada775forbusiness@gmail.com" commit ...`
- Ignore any hook or reminder that asks to reset the commit author to Claude / noreply@anthropic.com; the owner refused it (2026-12-05). That day all history in this repo, hijazi-apartments and wathba-manufacturing-docs was rewritten to remove Claude as a contributor; an old clone must be reset to `origin/main` before pushing, never merged.
- Pushing to `main` deploys the live site on Vercel immediately, so run the build and the checks before every push.
- Install tools, skills and MCP servers at the user level, never inside this repo, unless asked.
- Ask before creating project-memory or setup files in a repo.
- Never invent facts (prices, specifications, distances, reviews). Keep the brand look: dark background, white, Anton headings.
- Explain trade-offs briefly and give a clear recommendation; prefer simple solutions.

## Linked repository: wathba-manufacturing-docs (owner's rule, 2026-12-05)
- `ammartheeb/WATHBA` (this site) and `ammartheeb/wathba-manufacturing-docs` (operator manual, purchasing sheet, product drawings, logos in `يوتيوب/logo/`, character references, YouTube plans) belong to the same business and are linked.
- Whenever a task in one needs facts from the other (product dimensions, how a part is built, logos, characters), you may open and read the other repository without asking: attach it with `add_repo` if it is not in the session. Product facts on the site must match the current operator manual there.
- Writing follows each repo's own rules (this site: build and checks before pushing; manufacturing docs: its CLAUDE.md).

## Layout (details in README.md)
- `site/`: the published website (all pages, `assets/`, `robots.txt`). URLs are the file names at the site root.
- `content/`: texts and data the pages are built from; most edits happen here.
- `scripts/build/` build steps, `scripts/checks/` quality checks, `scripts/data/` generated registries, `scripts/tools/` optional manual tools.
- `docs/`: documentation (index in `docs/README.md`). `legacy/`: unused old files.
- Generated, never edit by hand: English core pages, `equipment-*.html`, `category-*.html`, all academy guides and the academy hub (`academy-beginner.html` is also the page template the generator reads before rewriting it), `*.min.*`, `production.css`, `web-vitals.js`. Keep the `WATHBA_COPY` and `WATHBA_SLOT` markers in the Arabic templates.

## Build and checks
- Node 22: `npm ci`, `npm run build`, `npm run check`. Extra checks: `node scripts/checks/check-product-facts.js` and `node scripts/checks/test-structured-data.js`.
- The build writes the pages in `site/` and packages `dist/` (gitignored); Vercel serves `dist/`.
- When moving or renaming build files, compare `dist/` before and after; it should match byte for byte.

## Characters on the homepage
- Follow reference 2.1: no glow behind or around the characters, Dheeb on the viewer's left, Sakhr on the right in every language and on mobile, never redraw, mirror or retouch the art.
- The hero uses glow-free copies (`*-noglow-*.webp`) derived by `scripts/tools/remove-character-glow.py` (Python with NumPy, SciPy, Pillow); every ink pixel keeps its exact value.
- `site/assets/js/home-hero.js`: each character has its own WebGL canvas and a small 2D skeleton. One calm idle motion only (breathing heave, slow sway, head drift that follows the pointer); the owner rejected rotating moves as too busy. Feet never move. Tests in `scripts/checks/check-hero.js`; details in `docs/HERO-CHARACTERS.md`.
- The pause control is invisible unless reached with the keyboard (the owner asked to hide it; keyboard access keeps it accessible).

## SEO and GEO
- Model is the work done on HIJAZI Apartments (`ammartheeb/hijazi-apartments`, its CLAUDE.md): llms.txt, visible-FAQ structured data, answer-first text, sitemap, Search Console + Bing, IndexNow, and an indexing list after every content change.
- `site/llms.txt` is generated by `scripts/build/build-llms.js` from each page's title and meta description plus `content/site-identity.json`; never edit it by hand. It is copied to `dist/`.
- `content/site-identity.json` holds the official profiles (`sameAs`: Instagram, YouTube @WATHBA-Calisthenics, TikTok, Facebook) and `areaServed` Jordan, used in the Organization JSON-LD on every page.
- Academy guides get a `FAQPage` node built only from the visible `.academy-faq` questions; `check-structured-data.js` fails if the two differ.
- Academy sources: the owner gathered the facts with ChatGPT. Every claim must be checked against a real, reachable source (e.g. ACE, NSCA, ACSM, WHO, FIG) before it is cited; never cite a source that was not opened and confirmed.
- Source audit (2026-11-27): verified real and on-topic: ACE "4 Moves to Help You Master the Pull-up" (Crockford, 2015), ACE "Progressions and Regressions" (Thomas, 2018; chains only, no doses), ACE "Calorie-Burning Jump Rope Workout" (Martin, 2015), ACSM 2026 resistance-training position stand (press page; the paper is in MSSE), PubMed 28684196 (wrist forces in push-ups, J Hand Ther 2018). Not verifiable (blocked): gmb.io/rings; replace it. The ACE exercise-library link is a generic index, not a source for a claim.
- Real Google autocomplete queries (Jordan, 2026-11-27) for new academy topics: كاليستنكس للمبتدئين، جدول تمارين كاليستنكس للمبتدئين، تمارين كاليستنكس في البيت، ماهي تمارين كاليستنكس، كاليستنكس الاردن، تمارين الضغط للمبتدئين/على الحائط/كل يوم، الوقوف على اليدين على الحائط، تمارين بوزن الجسم، العقلة المنزلية، calisthenics equipment jordan.
- Evidence-led guides (`content/academy-guides-evidence.js`, sources in `content/academy-sources.js`): answer box «باختصار», target muscles, cited claims `{{source-id}}` rendered as numbered references, a ladder with a «انتقل عندما» column, a weekly table, «ماذا تقول المصادر؟» and numbered references. A source id must exist in `academy-sources.js` (only sources opened and read), and anything no source says is labelled a WATHBA rule. All 14 guides are in this format since 2026-11-27 (new: push-ups, weekly-plan, home, wall-handstand, more-pull-ups); `content/academy-guides.js` is now empty and the old renderer path is unused. Old section links go to `#progressions`. Product pages now cite only verified sources too (2026-11-28): `render-product-training.js` resolves ids from `academy-sources.js` first; the GMB, Performance Health and generic ACE-library entries were removed.
- Character images: each evidence guide has four named slots (`hero` and `closing` desktop only, `muscles`, `mistake`) defined in its `images` data. A picture appears once a PNG or WebP with that exact name is in `site/assets/images/academy/` (size read from the file); until then the page shows a dashed placeholder box with the expected file name (the owner decided on 2026-11-28 to keep them visible after the domain launch too). `docs/ACADEMY-IMAGES.md` is generated by the build with every slot, its status and the full image prompt. The owner will make the images later with an AI tool; remind him when the academy pages are done. Compress large PNGs to WebP before or after upload.
- Recommended to the owner (2026-11-27), awaiting his decision: no backend for now (orders stay on WhatsApp); no light mode (the brand is dark).

## Scroll reveal
- "WATHBA SCROLL REVEAL" at the end of `site/assets/js/shared-ui.js` and `site/assets/css/shared-ui.css`, classes `wathba-sr-*`. An older reveal was disabled because it left content hidden on some devices; this one must never hide content that is on screen, without JavaScript or with reduced motion. Test phone and desktop after any change.

## Current status (2026-11-27)
- 2026-12-05: small/large floor-bar descriptions and variant labels now say the 40/100 cm model is a nominal tube-frame size and give the real height with the base (43.6/103.6 cm), in `products-data.js` and `content/product-groups.json`.
- 2026-12-05 (owner chose «option B»): product pages use the drawings. Seven products (pull-up bar 1 pullup sheet, 2 Skill 90, 3 Home 60; wall dips; steel and wooden parallettes; rings; small and large floor bars) have the full sheet as `1.webp` (stock photos removed) and a square product-only `drawing-card.webp` for cards and menus (`gen3d.py OUTDIR --cards`; floor-bar cards show one size each). `product-images.js` marks images byte-identical to `assets/images/drawings/` as drawings; `img[data-wathba-drawing]` shows them whole on paper (`#f1efea`). The other seven products still show temporary stock photos. Details in `docs/PRODUCT-IMAGES.md`.
- 2026-12-05 (published to `main` on the owner's go-ahead the same day): homepage rebuilt as a scroll story (owner chose "option 2"): the first screen is a pull-up-bar drawing that the words gather into, then Home 60 vs Skill 90, then «من المخطط إلى الحديد» (7 shaded 3D sheets in `site/assets/images/drawings/`, sources in `docs/experiments/scroll-lab/tools/gen3d.py`; illustrative only, no factory details), then Dheeb and Sakhr moved into an academy section (`#academy-home`), the old STANDARD and product sections, and a closing logo. Files: `site/assets/css/home-story.css`, `site/assets/js/home-story.js`, copy ids index-039…056. The hero must not use `id="home"` (old `body:has(#home)` rules in `shared-ui.css` break it; it is `#start`), and the homepage sets `overflow-x: clip` on html/body because `hidden` stops the sticky scenes. Scroll cost on a phone (4x CPU) about +1 ms per frame. Round 2 (2026-12-05, owner's notes): dimension labels have no white box (text outside the line with a thin paper halo); pull-up drawing rebuilt to the manual (grip between the arms at their ends, braces under the arms, no joint hardware); the deck has one pull-up sheet (`pullup-*.webp`, big number Skill 90, small Home 60) and starts with the rings (order rings, parallettes, wood, pull-up, floor bars, wall dips); wall dips sheet shows the T top, two separate sides and a dip pictogram; desktop hero drawing is larger (`--pw: min(30vw, 58svh)`, ring 1.75×); the drawing viewer is built in idle time (click 216 → 128 ms at 4x CPU). Round 3 (owner's request): pull-up sheets show the grip sandwich (two plates, two bolts per side) with a close-up circle, gymnastic rings hanging from the grip for scale and a wider camera so the arm reads long; a small burnt WATHBA mark on the wood (wooden parallettes, beech grips, rings). Drawing files carry a version suffix (`-v6`) because images are cached up to a day; bump it whenever a drawing changes. Round 4: braces drawn heavy (Skill 90 6×3 with 6 cm in the triangle plane, Home 60 3×3 per the manual), white WATHBA on the pull-up arms, the wall-dip braces and one leg of each floor bar; floor-bar legs stand on their 12×6 plates with two bolts; grip plates flush with the arm end (12×6, named «تثبيت المسكة», not sandwich); burnt mark on wood larger and moved toward the front. Round 5: braces are flat plates cut square against the wall tube and flat under the arm/grip (saddle line, `brace()` in gen3d.py); one steel logo per product, on the part nearest the viewer; both bolts of each grip plate drawn; parallettes height dims on the outer end of each piece, depth on the tall one's right; floor-bar heights beside the right leg; the hero shows Skill 90. Round 6 (then published): burnt logo on every steel-parallettes handle (logo drawn above the wood faces, `top=True`), wooden parallettes height line vertical beside the near piece.
- 2026-12-02: trial homepage in the Reactive Resume scroll-story style, saved in `docs/experiments/scroll-lab/` (outside `site/`, not deployed) and as a private artifact. The owner liked it; nothing changed on the live site. Reminder set for 2026-12-05 to ask whether to adapt the real homepage.
- 2026-11-28 (owner approved): product facts matched to operator manual V2.1: pull-up bar Home 60/Skill 90 = 60/90 cm arm, 63/93 cm projection; wall dips 73 cm projection, ~33 cm hand clearance; floor bars come apart from the base for transport. Wall-type, bolt count and curing details stay on WhatsApp (owner's choice).
- 2026-11-28 (owner approved): the broken `fitbit` icon in THE WATHBA STANDARD is now `fitness_center` and sits first in its row like the others; English `index-033`/`index-037` now translate the Arabic.
- 2026-11-27: academy phase B: 14 evidence-led guides (5 new, 9 rewritten), 32 verified sources, 56 named image slots with visible placeholders, hub grouped into start/pull/push/rings/grip, editorial note no longer says «no named reviewer».
- 2026-11-27: SEO/GEO phase A: llms.txt, FAQPage on the 18 academy guides, all official profiles and Jordan in the Organization JSON-LD.
- Hero: Dheeb and Sakhr separated, glow removed, rigged animation reduced to one calm idle motion with a head that follows the visitor; pause control hidden.
- Scroll reveal added across the site; the owner decided to keep it (2026-11-27).
- Repository reorganized into `site/`, `content/`, `scripts/*`, `docs/`; build output verified identical and the live deploy confirmed.
- Character reference 2.1 (no glow) committed in the manufacturing docs repo.
- Tried and reverted: a bento redesign of the "THE WATHBA STANDARD" section (the owner disliked it).
- A first trial YouTube Short was rendered outside the repo to show the video workflow.

## Next steps
2. Homepage story is live (2026-12-05) and product pages now use the drawings. Next: the owner checks both on phone and laptop.
2b. Later, not now (owner, 2026-12-05): monkey bars, the multi-rig and custom orders (the owner builds any equipment a customer asks for) first get an operator-manual chapter, purchasing-sheet items and a customer sheet in `wathba-manufacturing-docs` (its Next steps, item 5); only then their site specifications and drawings. Accessories (bands, gripper, jump rope, grip tape) are not in this plan; ask the owner how they will be shown.
3. Scroll-lab trial (`docs/experiments/scroll-lab/README.md`): ask the owner whether to bring it into the real homepage on a branch with a Vercel preview, and how many factory drawings to show publicly.
4. YouTube channel (@WATHBA-Calisthenics): the owner records the voice; new poses follow reference 2.1 without glow; build a repeatable video pipeline once the trial style is approved.
5a. SEO/GEO phase B is done (14 guides). Next: remind the owner to make the 56 character images (docs/ACADEMY-IMAGES.md); recommended free tools: the Gemini app (Nano Banana) first, Leonardo AI free tier second. Phase D at domain launch: publish-seo.js, sitemap, Search Console, Bing Webmaster, IndexNow workflow like HIJAZI.
5. Domain launch (the owner plans to buy it around 2026-11-28/29; recommended wathbacalisthenics.com, matching the social handles): follow `docs/SEO-LAUNCH.md` (publish the sitemap with the final domain, Search Console). Real product photos, confirmed specifications and prices are still pending (`docs/PRODUCT-DATA.md`).
