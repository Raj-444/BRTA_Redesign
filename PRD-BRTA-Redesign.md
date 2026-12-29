# PRD: BRTA Website Redesign — a2i UI Design Challenge

**Project:** Bangladesh Road Transport Authority (BRTA) website redesign  
**Challenge:** a2i "UI Design Challenge" — https://challenge.gov.bd/challenges/uichallenge  
**Current site:** https://brta.gov.bd/  
**Submission deadline:** 31 December 2026  
**Deliverables:** Homepage (desktop + mobile), 1 inner page (desktop + mobile) — 4 Figma designs → single PDF

---

## 1. User Personas (5)

| # | Persona | Context | Primary Goals | Pain Points on Current Site |
|---|---------|---------|---------------|----------------------------|
| **P1** | **First-time DL applicant (district town)** | Age 18–25, student/job seeker, Bangla-medium education, uses low-cost Android (4GB RAM), 3G/4G data | Apply for learner licence → book test → get smart card DL | Buried under "ড্রাইভিং লাইসেন্স" dropdown; unclear steps; BSP portal link not obvious; no fee calculator |
| **P2** | **Vehicle owner renewing fitness/tax token** | Age 30–55, private car owner, urban (Dhaka/Chattogram), comfortable with web but time-poor | Quick fitness appointment → pay tax token → download receipt | Fitness appointment link hidden under "মোটরযান সংক্রান্ত অন্যান্য কার্যক্রম"; tax token under "নবায়ন"; multiple clicks; no unified dashboard |
| **P3** | **Bus/truck owner (commercial fleet)** | Age 35–60, owns 2–10 vehicles, office staff handles paperwork, needs route permit, fitness, tax, endorsement | Bulk renewals; route permit; endorsement; check fees; compliance calendar | Scattered across 4+ menus; no fleet view; fees listed in PDFs; mobile court schedules separate |
| **P4** | **Driving school operator / instructor** | Age 30–50, runs training school, needs instructor licence renewal, school approval, test schedules | Instructor licence; school approval; trainee test dates; traffic sign reference | Buried under "ইন্সট্রাক্টর, ড্রাইভিং ট্রেনিং স্কুল, ট্রাফিক সাইন"; PDF lists; no search/filter |
| **P5** | **Rural / low-literacy / elderly user** | Age 55+, limited schooling, low-end Android (2GB RAM), slow 3G, prefers voice/Bangla, may need assistive tech | Check DL status; pay tax; find circle office; file complaint | Tiny tap targets; no Bangla font scaling; English-only PDFs; accessibility toolbar exists but buried; no voice guidance |

---

## 2. Top 10 User Tasks (Ranked by Likely Frequency)

| Rank | Task | Primary Persona(s) | Current Entry Point(s) |
|------|------|-------------------|------------------------|
| 1 | **Apply for / renew Driving Licence (learner → smart card)** | P1, P2 | Homepage → "ড্রাইভিং লাইসেন্স" dropdown → multiple sub-pages → BSP portal (external) |
| 2 | **Fee calculation (DL, fitness, tax, transfer, endorsement)** | P1, P2, P3 | "সকল সেবা সংক্রান্ত ফি-এর তালিকা" (PDF) under "মোটরযান সংক্রান্ত অন্যান্য কার্যক্রম" |
| 3 | **Tax token renewal (online payment + receipt)** | P2, P3 | "ট্যাক্স টোকেন নবায়ন" under "মোটরযানের কাগজপত্র নবায়ন" |
| 4 | **Fitness appointment booking** | P2, P3 | "ফিটনেসের জন্য অ্যাপয়েন্টমেন্ট প্রক্রিয়া" under "মোটরযান সংক্রান্ত অন্যান্য কার্যক্রম" + homepage CTA |
| 5 | **Ownership transfer (purchase / inheritance / gift)** | P3 | "মোটরযানের মালিকানা বদলী" dropdown (4 sub-items) |
| 6 | **DL test result / competency board result** | P1 | "ড্রাইভিং কম্পিটেন্সি টেস্ট বোর্ডের ফলাফল" under "ড্রাইভিং লাইসেন্স" |
| 7 | **Circle office contact / location / jurisdiction** | P1, P2, P5 | Footer "যোগাযোগ" → static page; no searchable directory |
| 8 | **Notices / circulars / announcements (official)** | P3, P4 | "বিজ্ঞপ্তি ও প্রজ্ঞাপন" under "বিজ্ঞপ্তি ও প্রজ্ঞাপন, প্রশিক্ষণ এবং টেন্ডার" |
| 9 | **Complaint / GRS (Grievance Redress System)** | P5 | "অভিযোগ দাখিল (অনলাইন আবেদন)" under "তথ্যের অধিকার" (RTI) — wrong place |
| 10 | **Bus fare lookup (metro / inter-district / CNG / taxi)** | P3, P5 | "ভাড়ার তালিকা" dropdown (4 sub-items) — PDF tables |

