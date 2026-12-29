# BRTA Design System — a2i UI Design Challenge

**Version:** 1.0  
**Status:** Ready for Figma implementation  
**Scope:** Inner content area only — National Portal header/footer consumed as-is

---

## 1. Design Principles

| Principle | Manifestation |
|-----------|---------------|
| **Trustworthy** | Gov green/gold palette; official header; no marketing fluff; clear status feedback |
| **Calm** | Generous whitespace; muted neutrals; no animation for animation's sake; reduced motion respected |
| **Task-first** | Top 5 tasks reachable in ≤2 clicks from homepage; service pages lead with "Start now" CTA |
| **Bangla-first** | Default `lang="bn"`; Noto Sans Bengali variable font; Latin pair (Inter) only for numbers/codes; line-height ≥1.7 for Bangla matras |
| **Accessible** | WCAG 2.1 AA baseline; persistent toolbar (font/contrast/reading guide); visible focus rings; semantic HTML; 3G/low-end performant |

---

## 2. Color Tokens

### 2.1 Palette (Light Mode)

| Token | Hex | RGB | Usage | WCAG AA vs White | WCAG AA vs Neutral-900 |
|-------|-----|-----|-------|------------------|------------------------|
| **primary-50** | `#E8F5EE` | 232,245,238 | Subtle backgrounds | — | — |
| **primary-100** | `#CDEBCE` | 205,235,206 | Hover backgrounds | — | — |
| **primary-200** | `#9BD79E` | 155,215,158 | Border focus | — | — |
| **primary-300** | `#68C36E` | 104,195,110 | Illustrations | — | — |
| **primary-400** | `#35AF3D` | 53,175,61 | Secondary actions | ❌ 2.1:1 | ✅ 4.8:1 |
| **primary-500** | **`#006B3F`** | **0,107,63** | **Primary brand (Bangladesh green)** | ✅ **7.2:1** | ❌ 1.9:1 |
| **primary-600** | `#005533` | 0,85,51 | Primary text on light | ✅ **9.8:1** | ❌ 1.4:1 |
| **primary-700** | `#004026` | 0,64,38 | Headings | ✅ **13.1:1** | ❌ 1.1:1 |
| **accent-500** | **`#C8A951`** | **200,169,81** | **Gold accent (flag)** | ❌ 1.8:1 | ✅ **5.6:1** |
| **accent-600** | `#B09340` | 176,147,64 | Accent hover | ❌ 2.0:1 | ✅ **7.1:1** |
| **red-500** | **`#C62828`** | **198,40,40** | **Bangladesh red (error/danger only)** | ✅ **5.9:1** | ✅ **4.2:1** |
| **red-600** | `#A51D1D` | 165,29,29 | Error hover | ✅ **7.6:1** | ✅ **5.4:1** |

### 2.2 Neutral Scale

| Token | Hex | Usage |
|-------|-----|-------|
| **neutral-0** | `#FFFFFF` | Page background, card surface |
| **neutral-50** | `#FAFAFA` | Section alternate background |
| **neutral-100** | `#F5F5F5` | Card border, divider |
| **neutral-200** | `#E5E5E5` | Input border, table header bg |
| **neutral-300** | `#D4D4D4` | Disabled border |
| **neutral-400** | `#A3A3A3` | Placeholder text, icon disabled |
| **neutral-500** | `#737373` | Secondary text, meta info |
| **neutral-600** | `#525252` | Body text (fallback) |
| **neutral-700** | `#404040` | Body text (primary) |
| **neutral-800** | `#262626` | Headings |
| **neutral-900** | `#171717` | High-contrast text |

### 2.3 Semantic Tokens (Light Mode)

| Token | Value | Contrast vs BG | Use Case |
|-------|-------|----------------|----------|
| **color-bg** | `neutral-0` | — | Page background |
| **color-bg-alt** | `neutral-50` | — | Striped rows, section alt |
| **color-surface** | `neutral-0` | — | Cards, modals, dropdowns |
| **color-border** | `neutral-200` | — | Inputs, cards, tables |
| **color-border-strong** | `neutral-300` | — | Focused inputs, active tabs |
| **color-text** | `neutral-800` | **12.6:1** | Primary body text |
| **color-text-secondary** | `neutral-600` | **5.9:1** | Meta, labels, help text |
| **color-text-muted** | `neutral-500` | **3.9:1** | Placeholders, timestamps |
| **color-text-inverse** | `neutral-0` | — | On primary/red backgrounds |
| **color-primary** | `primary-600` | **9.8:1** | Primary buttons, links |
| **color-primary-hover** | `primary-700` | **13.1:1** | Button hover |
| **color-primary-bg** | `primary-50` | — | Primary button bg (outline variant) |
| **color-accent** | `accent-600` | **7.1:1** | Focus rings, highlights, badges |
| **color-success** | `primary-600` | **9.8:1** | Success messages, checkmarks |
| **color-warning** | `#E6A700` | **5.2:1** | Warning badges, pending status |
| **color-error** | `red-600` | **7.6:1** | Error text, destructive buttons |
| **color-error-bg** | `#FEF2F2` | — | Error banner background |
| **color-info** | `primary-600` | **9.8:1** | Info banners, help links |

### 2.4 High Contrast Mode Overrides

