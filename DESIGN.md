---
name: "AyuCare HMS"
description: "Enterprise healthcare SaaS design system for an Ayurvedic Hospital Management System, built around deep clinical teal, soft mint surfaces, crisp card boundaries, and Inter typography."
---

## Overview

AyuCare HMS is an enterprise-grade clinical and administrative workspace tailored for Ayurvedic hospitals managing outpatient consultations (OPD), inpatient admissions (IPD), Panchakarma therapies, daily clinical records, pharmacy dispensing, insurance claims, billing, and discharge workflows.

The visual direction is **Corporate / Modern Clinical SaaS**: calm, authoritative, high-density without clutter, and effortless to scan during busy clinical shifts. Crisp white cards (`#FFFFFF`) sit on a cool off-white canvas (`#F7FAF9`), anchored by deep clinical teal (`#087E75`) for primary actions and active navigation, soft mint (`#D9F3EF`) for selected states and subtle highlights, and dark charcoal (`#181D1C`) typography in **Inter**.

## Colors

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `primary` (`deep-teal`) | `#087E75` | Primary buttons, active navigation indicators, key links, focus rings |
| `primary-container` | `#00635C` | Primary button hover / pressed state |
| `on-primary` | `#FFFFFF` | Text & icons on primary surfaces |
| `secondary-container` (`soft-mint`) | `#D9F3EF` | Active sidebar item background, selected tabs, subtle highlights |
| `on-secondary-container` | `#087971` | Active navigation text & icons |
| `secondary` | `#446460` | Secondary chart series, muted clinical accents |
| `tertiary` | `#894429` | Warm terracotta accent (`#FFF3EF` container) |
| `background` (`canvas-bg`) | `#F7FAF9` | Main application workspace background |
| `surface-lowest` | `#FFFFFF` | Elevated cards, sidebar, top bar, modals, inputs |
| `surface-low` | `#F1F6F5` | Table headers, hover rows, subtle inner callouts |
| `surface` / `surface-container` | `#EBF1EF` | Segmented controls, grouped surfaces |
| `surface-high` | `#E2EAE8` | Disabled controls, progress tracks |
| `border` (`outline-variant`) | `#DCE5E3` | Card borders, dividers, input outlines |
| `outline` | `#6E7977` | Stronger focus/divider lines |
| `foreground` (`on-surface`) | `#181D1C` | Primary headings and body copy (dark charcoal) |
| `muted-foreground` (`on-surface-variant`) | `#4A5654` | Secondary labels, captions, table headers |
| `success` / container / text | `#13734C` / `#E6F4EE` / `#0E583A` | Completed, Admitted, Approved, Available |
| `warning` / container / text | `#9A5B00` / `#FEF3DC` / `#7A4800` | Scheduled, Under Review, Pending TPA, Maintenance |
| `error` / container / text | `#BA1A1A` / `#FDECEC` / `#93000A` | Critical, Overdue, Validation errors, Destructive actions |

Dark mode tokens are reserved in CSS variables (`#101414` background, `#79D6CB` primary, `#1F423E` secondary container, `#3E4947` outline-variant) for future theme switching.

## Typography

- **Primary Sans**: `Inter` across all display, headline, title, body, and label roles.
- **Monospace**: `JetBrains Mono` (`12px`, `500`) for UHID numbers, admission IDs, policy numbers, claim references, and invoice codes.
- **Tabular Numerals**: Always apply `tabular-nums` to KPI values, currency (`₹`), dates (`DD-MM-YYYY`), and phone numbers (`+91`).

| Token | Size / Line Height | Weight | Letter Spacing |
| :--- | :--- | :--- | :--- |
| `display-md` | `28px / 34px` | `700` | `-0.5px` |
| `headline-lg` | `24px / 32px` | `600` | `-0.3px` |
| `headline-md` | `20px / 28px` | `600` | `-0.2px` |
| `title-lg` | `16px / 24px` | `600` | `-0.1px` |
| `title-md` | `14px / 20px` | `600` | `0px` |
| `body-lg` | `15px / 22px` | `400` | `0px` |
| `body-md` | `14px / 20px` | `400` | `0px` |
| `body-sm` | `13px / 18px` | `400` | `0px` |
| `label-lg` | `13px / 18px` | `500` | `0.1px` |
| `label-md` | `12px / 16px` | `500` | `0.2px` |
| `label-sm` | `12px / 14px` | `600` | `0.3px` |
| `mono-sm` | `12px / 16px` | `500` | `0px` |