---

## 3. Current Site Audit — Task Flow Analysis

| Task | Start Point | Clicks to Complete* | Leaves Site? | Where It Goes |
|------|-------------|---------------------|--------------|---------------|
| **1. DL apply/renew** | Homepage → "ড্রাইভিং লাইসেন্স" → "ড্রাইভিং লাইসেন্সের আবেদন প্রক্রিয়া" | 4–6 | **Yes** | Redirects to **BSP portal (bsp.brta.gov.bd)** — separate domain, separate login |
| **2. Fee calculation** | Homepage → "মোটরযান সংক্রান্ত অন্যান্য কার্যক্রম" → "সকল সেবা সংক্রান্ত ফি-এর তালিকা" | 3 | No | Opens **PDF** (Oracle Cloud storage) — not mobile-friendly, no search |
| **3. Tax token renewal** | Homepage → "মোটরযানের কাগজপত্র নবায়ন" → "ট্যাক্স টোকেন নবায়ন" | 3 | **Yes** | Redirects to **BSP portal** |
| **4. Fitness appointment** | Homepage CTA "ফিটনেসের জন্য অ্যাপয়েন্টমেন্ট প্রক্রিয়া" OR menu → "মোটরযান সংক্রান্ত অন্যান্য কার্যক্রম" → same | 2–3 | **Yes** | Redirects to **BSP portal** (appointment module) |
| **5. Ownership transfer** | Homepage → "মোটরযানের মালিকানা বদলী" → sub-menu (4 options) | 3–4 | No | Static pages with PDF forms + fee tables |
| **6. DL test result** | Homepage → "ড্রাইভিং লাইসেন্স" → "ড্রাইভিং কম্পিটেন্সি টেস্ট বোর্ডের ফলাফল" | 3 | No | Page with search by form/date — works but hidden |
| **7. Circle office contact** | Footer → "যোগাযোগ" | 2 | No | Static page — no map, no search, no phone/email per circle |
| **8. Notices/circulars** | Homepage → "বিজ্ঞপ্তি ও প্রজ্ঞাপন, প্রশিক্ষণ এবং টেন্ডার" → "বিজ্ঞপ্তি ও প্রজ্ঞাপন" | 3 | No | List view — pagination, no category filter |
| **9. Complaint/GRS** | Homepage → "তথ্যের অধিকার" → "অভিযোগ দাখিল (অনলাইন আবেদন)" | 4 | **Yes** | Redirects to **GRS portal (grs.gov.bd?)** — not BRTA-branded |
| **10. Bus fare lookup** | Homepage → "ভাড়ার তালিকা" → sub-menu (4 options) | 3 | No | PDF tables — outdated, no search by route |

\*Clicks counted from homepage; assumes user knows correct menu. Real users often wander 8–12 clicks.

**Key findings:**
- **3 critical tasks (DL, tax, fitness) leave the site** for BSP portal — no SSO, no unified dashboard
- **Fees & fares locked in PDFs** — not machine-readable, not accessible, not mobile-friendly
- **Navigation is org-chart based** (16 top-level dropdowns), not task-based
- **Duplicate links:** "ফিটনেসের জন্য অ্যাপয়েন্টমেন্ট প্রক্রিয়া" appears in homepage CTA AND menu; "সকল সেবা সংক্রান্ত ফি-এর তালিকা" appears in 2 menus
- **GRS buried under RTI** — wrong mental model for citizens
- **No search** on homepage; sitemap only in footer

---

## 4. Information Architecture — Proposed

### 4.1 New Top-Level Navigation (Max 6 Items)