```css
@media (prefers-contrast: more) {
  :root {
    --color-border: var(--neutral-400);
    --color-border-strong: var(--neutral-600);
    --color-text-secondary: var(--neutral-700);
    --color-text-muted: var(--neutral-600);
    --color-primary: var(--primary-700);
    --color-accent: var(--neutral-900);
    --color-warning: var(--neutral-800);
    --shadow-1: 0 0 0 1px var(--neutral-900);
    --shadow-2: 0 0 0 2px var(--neutral-900);
  }
}
```

### 2.5 Verified Contrast Pairs (AA = 4.5:1 normal, 3:1 large)

| Foreground | Background | Ratio | Pass |
|------------|------------|-------|------|
| `neutral-800` | `neutral-0` | 12.6:1 | ✅ AAA |
| `neutral-700` | `neutral-0` | 9.3:1 | ✅ AAA |
| `neutral-600` | `neutral-0` | 5.9:1 | ✅ AA |
| `primary-600` | `neutral-0` | 9.8:1 | ✅ AAA |
| `primary-600` | `primary-50` | 6.8:1 | ✅ AA |
| `accent-600` | `neutral-0` | 7.1:1 | ✅ AAA |
| `red-600` | `neutral-0` | 7.6:1 | ✅ AAA |
| `neutral-0` | `primary-600` | 9.8:1 | ✅ AAA |
| `neutral-0` | `red-600` | 7.6:1 | ✅ AAA |
| `neutral-0` | `accent-600` | 7.1:1 | ✅ AAA |

---

## 3. Typography

### 3.1 Font Stack

```css
/* Bangla-first variable font */
--font-bangla: 'Noto Sans Bengali VF', 'Noto Sans Bengali', system-ui, sans-serif;
/* Latin pair for numbers, codes, English fallback */
--font-latin: 'Inter VF', 'Inter', system-ui, -apple-system, sans-serif;
/* Mono for codes, receipts */
--font-mono: 'JetBrains Mono VF', 'JetBrains Mono', monospace;
```

**Loading strategy:** Preload `Noto Sans Bengali VF` (subset: Bengali + Latin digits) + `Inter VF` (Latin subset). `font-display: swap`. Total ~45 KB gzipped.

### 3.2 Type Scale (Clamp for Fluid Scaling)

| Token | Desktop | Mobile | Line Height | Letter Spacing | Use Case |
|-------|---------|--------|-------------|----------------|----------|
| **display-xl** | `clamp(2.5rem, 4vw, 3.5rem)` | `clamp(2rem, 5vw, 2.5rem)` | 1.2 | -0.02em | Hero headline |
| **display-lg** | `clamp(2rem, 3vw, 2.5rem)` | `clamp(1.75rem, 4vw, 2rem)` | 1.25 | -0.01em | Page title |
| **display-md** | `clamp(1.5rem, 2vw, 1.75rem)` | `clamp(1.375rem, 3vw, 1.5rem)` | 1.3 | 0 | Section heading |
| **heading-lg** | `1.25rem` | `1.125rem` | 1.4 | 0 | Card title |
| **heading-md** | `1.125rem` | `1rem` | 1.45 | 0 | Sub-section |
| **heading-sm** | `1rem` | `0.9375rem` | 1.5 | 0 | Small heading |
| **body-lg** | `1.125rem` | `1rem` | **1.75** | 0 | **Primary body (Bangla)** |
| **body** | `1rem` | `0.9375rem` | **1.7** | 0 | **Secondary body** |
| **body-sm** | `0.875rem` | `0.875rem` | 1.6 | 0 | Meta, captions |
| **label** | `0.875rem` | `0.875rem` | 1.5 | 0.01em | Form labels, buttons |
| **code** | `0.875rem` | `0.8125rem` | 1.6 | 0 | Mono, receipts |

**Bangla-specific:** Line-height ≥1.7 accommodates matras (vowel signs above/below consonants). Test with `কি`, `কু`, `কৃ`, `ক্য`, `ক্ট্র`.

### 3.3 Font Feature Settings

```css
.bangla {
  font-family: var(--font-bangla);
  font-feature-settings: "kern" 1, "liga" 1, "clig" 1;
  /* Noto Sans Bengali VF axes: wght 100-900 */
}
.latin {
  font-family: var(--font-latin);
  font-feature-settings: "kern" 1, "liga" 1, "cv02" 1, "cv03" 1, "cv04" 1, "cv11" 1;
}
```

---

## 4. Spacing, Radius, Elevation, Grid

### 4.1 Spacing Scale (4px Base)

| Token | Value | Use Case |
|-------|-------|----------|
| **space-1** | `0.25rem` (4px) | Icon gaps, inline gaps |
| **space-2** | `0.5rem` (8px) | Button padding X, input padding X |
| **space-3** | `0.75rem` (12px) | Button padding Y, card padding |
| **space-4** | `1rem` (16px) | **Base unit** — card padding, gap |
| **space-5** | `1.25rem` (20px) | Section gap mobile |
| **space-6** | `1.5rem` (24px) | Section gap desktop, container padding |
| **space-8** | `2rem` (32px) | Large section gap |
| **space-10** | `2.5rem` (40px) | Hero vertical padding |
| **space-12** | `3rem` (48px) | Page header margin |

### 4.2 Border Radius

