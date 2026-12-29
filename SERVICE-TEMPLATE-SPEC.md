# Service Detail Page Template Specification

This template is designed to handle all ~20 BRTA citizen services (Registration, Ownership, Fitness, etc.) with a consistent, task-first structure.

---

## 1. Design Logic

### A. Contextual Hero
- **Status Badges:** Shows service category (e.g., "Driver License" vs "Vehicle Registration").
- **Clear Value Prop:** One-sentence summary of what the user achieves on this page.
- **Secondary Actions:** "Calculate Fee" and "Print Checklist" are promoted to hero secondary buttons.

### B. The "At-a-glance" Card
- **Cognitive Load Reduction:** Users shouldn't read the whole page to find the time/cost. 3-4 key data points (Time, Cost, Validity, Mode) are highlighted in top-level cards.

### C. Stepper (How to Apply)
- **Visual Progress:** Vertical timeline for mobile, horizontal/vertical for desktop.
- **Micro-copy:** Each step starts with a verb (e.g., "Prepare", "Pay", "Submit").
- **Current State:** The template supports highlighting a "Start Here" state for first-time users.

### D. Integrated Fee Calculator
- **No More PDF Tables:** Fees are presented in a dynamic mini-calculator.
- **Variables:** Supports radio/select buttons for common variables (e.g., Professional vs Non-Professional, Late fine logic).

### E. The "Need Help?" Sidebar
- **Escalation Path:** If the digital content fails, provide the physical path (Circle Office location) or the voice path (Hotline 16107).
- **Redirection:** Directly links to GRS for complaints to separate "Support" from "Grievance".

---

## 2. Component Inventory

| Component | Logic | Mapping to other services |
|-----------|-------|--------------------------|
| **Hero CTAs** | Fixed/Sticky on scroll | Always leads to BSP (External) |
| **Stepper** | Multi-step vertical | Maps to "Registration Workflow", "Transfer Workflow" |
| **Doc Checklist** | Printable / Checkable | Swap content per service docs |
| **Fee Calculator** | Dynamic calculation | Update formula per service (e.g., CC-based for Tax) |
| **FAQ Accordion** | Top 3 specific questions | High-frequency service specific FAQs |

---

## 3. Responsive States

- **Desktop (1440px):** 2/3 Content, 1/3 Sidebar. Sticky CTAs in header area.
- **Tablet (768px):** Sidebar moves below main content. "At-a-glance" cards stack to 2 columns.
- **Mobile (390px):** Single column. **Mobile-Sticky Footer** active for "Start Application" to ensure CTA is always reachable.

---

## 4. Accessibility (WCAG 2.1 AA)
- **Print Styles:** `@media print` hides navigation and sidebars, formats the document checklist as a clean A4 sheet for users to take to the doctor/office.
- **Focus Order:** Sequential tabbing through breadcrumbs → Hero → Stepper → Checklist.
- **Screen Readers:** All icons have `aria-hidden="true"`; buttons have descriptive Bangla text.

---

**Source File:** `service-template.html` (Use as base for all inner pages).