| New Nav Item | Rationale | Covers (Old Menu Items) |
|--------------|-----------|-------------------------|
| **১. সেবা সমূহ (Services)** | Task-first hub — all citizen transactions | ড্রাইভিং লাইসেন্স, মোটরযান নিবন্ধন, মালিকানা বদলী, এনডørsমেন্ট, তথ্য পরিবর্তন, নবায়ন, আবেদন ফরম |
| **২. ফি ও ভাড়া (Fees & Fares)** | Single source of truth — HTML tables, searchable | সকল সেবা সংক্রান্ত ফি-এর তালিকা, ভাড়ার তালিকা, নবায়ন সংক্রান্ত ফি, মালিকানা বদলী ফি, এনডোর্সমেন্ট ফি, পরিবর্তন/সংশোধন ফি |
| **৩. অ্যাপয়েন্টমেন্ট (Appointments)** | High-frequency actions grouped | ফিটনেস অ্যাপয়েন্টমেন্ট, ড্রাইভিং টেস্ট অ্যাপয়েন্টমেন্ট (future), মোবাইল কোর্ট calendario |
| **৪. তথ্য ও সহায়তা (Info & Help)** | Citizen support — contacts, FAQs, GRS, notices | বিজ্ঞপ্তি ও প্রজ্ঞাপন, সার্কেল অফিস যোগাযোগ, FAQ, অভিযোগ/জিআরএস, ট্রাফিক সাইন, পরিসংখ্যান |
| **৫. প্রতিষ্ঠান ও পেশাদার (Institutions & Professionals)** | B2B / operator workflows | ইন্সট্রাক্টর, ড্রাইভিং ট্রেনিং স্কুল, রাইডশেয়ারিং, ট্রাস্টি বোর্ড, প্রকল্প |
| **৬. বিআরটিএ সম্পর্কে (About BRTA)** | Mandatory gov transparency | চেয়ারম্যান/সচিব, সিটিজেন্স চার্টার, শুদ্ধাচার, GPMS, RTI, वार्षিক প্রতিবেদন, মন্ত্রী/প্রতিমন্ত্রী |

### 4.2 Task-First Grouping (Under "সেবা সমূহ")

```
সেবা সমূহ
├── ড্রাইভিং লাইসেন্স
│   ├── শিক্ষানবিশ লাইসেন্স আবেদন
│   ├── স্মার্ট কার্ড লাইসেন্স আবেদন
│   ├── লাইসেন্স নবায়ন
│   ├── ডুপ্লিকেট লাইসেন্স
│   ├── কম্পিটেন্সি টেস্ট ফলাফল
│   └── পরীক্ষার নমুনা প্রশ্ন
├── মোটরযান নিবন্ধন
│   ├── নতুন নিবন্ধন
│   ├── রিকন্ডিশন নিবন্ধন
│   ├── নিলামে ক্রয় নিবন্ধন
│   └── ডিজিটাল রেজিস্ট্রেশন সনদ
├── ফিটনেস ও ট্যাক্স
│   ├── ফিটনেস অ্যাপয়েন্টমেন্ট
│   ├── ফিটনেস নবায়ন
│   ├── ট্যাক্স টোকেন নবায়ন
│   └── রুট পারমিট নবায়ন
├── মালিকানা বদলী
│   ├── ক্রয় সূত্রে
│   ├── উত্তরাধিকার সূত্রে
│   └── দান সূত্রে
├── এনডোর্সমেন্ট ও পরিবর্তন
│   ├── এনডোর্সমেন্ট
│   ├── নাম্বার প্লেট সংযোজন
│   ├── ইঞ্জিন পরিবর্তন
│   ├── তথ্য সংশোধন
│   └── টায়ার সাইজ পরিবর্তন
└── রেট্রো রিফ্লেক্টিভ নাম্বার প্লেট
```

### 4.3 Mapping Table — Old Menu → New Nav