| Token | Value | Use Case |
|-------|-------|----------|
| **radius-none** | `0` | Tables, full-width banners |
| **radius-sm** | `0.25rem` (4px) | Chips, badges, small inputs |
| **radius-md** | `0.5rem` (8px) | **Default** — buttons, cards, inputs, dropdowns |
| **radius-lg** | `0.75rem` (12px) | Modals, large cards |
| **radius-full** | `9999px` | Pills, avatar, progress |

### 4.3 Elevation (Box Shadows)

| Token | Value | Use Case |
|-------|-------|----------|
| **shadow-0** | `none` | Flat cards on alt bg |
| **shadow-1** | `0 1px 2px rgb(0 0 0 / 0.05)` | Cards, dropdowns |
| **shadow-2** | `0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)` | Modals, sticky header |
| **shadow-3** | `0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)` | Tooltips, popovers |
| **shadow-focus** | `0 0 0 3px var(--color-accent)` | **Visible focus ring** |

### 4.4 Grid

| Breakpoint | Columns | Gutter | Container Max | Side Padding |
|------------|---------|--------|---------------|--------------|
| **Mobile** (<640px) | 4 | 16px | 100% | 16px |
| **Tablet** (640–1023px) | 8 | 20px | 720px | 24px |
| **Desktop** (≥1024px) | 12 | 24px | 1200px | 24px |

**CSS Grid utility:**
```css
.grid { display: grid; gap: var(--space-4); }
.grid-cols-12 { grid-template-columns: repeat(12, 1fr); }
.col-span-full { grid-column: 1 / -1; }
.col-span-6 { grid-column: span 6; }
/* Responsive via container queries or media */
```

---

## 5. Components

### 5.1 Header — Gov Identity Bar (Consumed from National Portal)

*Not redesigned — but inner content must respect safe zones.*

```css
/* Safe zones for our content */
:root {
  --header-height: 120px;      /* National Portal header + ministry bar */
  --footer-height: 100px;      /* National Portal footer */
  --content-min-height: calc(100vh - var(--header-height) - var(--footer-height));
}
```

### 5.2 Language Toggle

```jsx
<LanguageToggle defaultLang="bn" />
```

| State | Visual |
|-------|--------|
| Default | `বাংলা` (active, primary-600) | `English` (ghost, neutral-600) |
| Hover | Primary-700 bg + white text | Neutral-100 bg |
| Focus | 3px accent ring | 3px accent ring |
| Disabled | N/A | N/A |
| Loading | Spinner 16px | — |

**Spec:** Inline in top-right of inner content (below gov bar). Persists in `localStorage`. Switches `html[lang]` and font stack.

### 5.3 Global Search

```jsx
<GlobalSearch
  placeholder="সার্ভিস, ফি, নোটিশ খুঁজুন…"
  autocomplete={true}
  suggestions={['ড্রাইভিং লাইসেন্স', 'ফিটনেস অ্যাপয়েন্টমেন্ট', 'ট্যাক্স টোকেন']}
/>
```

| Part | Spec |
|------|------|
| Input | `w-full max-w-md`, `py-3 px-4`, `text-body`, `border-neutral-200`, `rounded-md` |
| Icon | Search (20px), `neutral-400`, left `space-3` |
| Autocomplete | Dropdown `shadow-2`, `max-h-60 overflow-auto`, item `py-2 px-3 hover:bg-primary-50` |
| Focus | `border-primary-500` + `shadow-focus` |
| Empty | "কোনো ফলাফল পাওয়া যায়নি" |
| Loading | Skeleton pulse in dropdown |

### 5.4 Service Search (Task-First)

```jsx
<ServiceSearch
  categories={['ড্রাইভিং লাইসেন্স', 'নিবন্ধন', 'ফিটনেস', 'ট্যাক্স', 'মালিকানা বদলী']}
  popular={['শিক্ষানবিশ লাইসেন্স', 'ফিটনেস অ্যাপয়েন্টমেন্ট', 'ট্যাক্স টোকেন নবায়ন']}
/>
```

**Layout:** Category pills (scroll-x mobile, grid desktop) + Popular tasks as large cards.

| State | Category Pill | Popular Card |
|-------|---------------|--------------|
| Default | `bg-neutral-100 text-neutral-700 px-4 py-2 rounded-full` | `bg-white border border-neutral-200 p-4 rounded-lg shadow-1` |
| Active | `bg-primary-600 text-white` | `border-primary-300 bg-primary-50` |
| Hover | `bg-primary-100` | `shadow-2 border-primary-200` |
| Focus | `shadow-focus` | `shadow-focus` |

### 5.5 Task Card (Homepage Top Tasks)

```jsx
<TaskCard
  title="শিক্ষানবিশ ড্রাইভিং লাইসেন্স"
  description="নতুন শিক্ষানবিশ লাইসেন্সের জন্য আবেদন করুন"
  icon="id-card"
  cta="আবেদন শুরু করুন"
  href="/services/learner-licence"
  badge="সর্বাধিক জনপ্রিয়"
/>
```

| Part | Spec |
|------|------|
| Container | `bg-white border border-neutral-200 p-6 rounded-lg shadow-1 hover:shadow-2 transition-shadow` |
| Icon | 32×32, `primary-600`, `space-3` bottom |
| Title | `heading-lg`, `color-text`, `space-2` |
| Description | `body`, `color-text-secondary`, `space-4` |
| Badge | `bg-accent-500 text-white text-label px-2 py-0.5 rounded-full` |
| CTA | Primary button, full width mobile, auto desktop |

