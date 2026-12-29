# Design Redesign Notes — React app (v2)

**Location:** `/Users/raj/Projects/Redesign BRTA/react-app`
**Run:** `npm run dev` → http://localhost:5173 · Build: `npm run build`

## What changed and why

| # | Issue found in v1 | Fix | Why it matters |
|---|---|---|---|
| 1 | Default language was English (`lang` state started `'en'`), contradicting the Bangla-first brief | Default is now `bn`; preference persisted in `localStorage` | a2i challenge requires Bangla default |
| 2 | No accessibility toolbar existed in the UI even though `contrast`/`fontSize` state existed in context | Built `A11yToolbar` — text size (3 steps), high contrast, reading guide, reset — inline in the gov bar on desktop, floating sheet on mobile | Requirement: assistive controls must be persistent, not a bottom-of-page widget |
| 3 | High-contrast mode was applied **inside** a wrapper `<div>`; fixed-position UI (dock, modal, toolbar) escaped it and stayed light | `.high-contrast` now toggles on `<html>`; every colour reads a CSS token | Real high-contrast must cover overlays too |
| 4 | Colours were hard-coded hex in 16 files (`#084C35`, `#006B3F`, `#0A5C3B`, …) — three competing greens | All hex replaced by semantic tokens (`--color-primary`, `--color-text`, `--color-border` …) | Single source of truth; high contrast works automatically |
| 5 | Accent `#B5892F` used as text → **3.19:1**, fails AA | Accent split: `--accent-500` decorative only, `--accent-600 #8F6A20` (**4.94:1**) for text | WCAG 2.1 AA |
| 6 | Notice rows clipped Bangla matras (`line-height` 1.65 for 14.5px type) | Bangla line-height raised to **1.75** globally (`--leading-bangla`), body 16px min | Matra clipping was visible in the screenshot |
| 7 | No government identity bar | Added: "গণপ্রজাতন্ত্রী বাংলাদেশ সরকার" + জাতীয় তথ্য বাতায়ন link + ministry, above the brand row | National Portal framework convention |
| 8 | Nav had 4 links, no Fees/Services/About/Contact; "Verify Status" duplicated the hero | 6 links mapped to real section ids: সেবা সমূহ · ফি ও ভাড়া · সার্কেল অফিস · বিজ্ঞপ্তি · বিআরটিএ সম্পর্কে · যোগাযোগ | Matches PRD IA |
| 9 | The floating desktop dock **covered hero body copy** and duplicated the header nav | Dock deleted; mobile-only bottom bar (4 items) with real targets (`services`, `tools`, `contact` — two of which were broken ids) | Overlap bug + dead anchors |
| 10 | 33 interactive targets under 44px (most 32–36px, footer links 20px) | Measured in-browser and raised all to ≥44px; verified **0 remaining** at 375 / 756 / 1440 | WCAG 2.5.5 / mobile tap safety |
| 11 | Heading hierarchy jumped: h1 → h2 → h3 out of order, `h3` used for stat values | Audit run: single h1, h2 per section, h3 only for real sub-items | Screen-reader outline |
| 12 | Decorative grid background, Fraunces serif, 6 fonts requested | Removed grid; dropped Fraunces + DM Sans; fonts now Hind Siliguri + JetBrains Mono, loaded non-blocking | 3G budget, and `impeccable detect` flagged Fraunces as an overused AI-tell |
| 13 | Hero image: 428 KB JPEG, no dimensions, no format fallback | WebP 14 KB (+ JPEG fallback), width/height set, `decoding=async` | LCP on 3G |
| 14 | **Hero was animated in from opacity 0** — screenshot caught the H1 at 67% opacity | Hero renders statically; `MotionConfig reducedMotion="user"` wraps the app | LCP content must never depend on an animation frame; reduced-motion respected |
| 15 | GRS modal had no focus trap, no Esc, no field-level errors, `required` blocking with browser-default messages in English | Rebuilt: focus trap, Esc, focus-first-field, **plain-Bangla field errors** (`মোবাইল নম্বরটি ০১৭… দিয়ে শুরু হয়ে ১১ ডিজিটের হতে হবে`), `aria-invalid` / `aria-describedby` / `role="alert"` | Localization + WCAG 3.3.1 |
| 16 | No service-by-life-situation grouping, no statistics, no accountability row, no app promo, no emergency numbers | Added: 4 life-situation accordions, 3 stat cards, accountability row (Citizen's Charter / RTI / GRS / Innovation), BRTA Sheba promo, 333 / 999 / 102 | PRD homepage structure |
| 17 | Notices had no file size or category filter wiring that worked; download had no label | Notices now: category chips, date, tag, **file size (KB/MB)**, single anchor per notice with a labelled download affordance | Requirement "document download row (PDF size shown)" |
| 18 | Print styles existed in the token file but nothing used them | `@media print` hides header/nav/dock/toolbar, flattens shadows, prints link URLs | Document checklists must print on a home printer |
| 19 | `formatBytes` missing → sizes could not be shown | Added helper to `brtaData.js` | — |
| 20 | Reading guide did not exist | Added: horizontal ruler following pointer/touch, toggled from the toolbar | Requirement |
| 21 | <title> had a stray horse emoji `🐴` | Fixed, plus description, theme-color, OG locale, `GovernmentService` JSON-LD | SEO + credibility |

## Measured after the work

- **Interactive targets under 44px:** 0 at 375 / 756 / 1440 (was 33)
- **Horizontal overflow:** none at any width
- **Bundle:** 410 KB JS / 124 KB gzip · 39 KB CSS / 7.8 KB gzip
- **Hero image:** 428 KB → 14 KB (WebP)
- **impeccable detect:** 0 findings (was 2: overused-font, decorative grid)
- **Contrast:** every text pair used in the UI ≥ 4.5:1 (see `src/styles/design-tokens.css` header)
- **Print:** header, mobile nav, toolbar, dock hidden — verified with `Emulation.setEmulatedMedia('print')`

## Still open (needs real data, not design)

1. `.gov` identity assets — the seal/flag currently is a green dot placeholder; production needs the official Bangladesh coat-of-arms SVG from the National Portal kit.
2. Social links point to `facebook.com/brta.gov.bd` and a YouTube handle — confirm the live accounts before publishing (the site itself publishes no social links; the Facebook URL appears in a 2019 press note).
3. App store URLs are placeholders.
4. Statistics values are sample figures; wire to the statistics page or a CSV feed.
5. BSP login hand-off is a plain external link — SSO would need a2i/BRTA cooperation.

---

## Addendum — National Portal footer band

Added `src/components/ui/NationalPortalFooter.jsx`, appended under the BRTA footer,
mirroring the bangladesh.gov.bd framework footer:

- **Illustration strip** — inline SVG (≈3 KB, no network request): layered green
  trees + birds on the left, Bangladesh flag, Jatiya Sriti Soudho slabs, red sun
  disc and birds on the right, unified by a dark-green ground rule.
- **Legal line** — "© ২০২৬ সর্বস্বত্ব সংরক্ষিত বাংলাদেশ.গব.বিডি (জাতীয় পোর্টাল)"
  plus a live "সাইটটি শেষ হাল-নাগাদ করা হয়েছে" timestamp, Bangla numerals,
  locale-aware.
- **"পরিকল্পনা এবং বাস্তবায়ন"** partner row — a2i · Cabinet Division · ICT Division
  · UNDP. These are **placeholder lockups**; production must drop in the official
  logo files from the National Portal kit.
- **Scroll-to-top** — appears after 600 px of scroll, respects
  `prefers-reduced-motion`, sits at `bottom-[124px]` on mobile (above the bottom
  nav) and `right-8 / bottom-8` on desktop.

Colour/contrast held at the same tokens (text `--color-text`, secondary
`--color-text-secondary`); axe-core re-run after the addition: **0 violations,
30 passes**.

---

## Addendum — Motion layer (v2.1)

All animation lives in `src/components/ui/motion.jsx` plus two utilities in
`index.css`. Deliberately **CSS-driven, not JS-driven**.

**Why the first implementation was thrown away:** the initial pass used
Framer Motion variants for entrance reveals. In a throttled/interrupted tab the
variant timeline stalled and left real content frozen at `opacity: 0`–`0.32` —
i.e. cards that never appear. A screenshot caught it. Any animation that owns
content visibility can lose that bet, so:

| Rule | Implementation |
|---|---|
| Final state is always visible | the "shown" class/opacity is set by state, transition is only the polish |
| Never rely on one animation frame | `IntersectionObserver` + a 1200 ms timer fallback forces the shown state |
| Count-ups always land exactly | rAF easeOut + `setTimeout` guard that writes the exact `value` |
| Fee total reads as a recalculation | `SpringNumber` eases between old/new with the same exact-value guard |
| Reduced motion respected | `prefers-reduced-motion` → 1 ms opacity, transforms dropped |
| No layout thrash | transform/opacity only; accordion uses `grid-template-rows: 0fr→1fr` |

**Primitives:** `Reveal`, `Stagger`/`StaggerItem` (index-based CSS delays, no
timeline), `CountUp`, `SpringNumber`, `HoverLift` (CSS), `PanelSwap` (CSS
keyframe with `both` fill).

**Where motion is applied:**
- Hero — **none**. LCP text and the lookup widget render statically (motion was
  removed from the hero earlier for the same reason).
- 8 task cards — staggered rise, one-shot.
- Life-situation accordions — CSS grid-row expand + chevron rotate; the body is
  `inert` while collapsed so links leave the tab order.
- Fee calculator — panel cross-fade on tab change, spring on the total.
- Stats — count-up to 60,12,434 in Bangla numerals.
- Accountability row — staggered, hover lift.

**Verified after the rebuild:** axe-core 0 violations / 30 passes at 1440 and
375; 0 tap targets < 44 px; no horizontal overflow; all 8 task cards and all 4
life-situation cards reach `opacity: 1`; fee total lands exactly (৳ ৪,৫৪৫ →
৳ ৩৪৫ on selection change); collapsed accordions `inert`; dock does not overlap
the bottom nav.

---

## Addendum — Highway Signage art direction (v3)

Rebuilt on a real concept instead of a token refresh. **The design language is
Bangladesh road signage**: black + sign-yellow as the two structural colours
(yellow is a FIELD, never text on white), one rectilinear plate shape at
radius 4px, hard offset shadows instead of blurs, dashed lane rules between
bands, a number-plate component, and Anek Bangla at width 87 for headlines.

### Files
- `src/styles/design-tokens.css` — rewritten: `--ink`, `--sign-yellow`,
  `--sign-green`, `--sign-red`, `--sign-blue`, plate shadows, no gradients.
  Legacy names (`--primary-500`, `--red-500` …) are aliased onto signage
  values so the unconverted screens still read consistently.
- `src/components/ui/sign.jsx` — new primitives: `SignPlate`, `SignIcon`
  (Vienna Convention frames), `SignButton`, `SignField`, `SignTabs`,
  `NumberPlate`, `LaneRule`, `RouteStrip`, `SignShell`.
- `Header.jsx`, `HomePage.jsx`, `NationalPortalFooter.jsx`, `A11yToolbar.jsx`
  — rebuilt on those primitives.
- `Footer.jsx` — still the previous generation; needs converting.

### What the first signage pass got wrong (caught on screenshot review)

| Fault | Correction |
|---|---|
| Red ring used for "mandatory" | Red ring = **prohibition** under the Vienna Convention. Mandatory is a **blue disc**; information is a **blue square**. Frames recoloured. |
| Circle vs square taxonomy was arbitrary (statutory registration tagged "information", appointments tagged "mandatory") | The classification was not honest, so it was removed. One consistent blue plate per task, no legend. |
| Legend line explained a split that no longer existed, and listed a red triangle used nowhere in that section | Deleted. `triangle` remains in `SignIcon` for genuine warnings. |
| Accordion numerals reused the yellow square, colliding with the info-frame semantic | Numerals changed to plain outlined `01–04`. |
| Accessibility toolbar was `--color-text` on the black identity bar → invisible | Controls now inherit `currentColor`; a `tone` prop switches dark-bar and light-sheet variants. |
| `--ink-45` muted ink was 4.06:1 on the warm page ground | Darkened to `#6b6b6b` (4.76:1), stays AA. |
| Result rows used `dt`/`dd` inside `div` (axe: `dlitem`) | Wrapped in `<dl>` (HTML5 permits `div` wrappers). |
| `<title>` had a stray horse emoji | Removed. |

### Verified after the rebuild
- axe-core WCAG 2.1 A+AA: **0 violations / 29 passes** at 1440 and 375
- 0 interactive targets under 44px
- No horizontal overflow at 1440 / 375
- Frames verified uniform in-browser (8/8: radius 3px, `#10457A`)
- Build: 423 KB JS / 129 KB gz · 47 KB CSS / 9 KB gz

---

## Addendum — remaining screens converted to signage (v3.1)

The five screens that were still reading through legacy token aliases are now
built on the `Sign*` primitives. No behaviour changed on any of them.

| Screen | What changed |
|---|---|
| `Footer.jsx` | Card stack → information board: accountability rail of four sign plates (three white, emergency plate yellow field with black numerals), black footer field with dashed lane-separated link cells, black-headed notices-style columns, legal line. |
| `InteractiveTools.jsx` | Rounded panel → one sign plate; `AnimatedTabs` → `SignTabs` (black filled cell); preset pills → square toggle cells; breakdown card → ruled panel with a black header bar and a yellow total plate; `StatefulButton` → `SignButton`; empty states → dashed sign outline. |
| `DirectoryAndNotices.jsx` | Office cards → ruled list rows with a bordered phone plate; notices panel → headed board (black title bar, square filter cells, dashed row rules, bordered download cell, footer link row). |
| `DrivingLicencePage.jsx` | Framer `Timeline` → a numbered route: black step badges, uppercase kicker, ruled separators; FAQ → ruled accordion with `inert` panels; sidebar → two plates (quick facts + yellow-headed checklist). **Dropping the Timeline removed framer-motion from this route, so the bundle fell 419 KB → 298 KB (gzip 128 → 88 KB).** |
| `GRSModal.jsx` | Saved as a sign sheet: black header bar with yellow warning tile, sign fields, `SignButton` actions. Focus trap, Esc, inline plain-Bangla errors and `aria-invalid` wiring unchanged. |
| `MobileBottomBar.jsx` | Four divided cells; active cell filled black with yellow icon/label. |

**Also fixed while converting**
- `SignButton` `sm` was 40px → 44px, so every sign button meets the target size.
- Language pills 32px → 44px, identity-bar link 36px → 44px, hero helpline 36px → 44px.
- `--rule` was `#d8d5cd` (nearly invisible dashed rules on white) → `#b9b6ac`.
- Directory + notices anchor offset `scroll-mt-32` → `scroll-mt-[10rem]`; headings were landing under the sticky header on jump.
- Notice category badge was red for `urgent` and black otherwise — read as two different meanings. Unified to one outlined badge.
- Licence page claimed "১০০% অনলাইন (BSP)" next to a process that requires circle-office tests and biometrics → relabelled "আবেদন ও ফি / অনলাইন (BSP)".
- Fee-calculator left column stretched to match the right, leaving a large void → `items-start`.

**Verified after conversion**
- axe-core WCAG 2.1 A+AA: 0 violations on home (29 passes), licence page (24), GRS sheet (29), desktop + 375px.
- Interactive targets under 44px: 0 on every screen checked.
- No horizontal overflow at 1440 / 375.
- Build: 298 KB JS (88 KB gz) · 45 KB CSS (8.8 KB gz).

**Dead code left in place:** `BentoGrid`, `BorderOrbit`, `FlipWords`, `FloatingDock`,
`InfiniteMovingCards`, `PlaceholdersAndVanishInput`, `PointerHighlight`,
`StatefulButton`, `StickyBanner`, `Timeline`, `AnimatedTabs`, `MagneticButton`
are no longer imported by anything. Delete them if you want the tree clean.