| Old Menu Item (Current) | New Location | Status |
|-------------------------|--------------|--------|
| ড্রাইভিং লাইসেন্স (entire dropdown) | সেবা সমূহ → ড্রাইভিং লাইসেন্স | **Consolidated** |
| মোটরযান নিবন্ধন সংক্রান্ত | সেবা সমূহ → মোটরযান নিবন্ধন | **Consolidated** |
| মোটরযান সংক্রান্ত অন্যান্য কার্যক্রম | Split: ফি → ফি ও ভাড়া; অ্যাপয়েন্টমেন্ট → অ্যাপয়েন্টমেন্ট; নাম্বার প্লেট → সেবা সমূহ | **Split** |
| মোটরযানের মালিকানা বদলী | সেবা সমূহ → মালিকানা বদলী | **Consolidated** |
| মোটরযান সংক্রান্ত (এনডোর্সমেন্ট) | সেবা সমূহ → এনডোর্সমেন্ট ও পরিবর্তন | **Consolidated** |
| মোটরযানের/রেজিস্ট্রেশনের তথ্য পরিবর্তন | সেবা সমূহ → এনডোর্সমেন্ট ও পরিবর্তন | **Merged** |
| মোটরযানের কাগজপত্র নবায়ন | সেবা সমূহ → ফিটনেস ও ট্যাক্স | **Renamed/Grouped** |
| আবেদন ফরম | সেবা সমূহ → each service inline (no separate menu) | **Removed as top-level** |
| সকল সেবা সংক্রান্ত ফি-এর তালিকা | ফি ও ভাড়া (HTML, searchable) | **Promoted** |
| ভাড়ার তালিকা | ফি ও ভাড়া (HTML, searchable) | **Promoted** |
| ফিটনেসের জন্য অ্যাপয়েন্টমেন্ট প্রক্রিয়া | অ্যাপয়েন্টমেন্ট (primary) + homepage CTA | **Promoted** |
| বিজ্ঞপ্তি ও প্রজ্ঞাপন, প্রশিক্ষণ এবং টেন্ডার |.Split: বিজ্ঞপ্তি → তথ্য ও সহায়তা; টেন্ডার → প্রতিষ্ঠান ও পেশাদার | **Split** |
| ইন্সট্রাক্টর, ড্রাইভিং ট্রেনিং স্কুল, ট্রাফিক সাইন | প্রতিষ্ঠান ও পেশাদার + ট্রাফিক সাইন → তথ্য ও সহায়তা | **Split** |
| ভ্রাম্যমান আদালত | প্রতিষ্ঠান ও পেশাদার (mobile court schedules) | **Moved** |
| রাইডশেয়ারিং | প্রতিষ্ঠান ও পেশাদার | **Moved** |
| ট্রাস্টি বোর্ড সংক্রান্ত | প্রতিষ্ঠান ও পেশাদার | **Moved** |
| প্রকল্প সংক্রান্ত | প্রতিষ্ঠান ও পেশাদার | **Moved** |
| সাইটম্যাপ, ভিডিও/ফটো গ্যালারি, যোগাযোগ | Footer only (not top nav) | **Demoted** |
| সিটিজেন্স চার্টার, শুদ্ধাচার, GPMS, RTI, অনিক/আপিল | বিআরটিএ সম্পর্কে | **Consolidated** |

### 4.4 Duplicate Links Flagged

| Duplicate Link | Appears In | Resolution |
|----------------|------------|------------|
| ফিটনেসের জন্য অ্যাপয়েন্টমেন্ট প্রক্রিয়া | Homepage CTA + "মোটরযান সংক্রান্ত অন্যান্য কার্যক্রম" dropdown | Keep homepage CTA; remove from dropdown |
| সকল সেবা সংক্রান্ত ফি-এর তালিকা | "মোটরযান সংক্রান্ত অন্যান্য কার্যক্রম" + "মোটরযানের কাগজপত্র নবায়ন" area | Single entry under **ফি ও ভাড়া** |
| ট্রাফিক সাইন | "ইন্সট্রাক্টর..." dropdown + could be in FAQ | Single entry under **তথ্য ও সহায়তা** |
| অভিযোগ দাখিল | Under RTI (তথ্যের অধিকার) + could be under GRS | Single entry under **তথ্য ও সহায়তা → অভিযোগ/জিআরএস** |
| সাইটম্যাপ | Footer + could be header | Footer only |

---

## 5. Success Metrics

| Metric | Target | Measurement Method |
|--------|--------|-------------------|
| **Time-to-task (median)** | ≤ 60 seconds for top 5 tasks (DL apply, tax token, fitness appointment, fee lookup, circle office contact) | Unmoderated remote usability test (n≥30) on 3G simulation |
| **Clicks to complete (top 5 tasks)** | ≤ 4 clicks from homepage | Click-path analysis in prototype + production |
| **Mobile Lighthouse Performance** | ≥ 90 | Lighthouse CI on staging (3G throttle: 1.6 Mbps down / 768 Kbps up, 300ms RTT) |
| **Mobile Lighthouse Accessibility** | 100 (WCAG 2.1 AA) | axe-core + manual audit (colour contrast, tap targets ≥48dp, focus order, landmarks, alt text) |
| **Mobile Lighthouse Best Practices** | ≥ 90 | No console errors, HTTPS, CSP, no deprecated APIs |
| **Mobile Lighthouse SEO** | ≥ 90 | Meta tags, structured data (Service, FAQPage, Organization), Bangla hreflang |
| **Task success rate (top 10)** | ≥ 90% | Usability test — participants complete without help |
| **Error rate (form submission)** | ≤ 2% | Analytics: validation errors / successful submissions |
| **Bounce rate (mobile, service pages)** | ≤ 40% | GA4 / Matomo |
| **Bangla font load (CLS contribution)** | < 0.1 | `font-display: swap` + preload + subset (Noto Sans Bengali) |