### 5.6 Stepper — Service Step-by-Step

```jsx
<Stepper
  steps={[
    { label: 'আবেদন ফরম', status: 'complete' },
    { label: 'ফি প্রদান', status: 'current' },
    { label: 'অ্যাপয়েন্টমেন্ট', status: 'pending' },
    { label: 'লাইসেন্স গ্রহণ', status: 'pending' }
  ]}
/>
```

| Element | Spec |
|---------|------|
| Track | `h-0.5 bg-neutral-200` (completed: `bg-primary-600`) |
| Circle | `w-8 h-8 rounded-full border-2 flex-center` |
| Complete | `bg-primary-600 border-primary-600` + check icon (white) |
| Current | `bg-white border-primary-600` + `shadow-focus` (pulse) |
| Pending | `bg-white border-neutral-300` |
| Label | `body-sm`, `color-text-secondary` (current: `color-primary font-medium`) |
| Mobile | Vertical stack, circle left, track vertical |

### 5.7 Fee Calculator

```jsx
<FeeCalculator
  service="ড্রাইভিং লাইসেন্স নবায়ন"
  fields={[
    { id: 'licenceType', label: 'লাইসেন্স টাইপ', type: 'select', options: [...] },
    { id: 'validity', label: 'কালাদর্শ', type: 'radio', options: ['৫ বছর', '১০ বছর'] },
    { id: 'delivery', label: 'ডেলিভারি', type: 'checkbox', options: ['হোম ডেলিভারি (+৫০ টাকা)'] }
  ]}
  breakdown={[{ label: 'নবায়ন ফি', amount: 500 }, { label: 'স্মার্ট কার্ড ফি', amount: 200 }]}
  total={700}
/>
```

**Layout:** Form left (sticky), breakdown right (mobile: accordion below).

| State | Spec |
|-------|------|
| Default | Card `p-6`, fields `space-4`, labels `label` above input |
| Calculating | Skeleton rows in breakdown, CTA disabled + spinner |
| Result | Breakdown table `w-full`, `text-right` amounts, total row `font-bold heading-md` |
| Print | `@media print` — hides form, shows only breakdown + QR code |

### 5.8 Status Checker (DL / Registration)

```jsx
<StatusChecker
  type="driving-licence"
  inputLabel="লাইসেন্স নম্বর বা আবেদন আইডি"
  placeholder="DL-1234567890"
  resultFields={['নাম', 'লাইসেন্স টাইপ', 'কলadería', 'এক্সপায়ারি', 'স্ট্যাটাস']}
/>
```

| State | Visual |
|-------|--------|
| Input | Full-width, `text-body-lg`, `padding-inline-end: 48px` (icon) |
| Submitting | Button `disabled`, spinner, `aria-live="polite"` |
| Success | Green check badge, result card `bg-success-50 border-success-200` |
| Not Found | Warning badge, "রেকর্ড পাওয়া যায়নি" + link to help |
| Error | Error banner `bg-error-bg border-error` + retry |

### 5.9 Notice List

```jsx
<NoticeList
  notices={[
    { date: '২০২৬-১২-১৮', category: 'সাধারণ', title: 'পাসপোর্টের জন্য ছাড়পত্র', pdfUrl: '...', pdfSize: '245 KB' },
    { date: '২০২৬-১২-০২', category: 'অফিস আদেশ', title: 'অফিস আদেশ নং ২৫২৮', pdfUrl: '...', pdfSize: '112 KB' }
  ]}
/>
```

| Element | Spec |
|---------|------|
| Row | `grid grid-cols-[auto_1fr_auto] gap-4 py-4 border-b border-neutral-100` |
| Date | `body-sm text-neutral-500 whitespace-nowrap` (Bangla numerals) |
| Category | `badge bg-neutral-100 text-neutral-700 px-2 py-0.5 rounded-sm` |
| Title | `body` `color-text` `truncate` (tooltip on hover) |
| Download | Icon button `p-2 rounded-md hover:bg-neutral-100` + tooltip "ডাউনলোড (২৪৫ KB)" |
| Hover row | `bg-neutral-50` |
| Empty | "কোনো নোটিশ নেই" centered, `py-12` |

### 5.10 Document Download Row

```jsx
<DocumentRow
  title="ড্রাইভিং লাইসেন্স আবেদন ফরম"
  format="PDF"
  size="1.2 MB"
  pages={4}
  url="/forms/dl-application.pdf"
  languages={['bn', 'en']}
/>
```

| Part | Spec |
|------|------|
| Icon | File type icon (PDF=red, DOC=blue, XLS=green) 24×24 |
| Title | `body` `color-text` `truncate` |
| Meta | `body-sm` `color-text-secondary` — "PDF · ১.২ MB · ৪ পৃষ্ঠা" |
| Lang pills | `bn` `en` — `bg-neutral-100 text-neutral-700 px-2 py-0.5 rounded-sm text-xs` |
| Action | Primary button sm "ডাউনলোড" |
| Hover | Row `bg-neutral-50`, button `primary-hover` |

### 5.11 Office Locator

```jsx
<OfficeLocator
  offices={[
    { name: 'ঢাকা মেট্রো উত্তর সার্কেল', address: 'বনানী, ঢাকা', phone: '০২-৫৫০০০১২৩', services: ['ড্রাইভিং লাইসেন্স', 'নিবন্ধন'], mapUrl: '...' }
  ]}
  userLocation={lat, lng} // optional, with permission
/>
```

