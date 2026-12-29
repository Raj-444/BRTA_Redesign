# BRTA Redesign — a2i UI Design Challenge

Redesign of [brta.gov.bd](https://brta.gov.bd/) (Bangladesh Road Transport Authority) for the
a2i "UI Design Challenge" — make government services task-first, Bangla-first, and accessible.

**Art direction:** Highway Signage. Ink black + road-sign yellow, one rectilinear plate shape,
Vienna-Convention sign frames, a number-plate component, dashed lane rules, and Anek Bangla at a
condensed width for headlines.

## Run the React app

```bash
cd react-app
npm install
npm run dev      # http://localhost:5173
npm run build
```

## What is in this repo

| Path | What it is |
|---|---|
| `react-app/` | The working prototype (React 18 + Vite + Tailwind + Framer Motion) |
| `react-app/src/styles/design-tokens.css` | Design tokens — signage palette, plate shadows, contrast-verified |
| `react-app/src/components/ui/sign.jsx` | Signage primitives: `SignPlate`, `SignIcon`, `SignButton`, `SignField`, `SignTabs`, `NumberPlate`, `LaneRule`, `RouteStrip` |
| `react-app/src/components/ui/motion.jsx` | Motion primitives (IntersectionObserver + CSS, never stalls) |
| `react-app/DESIGN-NOTES.md` | Issue → fix → why log for every design decision, incl. the sign-semiotics correction |
| `PRD-BRTA-Redesign.md` | Product requirements: 5 personas, top 10 tasks, current-site audit, new IA, metrics |
| `DESIGN-SYSTEM.md` | Token/component spec (earlier generation — superseded by `design-tokens.css`) |
| `SERVICE-TEMPLATE-SPEC.md` | Service-detail page template spec |
| `A11Y-AUDIT-REPORT.md` | WCAG 2.1 AA + Bangla localization audit |
| `FULL-AUDIT-REPORT.md` | SEO / IA audit |
| `SUBMISSION.md` | Challenge submission write-up |
| `FIGMA-HANDOFF.md` | Figma frame spec |
| `IA-ARCHITECTURE.html` | Dark-themed IA diagram |
| `prototype.html`, `inner-page.html`, `service-template.html`, `agency-prototype.html`, `motion-edition.html`, `app-mockup.html` | Earlier static prototypes, kept as process evidence |

## Design decisions worth knowing

- **Bangla default**, English toggle, persisted in `localStorage`.
- **Government identity bar** — "গণপ্রজাতন্ত্রী বাংলাদেশ সরকার", জাতীয় তথ্য বাতায়ন, ministry, and the
  persistent accessibility toolbar (text size 3 steps, high contrast, reading guide) inline.
- **Max 6 nav items**, mapped to real section ids. No duplicate destinations.
- **8 primary tasks above the fold**, each a sign plate with one consistent frame (an earlier
  circle/square taxonomy was removed — it misclassified statutory services and was arbitrary).
- **High contrast** toggles on `<html>` so fixed overlays inherit it too.
- **Motion never owns visibility**: entrance animations are IntersectionObserver + CSS transitions
  with a timer fallback, so content cannot stall at `opacity: 0`.
- **Print** hides header/nav/toolbar and flattens shadows — checklists print on a home inkjet.

## Verified

| Check | Result |
|---|---|
| axe-core WCAG 2.1 A+AA @1440 / 375 | 0 violations, 29 passes |
| Tap targets < 44px | 0 |
| Horizontal overflow | none at 375 / 756 / 1440 |
| Bundle | 423 KB JS (129 KB gz), 47 KB CSS (9 KB gz) |
| Hero image | 14 KB WebP (was 428 KB JPEG) |

## Still open

- `Footer.jsx` main body and the remaining screens (`InteractiveTools`, `DirectoryAndNotices`,
  `DrivingLicencePage`, `GRSModal`, `MobileBottomBar`) still read through legacy token aliases;
  they work but are not yet rebuilt on the `Sign*` primitives.
- Partner lockups in the National Portal band are placeholders — production must use the official
  a2i / Cabinet Division / ICT Division / UNDP files.
- Social links, app-store URLs and the statistics figures are placeholders to confirm.
- BSP hand-off is a plain external link; SSO would need a2i/BRTA cooperation.

---

Built for the a2i UI Design Challenge · Bangladesh Road Transport Authority