---

## 6. Constraints & Non-Functional Requirements

| Constraint | Detail |
|------------|--------|
| **Bilingual** | Bangla default (`lang="bn"`), English toggle (persists in localStorage). All UI strings, error messages, PDF alt-text in both. No mixed-script buttons. |
| **Bangla Typography** | Primary: **Noto Sans Bengali** (variable font, subsetted). Fallback: system stack. Line-height ≥ 1.6 for Bangla. `font-size: clamp(1rem, 2.5vw, 1.125rem)` base. No `!important` on font-family. |
| **GIGW / National Portal Look** | Must use: official header (flag + coat of arms + "গণপ্রজাতন্ত্রী বাংলাদেশ সরকার"), ministry bar (সড়ক পরিবহন ও সেতু মন্ত্রণালয়), footer credits (a2i, ICT Division, National Portal). Colour palette: **Deep Green #006B3F** (primary), **Gold #C8A951** (accent), **Neutral grays**. No brand colours outside this. |
| **3G / Low-End Device** | Total page weight ≤ 500 KB (gzipped). JS ≤ 100 KB gzipped. Critical CSS inlined. Images: WebP/AVIF, `srcset`, `loading="lazy"`. No external fonts beyond Noto subset. Service Worker for offline shell (service pages read-only). |
| **Accessibility (WCAG 2.1 AA)** | Semantic HTML5 landmarks. Skip link. Focus visible (`outline: 3px solid #C8A951`). Colour contrast ≥ 4.5:1 (text), 3:1 (UI). All forms: `<label>` + `aria-describedby` for errors. Tables: `<th scope="col">`. PDFs replaced by HTML; where PDF remains, provide accessible summary. |
| **National Portal Framework** | Header/footer components **must not be modified** — consume via `<iframe>` or shared component library (if provided by a2i). Our redesign = inner content area only. |
| **BSP Portal Integration** | SSO not in scope for design challenge. Design **seamless handoff**: BRTA "সেবা সমূহ" buttons → "আরও জানুন" → BSP portal with `rel="noopener"` + context message ("আপনি বিআরটিএ সার্ভিস পোর্টালে যাচ্ছেন"). |
| **Content Migration** | All existing PDFs (fees, fares, forms, notices) → HTML tables / accordion / searchable list. Original PDFs archived under `/archive/` with `robots=noindex`. |
| **CMS / Backend** | Not in scope — design static Figma prototypes. Annotate component states (empty, loading, error, success) for dev handoff. |
| **Browser Support** | Chrome 90+, Firefox 88+, Safari 14+, Edge 90+, Samsung Internet 13+, UC Browser (common in BD) — graceful degradation for CSS Grid/Grid. |

---

## 7. Inner Page Selection (Challenge Requirement)

**Chosen inner page:** **"ফি ও ভাড়া" (Fees & Fares)** — highest impact, covers Task #2 & #10, demonstrates HTML-table-over-PDF, search/filter, bilingual, accessibility, 3G performance.

**Why not DL apply?** Leaves site for BSP — cannot redesign external portal.  
**Why not Fitness appointment?** Same — BSP portal.  
**Why not Circle office contact?** Too simple — doesn't show complex IA.

**Fees & Fares page demonstrates:**
- Task-first IA (promoted from buried PDF)
- Searchable, filterable, sortable data tables (service type, vehicle class, fee)
- Bangla/English column headers
- Responsive card layout on mobile
- Print-to-PDF button (citizens need hard copy)
- Breadcrumb: Home > ফি ও ভাড়া
- Related links: "ড্রাইভিং লাইসেন্স ফি", "ফিটনেস ফি", "বাস ভাড়া"

---

## 8. Design Deliverables (Per Challenge Guidelines)