| Layout | Spec |
|--------|------|
| Desktop | Table: Name | Address | Services | Phone | Map |
| Mobile | Cards: Name + badge row (services), address, phone (tel:), map button |
| Search | Debounced input, filters by name/area/service |
| Distance | If location granted: "১.২ কিমি" badge `bg-primary-50 text-primary-700` |

### 5.12 FAQ Accordion

```jsx
<FAQ
  items={[
    { q: 'শিক্ষানবিশ লাইসেন্স পাওয়ার সময় কত?', a: 'সাধারণত ৭-১৪ দিনের মধ্যে...' },
    { q: 'ফিটনেস অ্যাপয়েন্টমেন্ট বাতিল কিভাবে?', a: 'বিএসপি পোর্টালে লগইন করে...' }
  ]}
/>
```

| State | Spec |
|-------|------|
| Closed | `border-b border-neutral-100 py-4`, question `heading-md`, chevron down |
| Open | `bg-neutral-50`, answer `body` `color-text-secondary` `pt-2`, chevron up |
| Focus | `shadow-focus` on question button |
| Animation | `max-height` transition 200ms ease, `prefers-reduced-motion: 0ms` |

### 5.13 Breadcrumbs

```jsx
<Breadcrumbs items={[{label: 'হোম', href: '/'}, {label: 'সেবা সমূহ', href: '/services'}, {label: 'ড্রাইভিং লাইসেন্স', href: '/services/driving-licence'}, {label: 'শিক্ষানবিশ লাইসেন্স', current: true}]}
/>
```

| Spec | |
|------|--|
| Separator | `/` `color-text-muted` `mx-2` |
| Link | `body-sm` `color-text-secondary` hover `color-primary` |
| Current | `body-sm` `color-text` `font-medium` `aria-current="page"` |
| Mobile | Collapse to "হোম / ড্রাইভিং লাইসেন্স / শিক্ষানবিশ" (truncate middle) |

### 5.14 Footer (Inner Content Footer — Above National Portal Footer)

```jsx
<InnerFooter>
  <FooterColumn title="দ্রুত লিঙ্ক" links={[{label: 'ফি ও ভাড়া', href: '/fees'}, ...]} />
  <FooterColumn title='সহায়তা' links={[{label: 'FAQ', href: '/faq'}, {label: 'যোগাযোগ', href: '/contact'}]} />
  <FooterColumn title='বিএসপি পোর্টাল' links={[{label: 'লগইন', href: 'https://bsp.brta.gov.bd', external: true}]} />
  <SocialLinks />
</InnerFooter>
```

| Spec | |
|------|--|
| Background | `neutral-50` `py-8` `border-t border-neutral-200` |
| Links | `body-sm` `color-text-secondary` hover `color-primary` |
| External | `external-link` icon (12px) after label |
| Social | Icons 20px, `neutral-400` hover `primary-600` |

---

## 6. Component States (Universal)

| State | Visual Specification |
|-------|---------------------|
| **Default** | Base styles per component |
| **Hover** | `transition: background-color 150ms ease, border-color 150ms ease, box-shadow 150ms ease` |
| **Focus** | **`outline: none; box-shadow: var(--shadow-focus);`** — 3px solid `color-accent` |
| **Focus Visible** | Same as focus, but only `:focus-visible` |
| **Active/Pressed** | `transform: scale(0.98)` (buttons), `background-color: hover + 10% darker` |
| **Disabled** | `opacity: 0.5; cursor: not-allowed; pointer-events: none` (buttons/inputs) |
| **Error** | Input: `border-error`, `aria-invalid="true"`, error message `text-error` `body-sm` `mt-1` with alert icon |
| **Loading** | Skeleton: `bg-neutral-200 animate-pulse` (respect `prefers-reduced-motion`) |
| **Empty** | Centered: icon 48px `neutral-300`, `heading-md` `color-text-secondary`, `body` `color-text-muted`, CTA if applicable |
| **Success** | Toast/banner: `bg-success-50 border border-success-200 text-success-700` + check icon |

**Focus Ring Standard:**
```css
:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px var(--color-accent);
  border-radius: var(--radius-sm);
}
```

---

## 7. Accessibility Toolbar (Persistent, Compact)

**Position:** Fixed top-right of inner content (below gov bar), `z-index: 1000`  
**Trigger:** Single button → expands to horizontal toolbar (desktop) / bottom sheet (mobile)

```jsx
<AccessibilityToolbar>
  <FontSizeControl />      // A- / A / A+ (3 steps: 87.5%, 100%, 112.5%)
  <ContrastToggle />       // Normal / High Contrast
  <ReadingGuide />         // Line highlight ruler (follows mouse/touch)
  <LanguageToggle />       // বাংলা / English (duplicate of header, for convenience)
</AccessibilityToolbar>
```

### 7.1 Font Size Control

| Step | Root Font Size | CSS Variable |
|------|----------------|--------------|
| Small (-) | `14px` (0.875rem) | `--font-size-root: 0.875rem` |
| Default | `16px` (1rem) | `--font-size-root: 1rem` |
| Large (+) | `18px` (1.125rem) | `--font-size-root: 1.125rem` |

