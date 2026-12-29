# ACTION PLAN: SEO & Accessibility Implementation
**Project:** BRTA Redesign a2i Challenge  
**Priority:** Order of Impact

---

## 🔴 Phase 1: Critical (Next 48 Hours)

1.  **[Technical] Implement JSON-LD Schema:**
    - Add `GovernmentService` schema to every service page.
    - Include `FAQPage` schema for the integrated FAQ accordions.
    - **Expected Impact:** Rich results in Google Search (service info shown in-SERP).

2.  **[Content] Canonical URL Strategy:**
    - Define a single canonical domain (e.g., `https://brta.gov.bd`).
    - Fix all internal links to use absolute paths.

---

## ⚠️ Phase 2: Optimization (Before Final Submission)

3.  **[Metadata] Social OG Images:**
    - Generate 1200x630 PNG images for each major service.
    - Use the green/gold palette to ensure brand recognition in WhatsApp/Facebook shares.

4.  **[Accessibility] ARIA Live Regions:**
    - Implement `aria-live="polite"` on the Service Explorer widget to announce search results to screen readers.

---

## ✅ Phase 3: Verification (Final Check)

5.  **[Audit] Lighthouse Run:**
    - Target 100/100 in Accessibility and SEO categories.
    - **Evidence:** Save results to `/reports/lighthouse.json`.

6.  **[Audit] BrowserStack Check:**
    - Verify Bangla font rendering on UC Browser and old Android Chrome versions.

---

**Plan Signed Off.**  
*Hermes SEO Agent*