| Deliverable | Format | Spec |
|-------------|--------|------|
| Homepage Desktop | Figma frame | 1440px width, 12-col grid, 24px gutter |
| Homepage Mobile | Figma frame | 390px width (iPhone 14), 4-col grid, 16px gutter |
| Fees & Fares Desktop | Figma frame | 1440px, same grid |
| Fees & Fares Mobile | Figma frame | 390px, same grid |
| **All 4 frames** | Single PDF (4 pages) | A4, 300 DPI, text selectable, Figma share link (view access) |

**Figma file structure:**
```
/BRTA-Redesign
  ├── 01-Homepage-Desktop
  ├── 02-Homepage-Mobile
  ├── 03-FeesFares-Desktop
  ├── 04-FeesFares-Mobile
  ├── Components (buttons, cards, tables, nav, footer, header-shell)
  └── Styles (color, typography, spacing, elevation)
```

---

## 9. Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| BSP portal SSO not available → broken UX | High | High | Design clear "external link" pattern; pre-fill vehicle/DL number via URL params (propose to a2i) |
| National Portal header/footer not provided as component | Medium | High | Design inner content with 120px top / 100px bottom safe zones; document assumption |
| PDF-to-HTML conversion incomplete by deadline | Medium | Medium | Prioritise top 20 fees + top 10 fares; archive rest |
| Bangla font rendering on UC Browser / old Android | Medium | Medium | Test on BrowserStack; include `woff2` + `woff` fallback; system font stack fallback |
| Jury prefers "modern" over "gov-compliant" | Low | High | Annotate every deviation from GIGW with rationale; show accessibility audit score |

---

## 10. Timeline (13 Days Remaining)

| Date | Milestone |
|------|-----------|
| **Day 1–2 (Dec 18–19)** | Finalise IA, component inventory, Figma file setup, design system (colours, type, spacing) |
| **Day 3–5 (Dec 20–22)** | Homepage desktop + mobile (hero, top tasks, notices, footer) |
| **Day 6–9 (Dec 23–26)** | Fees & Fares page desktop + mobile (table component, search/filter, bilingual, print) |
| **Day 10 (Dec 27)** | Accessibility audit (axe + manual), Lighthouse CI run, 3G throttle test |
| **Day 11 (Dec 28)** | Figma cleanup, annotations, component states, export PDF |
| **Day 12 (Dec 29)** | Internal review, fix issues, final PDF + Figma share link |
| **Day 13 (Dec 30)** | **Submit before deadline** (Dec 31) |

---

## 11. Appendix: Current Site Menu Inventory (Full)

*Extracted from https://brta.gov.bd/ — 16 top-level dropdowns, 60+ sub-items*

```
1. উদ্ভাবনী কার্যক্রম (4)
2. জাতীয় শুদ্ধাচার কৌশল (4)
3. সেবা প্রদান প্রতিশ্রুতি (4)
4. সরকারি কর্মসম্পাদন পরিবীক্ষণ পদ্ধতি (4)
5. তথ্যের অধিকার (4) → includes "অভিযোগ দাখিল"
6. অনিক ও আপিল (4)
7. বিজ্ঞপ্তি ও প্রজ্ঞাপন, প্রশিক্ষণ এবং টেন্ডার (4)
8. ইন্সট্রাক্টর, ড্রাইভিং ট্রেনিং স্কুল, ট্রাফিক সাইন (4)
9. ড্রাইভিং লাইসেন্স (4)
10. মোটরযান নিবন্ধন সংক্রান্ত (4)
11. মোটরযান সংক্রান্ত অন্যান্য কার্যক্রম (4) → includes fees, fitness appointment, number plate
12. মোটরযানের মালিকানা বদলী (4)
13. মোটরযান সংক্রান্ত (এনডোর্সমেন্ট) (4)
14. মোটরযানের/রেজিস্ট্রেশনের তথ্য পরিবর্তন (4)
15. মোটরযানের কাগজপত্র নবায়ন (4)
16. আবেদন ফরম (3)
17. পরিসংখ্যান ও প্রকাশনা (4)
18. ভাড়ার তালিকা (4)
19. ভ্রাম্যমান আদালত (4)
20. রাইডশেয়ারিং (4)
21. ট্রাস্টি বোর্ড সংক্রান্ত (2)
22. প্রকল্প সংক্রান্ত (3)
23. অন্যান্য (1)
```

**Total unique destinations (est.): ~45** — many duplicate PDFs, many static pages with <200 words.

---

**End of PRD**  
*Prepared for a2i UI Design Challenge — BRTA Website Redesign*  
*Next step: Figma design system setup → Homepage frames*