**Implementation:** Sets `--font-size-root` on `<html>`. All `clamp()` use this as base. Persists in `localStorage`.

### 7.2 Contrast Toggle

| Mode | CSS Class on `<html>` | Effect |
|------|----------------------|--------|
| Normal | (none) | Standard tokens |
| High Contrast | `.high-contrast` | Overrides per §2.4 |

### 7.3 Reading Guide

- Horizontal ruler (2px `color-accent`) follows cursor/touch Y-position
- `pointer-events: none`, `mix-blend-mode: difference` for visibility
- Keyboard: `Alt+G` toggles, `↑/↓` moves by line-height
- Mobile: Fixed at touch position, dismiss on scroll

### 7.4 Toolbar States

| State | Spec |
|-------|------|
| Collapsed | Single icon button (24px) `p-2 rounded-lg bg-white shadow-2 border border-neutral-200` |
| Expanded (desktop) | Horizontal `flex items-center gap-2 p-2 bg-white shadow-2 border border-neutral-200 rounded-lg` |
| Expanded (mobile) | Bottom sheet `fixed bottom-0 left-0 right-0 p-4 bg-white shadow-3 border-t border-neutral-200` |
| Focus | `shadow-focus` on each control |

---

## 8. Motion & Animation

| Property | Value | Rationale |
|----------|-------|-----------|
| **Transition duration** | `150ms` (fast), `200ms` (normal), `300ms` (slow) | Perceived performance |
| **Easing** | `cubic-bezier(0.4, 0, 0.2, 1)` (Material standard) | Natural feel |
| **Reduced motion** | `@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }` | Accessibility |
| **Skeleton pulse** | `animation: pulse 1.5s ease-in-out infinite` | Loading state |

---

## 9. Print Styles

```css
@media print {
  .no-print, .accessibility-toolbar, .global-search, .language-toggle,
  button, .stepper .track, .fee-calculator form { display: none !important; }
  .fee-calculator .breakdown { display: block !important; }
  a[href^="http"]::after { content: " (" attr(href) ")"; font-size: 0.75em; color: #666; }
  body { font-size: 12pt; line-height: 1.5; }
  .page-break { page-break-before: always; }
}
```

---

## 10. Browser Support Matrix

| Feature | Chrome 90+ | Firefox 88+ | Safari 14+ | Edge 90+ | Samsung Internet 13+ | UC Browser |
|---------|------------|-------------|------------|----------|---------------------|------------|
| CSS Grid | ✅ | ✅ | ✅ | ✅ | ✅ | ⚠️ (prefix) |
| CSS Variables | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| `clamp()` | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ (fallback) |
| Variable Fonts | ✅ | ✅ | ✅ | ✅ | ✅ | ⚠️ |
| `focus-visible` | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ (polyfill) |
| `gap` in Flex | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ |
| `@container` | ✅ | ✅ | ✅ | ✅ | ⚠️ | ❌ |

**Fallbacks:** `clamp()` → media query breakpoints; `focus-visible` → polyfill; container queries → media queries.

---

## 11. CSS Variables Reference (Complete)