## Layout & Spacing

- **Application Shell**: Fixed `245px` left navigation sidebar (collapsible drawer on tablet/mobile), `64px` sticky top utility header, and fluid main workspace (`#F7FAF9`).
- **Grid**: 12-column CSS Grid with `24px` page padding (`16px` on compact screens) and `16px`–`24px` gutters.
- **Scale**: Strict `4px` / `8px` spacing rhythm (`gutter-xs: 4px`, `gutter-sm: 8px`, `gutter-md: 16px`, `gutter-lg: 24px`, `gutter-xl: 32px`).

## Elevation & Depth

Hierarchy relies on **low-contrast outlines and subtle surface contrast** rather than heavy shadows:
- Cards, panels, and tables: `1px solid #DCE5E3` border + `0 1px 2px rgba(24, 29, 28, 0.04)` shadow.
- Popovers, dropdowns, dialogs, toasts: `1px solid #DCE5E3` border + `0 8px 24px rgba(24, 29, 28, 0.08)` shadow.

## Border Radius

- `sm`: `6px` (micro badges, chart bars, segmented tab triggers)
- `DEFAULT`: `8px` (buttons, inputs, selects, date pickers, nav items)
- `md`: `12px` (cards, data tables, modals, panels)
- `lg`: `16px` (large featured containers)
- `full`: `9999px` (status pills, numeric badges, avatars)

## Motion

- State changes (hover/focus): `120ms ease-out`
- Surface enter (dialogs, drawers, toasts): `200ms cubic-bezier(0.2, 0, 0, 1)`
- Surface exit: `140ms cubic-bezier(0.3, 0, 1, 1)`

## Navigation Structure

1. **Overview**: Dashboard (`/dashboard`), Appointments (`/appointments`), Patients (`/patients`), Registration (`/patients/new`)
2. **Clinical**: Doctor Consultation (`/consultations`), Admissions & IPD (`/admissions`), Treatment & Therapies (`/therapies`)
3. **Administration**: Insurance & Claims (`/insurance`), Billing & Payments (`/billing`), Discharge (`/discharge`), Reports & Analytics (`/reports`), Settings & Users (`/settings`)

## Voice & Content Conventions

- **Tone**: Calm, precise, clinically trustworthy.
- **Capitalisation**: Sentence case for headings, buttons, labels, and table headers; Title Case for proper nouns, departments, and navigation items.
- **Terminology**: *Vaidya / Doctor*, *OPD*, *IPD*, *Panchakarma* (*Abhyanga*, *Shirodhara*, *Kati Basti*, *Patra Pinda Swedana*, *Matra Basti*), *Prakriti*, *UHID*, *TPA / Cashless*.
- **Formatting**: INR with Indian numbering (`₹1,24,500`), `DD-MM-YYYY` dates (`29-12-2026`), and `+91` phone numbers.

## Reusable Component Inventory

Implemented in `src/components/ui/` following `shadcn/ui` conventions:
- `Button` (primary, secondary, outline, ghost, destructive, icon, loading)
- `Badge` & `StatusBadge` (success, warning, error, info/teal, neutral, numeric, dot)
- `Card` (`CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`)
- `StatCard` (KPI metric card with icon tile, `tabular-nums` value, trend/link badge)
- `Input`, `Textarea`, `Select`, `Label`, `FormField` (label, required indicator, hint, error message)
- `SearchInput` & `FilterSelect` (toolbar filter controls)
- `Table` & `DataTable` (typed generic table with header, empty state, loading skeleton, pagination footer)
- `Dialog` (accessible modal dialog with backdrop, header, body, footer, Escape key support)
- `Toast` & `ToastProvider` (stacked status notifications)
- `Skeleton` & `PageLoader` (loading states)
- `EmptyState` (icon, title, description, optional CTA)
- `Tabs` (horizontal underline & segmented variants)
- `Avatar`, `Separator`, `DropdownMenu`
