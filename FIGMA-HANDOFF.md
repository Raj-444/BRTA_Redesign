# Figma Handoff Spec — BRTA Redesign

Use this guide to reconstruct the redesign in Figma. All tokens match the `DESIGN-SYSTEM.md`.

---

## 1. Document Setup
- **Grids:**
  - **Desktop (1440px):** 12 Columns | Gutter: 24px | Margin: 120px
  - **Tablet (768px):** 8 Columns | Gutter: 20px | Margin: 40px
  - **Mobile (390px):** 4 Columns | Gutter: 16px | Margin: 16px
- **Colors:** (See tokens for Hex codes)
- **Typography:**
  - **Bangla:** Noto Sans Bengali (Regular, Medium, Bold, Black)
  - **Latin:** Inter (Regular, Semi-Bold, Bold)

---

## 2. Core Components

### A. Global Header (Sticky)
- **Height:** 80px (Desktop), 64px (Mobile)
- **Layout:** Auto-layout (Horizontal), Space between.
- **Left:** Logo (H: 48px) + Text Group (H1: 20px Bold, P: 11px Bold Uppercase).
- **Right:** Nav Items (Gap: 24px) + Search Bar (Radius: 999px, Padding: 8px 16px).

### B. Service Search (Hero)
- **Container:** Radius 24px, Shadow-3 (0 10 15 -3), Border: Neutral-100.
- **Input:** 18px Regular, Left Padding 24px.
- **Button:** 48x48px, Radius 16px, BG: Primary-500, Icon: Search (White).

### C. Task Card (Grid)
- **Size:** Responsive (Desktop: 282x220px).
- **Radius:** 32px.
- **Padding:** 24px.
- **Icon Box:** 64x64px, Radius 20px, Shadow-inner.
- **States:**
  - **Default:** White BG, Neutral-100 border.
  - **Hover:** Shadow-XL, Primary-200 border, Scale 1.02.

### D. Notice Row
- **Layout:** Auto-layout (Horizontal), Gap 24px, Align Center.
- **Date Box:** 70x64px, Radius 12px, BG: Neutral-50.
- **Title:** 16px Bold, Leading 1.4.
- **Download Btn:** 40x40px, Circle, Neutral-100 BG.

---

## 3. Page Layout Structures

### Homepage (Desktop 1440)
1. **Gov Bar (40px):** Light Gray, Center text/links.
2. **Nav (80px):** White, Sticky.
3. **Hero (600px):** BG: Primary-50 to White (Radial Gradient). Search box centered.
4. **Quick Tasks (2 Rows):** 4 cards per row.
5. **Notices (800px width):** Left column (2/3), News right (1/3).
6. **Life Situations:** 4 Large cards (300px width), Auto-layout grid.
7. **Stats:** 3 Circular/Rounded cards, large font (40px).

### Inner Page: Fees & Fares (Desktop 1440)
1. **Title Section:** Left aligned, Display-LG (40px Black).
2. **Tabs:** Sticky bar below header, 3 tabs (Active: Green border-bottom).
3. **Sidebar (1/4):** Filters group (Search input, Category checkboxes).
4. **Table (3/4):** 
   - **Header:** Neutral-50, 12px Bold Gray.
   - **Row:** 80px Height, 16px Bold Title, 18px Black Fee.

---

## 4. Accessibility Toolbar States
- **Collapsed:** 48x48px Circle FAB at (Right: 24px, Top: 140px).
- **Expanded:** Horizontal Pill, White BG, Shadow-3.
- **Icons:** FontSize (A-/A+), Contrast (Half-moon), ReadingGuide (3-bars).

---

## 5. Interaction Checklist for Figma Prototyping
- [ ] **Hover State:** All Task Cards and Buttons (Primary-600).
- [ ] **Tab Switch:** Smooth transition between Service Fees / Bus Fares.
- [ ] **Mobile Menu:** Slide-down overlay from top.
- [ ] **Search Focus:** Input width expansion (Desktop).
- [ ] **Notice Hover:** Border turns Green (#006B3F).

---

**Hand-off Ready.** Use the `prototype.html` as the source-of-truth for visual hierarchy.