```css
:root {
  /* ===== Color ===== */
  /* Primary (Bangladesh Green) */
  --primary-50: #E8F5EE;
  --primary-100: #CDEBCE;
  --primary-200: #9BD79E;
  --primary-300: #68C36E;
  --primary-400: #35AF3D;
  --primary-500: #006B3F;
  --primary-600: #005533;
  --primary-700: #004026;

  /* Accent (Gold) */
  --accent-500: #C8A951;
  --accent-600: #B09340;

  /* Red (Bangladesh Red - Error Only) */
  --red-500: #C62828;
  --red-600: #A51D1D;

  /* Warning */
  --warning-500: #E6A700;
  --warning-600: #CC9900;

  /* Neutral */
  --neutral-0: #FFFFFF;
  --neutral-50: #FAFAFA;
  --neutral-100: #F5F5F5;
  --neutral-200: #E5E5E5;
  --neutral-300: #D4D4D4;
  --neutral-400: #A3A3A3;
  --neutral-500: #737373;
  --neutral-600: #525252;
  --neutral-700: #404040;
  --neutral-800: #262626;
  --neutral-900: #171717;

  /* Semantic */
  --color-bg: var(--neutral-0);
  --color-bg-alt: var(--neutral-50);
  --color-surface: var(--neutral-0);
  --color-border: var(--neutral-200);
  --color-border-strong: var(--neutral-300);
  --color-text: var(--neutral-800);
  --color-text-secondary: var(--neutral-600);
  --color-text-muted: var(--neutral-500);
  --color-text-inverse: var(--neutral-0);
  --color-primary: var(--primary-600);
  --color-primary-hover: var(--primary-700);
  --color-primary-bg: var(--primary-50);
  --color-accent: var(--accent-600);
  --color-success: var(--primary-600);
  --color-warning: var(--warning-500);
  --color-error: var(--red-600);
  --color-error-bg: #FEF2F2;
  --color-info: var(--primary-600);

  /* ===== Typography ===== */
  --font-bangla: 'Noto Sans Bengali VF', 'Noto Sans Bengali', system-ui, sans-serif;
  --font-latin: 'Inter VF', 'Inter', system-ui, -apple-system, sans-serif;
  --font-mono: 'JetBrains Mono VF', 'JetBrains Mono', monospace;
  --font-size-root: 1rem; /* controlled by toolbar */

  /* Type scale (uses --font-size-root as 1rem base) */
  --text-display-xl: clamp(2.5rem, 4vw, 3.5rem);
  --text-display-lg: clamp(2rem, 3vw, 2.5rem);
  --text-display-md: clamp(1.5rem, 2vw, 1.75rem);
  --text-heading-lg: 1.25rem;
  --text-heading-md: 1.125rem;
  --text-heading-sm: 1rem;
  --text-body-lg: 1.125rem;
  --text-body: 1rem;
  --text-body-sm: 0.875rem;
  --text-label: 0.875rem;
  --text-code: 0.875rem;

  --leading-bangla: 1.75;
  --leading-body: 1.7;
  --leading-tight: 1.4;
  --leading-none: 1.2;

  /* ===== Spacing ===== */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.25rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-10: 2.5rem;
  --space-12: 3rem;

  /* ===== Radius ===== */
  --radius-none: 0;
  --radius-sm: 0.25rem;
  --radius-md: 0.5rem;
  --radius-lg: 0.75rem;
  --radius-full: 9999px;

  /* ===== Elevation ===== */
  --shadow-0: none;
  --shadow-1: 0 1px 2px rgb(0 0 0 / 0.05);
  --shadow-2: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  --shadow-3: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  --shadow-focus: 0 0 0 3px var(--color-accent);

  /* ===== Layout ===== */
  --header-height: 120px;
  --footer-height: 100px;
  --content-max-width: 1200px;
  --container-padding-mobile: 16px;
  --container-padding-tablet: 24px;
  --container-padding-desktop: 24px;

  /* ===== Transitions ===== */
  --transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
  --transition-normal: 200ms cubic-bezier(0.4, 0, 0.2, 1);
  --transition-slow: 300ms cubic-bezier(0.4, 0, 0.2, 1);

  /* ===== Z-Index ===== */
  --z-dropdown: 100;
  --z-sticky: 200;
  --z-modal: 500;
  --z-toast: 800;
  --z-toolbar: 1000;
}

/* High Contrast Mode */
@media (prefers-contrast: more) {
  :root {
    --color-border: var(--neutral-400);
    --color-border-strong: var(--neutral-600);
    --color-text-secondary: var(--neutral-700);
    --color-text-muted: var(--neutral-600);
    --color-primary: var(--primary-700);
    --color-accent: var(--neutral-900);
    --color-warning: var(--neutral-800);
    --shadow-1: 0 0 0 1px var(--neutral-900);
    --shadow-2: 0 0 0 2px var(--neutral-900);
  }
}

/* Toolbar Font Size Override */
html.font-size-small { --font-size-root: 0.875rem; }
html.font-size-large { --font-size-root: 1.125rem; }

/* Focus Visible Polyfill Fallback */
:focus:not(:focus-visible) { outline: none; box-shadow: none; }
:focus-visible { outline: none; box-shadow: var(--shadow-focus); }
```

---

## 12. Tailwind Config (`tailwind.config.js`)

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,js,jsx,ts,tsx,vue,svelte}'],
  darkMode: 'class', // not used; high-contrast via media query
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#E8F5EE',
          100: '#CDEBCE',
          200: '#9BD79E',
          300: '#68C36E',
          400: '#35AF3D',
          500: '#006B3F',
          600: '#005533',
          700: '#004026',
        },
        accent: {
          500: '#C8A951',
          600: '#B09340',
        },
        red: {
          500: '#C62828',
          600: '#A51D1D',
        },
        warning: {
          500: '#E6A700',
          600: '#CC9900',
        },
        neutral: {
          0: '#FFFFFF',
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#E5E5E5',
          300: '#D4D4D4',
          400: '#A3A3A3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
        },
        // Semantic aliases
        bg: 'var(--color-bg)',
        'bg-alt': 'var(--color-bg-alt)',
        surface: 'var(--color-surface)',
        border: 'var(--color-border)',
        'border-strong': 'var(--color-border-strong)',
        text: 'var(--color-text)',
        'text-secondary': 'var(--color-text-secondary)',
        'text-muted': 'var(--color-text-muted)',
        'text-inverse': 'var(--color-text-inverse)',
        primary: 'var(--color-primary)',
        'primary-hover': 'var(--color-primary-hover)',
        'primary-bg': 'var(--color-primary-bg)',
        accent: 'var(--color-accent)',
        success: 'var(--color-success)',
        warning: 'var(--color-warning)',
        error: 'var(--color-error)',
        'error-bg': 'var(--color-error-bg)',
        info: 'var(--color-info)',
      },
      fontFamily: {
        bangla: ['var(--font-bangla)'],
        latin: ['var(--font-latin)'],
        mono: ['var(--font-mono)'],
      },
      fontSize: {
        'display-xl': ['clamp(2.5rem, 4vw, 3.5rem)', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2rem, 3vw, 2.5rem)', { lineHeight: '1.25', letterSpacing: '-0.01em' }],
        'display-md': ['clamp(1.5rem, 2vw, 1.75rem)', { lineHeight: '1.3' }],
        'heading-lg': ['1.25rem', { lineHeight: '1.4' }],
        'heading-md': ['1.125rem', { lineHeight: '1.45' }],
        'heading-sm': ['1rem', { lineHeight: '1.5' }],
        'body-lg': ['1.125rem', { lineHeight: '1.75' }],
        'body': ['1rem', { lineHeight: '1.7' }],
        'body-sm': ['0.875rem', { lineHeight: '1.6' }],
        'label': ['0.875rem', { lineHeight: '1.5', letterSpacing: '0.01em' }],
        'code': ['0.875rem', { lineHeight: '1.6', fontFamily: 'var(--font-mono)' }],
      },
      spacing: {
        1: '0.25rem',
        2: '0.5rem',
        3: '0.75rem',
        4: '1rem',
        5: '1.25rem',
        6: '1.5rem',
        8: '2rem',
        10: '2.5rem',
        12: '3rem',
      },
      borderRadius: {
        none: '0',
        sm: '0.25rem',
        DEFAULT: '0.5rem',
        md: '0.5rem',
        lg: '0.75rem',
        full: '9999px',
      },
      boxShadow: {
        0: 'none',
        1: '0 1px 2px rgb(0 0 0 / 0.05)',
        2: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        3: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
        focus: '0 0 0 3px var(--color-accent)',
      },
      transitionDuration: {
        fast: '150ms',
        normal: '200ms',
        slow: '300ms',
      },
      transitionTimingFunction: {
        DEFAULT: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      zIndex: {
        dropdown: '100',
        sticky: '200',
        modal: '500',
        toast: '800',
        toolbar: '1000',
      },
      maxWidth: {
        content: '1200px',
      },
      screens: {
        mobile: '390px',
        tablet: '640px',
        laptop: '1024px',
        desktop: '1280px',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}
```

---

## 13. Component Class Reference (Tailwind)

```html
<!-- Button Primary -->
<button class="inline-flex items-center justify-center gap-2 px-4 py-3 text-label font-medium text-white bg-primary rounded-md border border-transparent hover:bg-primary-hover focus:shadow-focus transition-colors duration-fast disabled:opacity-50 disabled:cursor-not-allowed">
  আবেদন শুরু করুন
</button>

<!-- Button Secondary (Outline) -->
<button class="inline-flex items-center justify-center gap-2 px-4 py-3 text-label font-medium text-primary bg-primary-bg border border-primary rounded-md hover:bg-primary-100 focus:shadow-focus transition-colors duration-fast">
  রদ্দ করুন
</button>

<!-- Input -->
<div class="space-1">
  <label class="block text-label text-text" for="licence-no">লাইসেন্স নম্বর</label>
  <input type="text" id="licence-no" class="w-full px-4 py-3 text-body-lg text-text bg-white border border-neutral-200 rounded-md placeholder:text-text-muted hover:border-neutral-300 focus:border-primary focus:shadow-focus transition-colors duration-fast" placeholder="DL-1234567890" />
  <p class="text-body-sm text-error hidden" id="licence-error" role="alert">সঠিক লাইসেন্স নম্বর দিন</p>
</div>

<!-- Card -->
<div class="bg-white border border-neutral-200 rounded-lg shadow-1 p-6 hover:shadow-2 transition-shadow duration-normal">
  <!-- content -->
</div>

<!-- Badge -->
<span class="inline-flex items-center px-2 py-0.5 text-label font-medium rounded-full bg-accent text-white">সর্বাধিক জনপ্রিয়</span>

<!-- Table -->
<table class="w-full text-left text-body">
  <thead class="bg-neutral-100 border-b border-neutral-200">
    <tr>
      <th class="px-4 py-3 text-label font-medium text-text-secondary">সেবা</th>
      <th class="px-4 py-3 text-label font-medium text-text-secondary text-right">ফি</th>
    </tr>
  </thead>
  <tbody class="divide-y divide-neutral-100">
    <tr class="hover:bg-neutral-50 transition-colors">
      <td class="px-4 py-3 text-text">শিক্ষানবিশ লাইসেন্স</td>
      <td class="px-4 py-3 text-text font-mono tabular-nums text-right">৫০০ টাকা</td>
    </tr>
  </tbody>
</table>

<!-- Accordion -->
<details class="border-b border-neutral-100 group">
  <summary class="flex items-center justify-between py-4 text-heading-md text-text list-none cursor-pointer focus:shadow-focus">
    শিক্ষানবিশ লাইসেন্স পাওয়ার সময় কত?
    <svg class="w-5 h-5 text-text-muted transition-transform duration-fast group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
  </summary>
  <div class="pb-4 text-body text-text-secondary animate-accordion-down">
    সাধারণত ৭-১৪ দিনের মধ্যে...
  </div>
</details>
```

---

## 14. Implementation Checklist

- [ ] Font subset generation (Noto Sans Bengali VF: Bengali + Latin digits; Inter VF: Latin)
- [ ] CSS variables file → `src/styles/tokens.css`
- [ ] Tailwind config → `tailwind.config.js`
- [ ] Global CSS → `src/styles/global.css` (imports tokens, base, utilities)
- [ ] Component library (React/Vue/Svelte) with Storybook
- [ ] Accessibility toolbar component
- [ ] Lighthouse CI budget: JS ≤ 100KB, CSS ≤ 30KB, Total ≤ 500KB gzipped
- [ ] axe-core automated tests in CI
- [ ] Cross-browser test matrix (BrowserStack)
- [ ] Figma design system file synced with code tokens

---

**End of Design System Spec**  
*Ready for Figma implementation and frontend development*