# Figma Content, Forms, Navigation, and Interactions

**Correction date:** 2026-12-30  
**Status:** **Visible content, structure, selected actions, and template risks are recorded from the visual inspection and exported frame review. Export-derived geometry/colors are implementation references; official Figma tokens, interaction states, validation behavior, and prototype data remain unknown/unverified.**

> **Evidence labels:**
> - **Visually confirmed (guide inspection, 2026-12-29):** public-file visual inspection without login/Inspect; visible structure/content only.
> - **Measured from export (2026-12-30):** dimensions from the 30 frame PNGs.
> - **Sampled color from export (2026-12-30):** flat color samples; not official tokens.
> - **Inference from export:** inferred type sizes, radii, or behavior from PNG pixels.
> - **Observed in export (2026-12-30):** direct content/layout observations from the exported frames.
> - **Previously recorded in AGENTS.md:** prior data, not overwritten.
> - **Unknown/unverified:** official tokens, missing states, prototype behavior, unlisted copy.
> - **Proposal:** unapproved suggestion.

## 1. Shell content and navigation

| Area | Structure/content | Export-derived geometry/notes | Evidence |
| --- | --- | --- | --- |
| Desktop shell | Sidebar + visibly white header containing search, settings, notifications, avatar; sidebar includes `My Privileges` | Sidebar `250` px; header `100` px; content width `1110` px | Structure: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30) |
| Tablet shell | Expanded sidebar remains; header present; compressed desktop layout, not stacked mobile | Sidebar about `230` px; header about `85–90` px; inner content about `743` px; gaps `24–26` px | Structure: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30) |
| Mobile shell | Hamburger left, centered title, avatar right, full-width pill search below header. **No sidebar, bottom nav, logo, settings gear, or notification bell.** Open hamburger menu not designed. | Avatar `35` px; search about `325×40` px; page side padding `25` px; content width `325` px | Structure: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30) |
| Sidebar item `My Privileges` | Present in sidebar | No dedicated frame exists — known gap | Visually confirmed (guide inspection, 2026-12-29) |
| Opened mobile hamburger menu | **No opened mobile hamburger menu frame exists** | Menu design/behavior unknown | Visually confirmed (guide inspection, 2026-12-29); known gap |
| Search, notification, and profile panels | Not seen in frames | Behavior/content unknown | Unknown/unverified |
| Exact sidebar item list/order beyond `My Privileges` | Not supplied in full | — | Unknown/unverified |

**Shell color/conflict note:** White header appearance is visually confirmed; sampled surface `#FFFFFF` (**Sampled color from export (2026-12-30)**). Sampled saturated primary blue `#1814F3` (**Sampled color from export (2026-12-30)**) conflicts with previously recorded Primary 3 `#2D60FF`; both retained — see `design-tokens.md`.

## 2. Screen-by-screen visible content

All screen-content entries below are **Visually confirmed (guide inspection, 2026-12-29)** unless otherwise noted. Official tokens and text styles remain **Unknown/unverified**; typography sizes from export are **Inference from export**.

| Screen | Visible content | Export/status notes | Evidence |
| --- | --- | --- | --- |
| Main Dashboard | Bank cards; `Recent Transaction`; `Weekly Activity` bar chart; `Expense Statistics` donut; `Quick Transfer`; `Balance History` line chart | Mobile content sits on white without large section cards (**Observed in export (2026-12-30)** inconsistency); logical heights `1175 / 936 / 1778` (**Measured from export (2026-12-30)**) | Visually confirmed (guide inspection, 2026-12-29) |
| Transaction | Cards with `Add Card`; `My Expense` chart; `Recent Transactions` table with `All` / `Income` / `Expense` tabs and pagination | Heights `1024 / 771 / 1095` (**Measured from export (2026-12-30)**) | Visually confirmed (guide inspection, 2026-12-29) |
| Accounts | Four summary cards; `Last Transaction`; `My Card`; `Debit & Credit Overview` chart; `Invoices Sent` | Heights `1024 / 782 / 1488` (**Measured from export (2026-12-30)**); mobile `2×2` summary grid (**Measured from export (2026-12-30)**) | Visually confirmed (guide inspection, 2026-12-29) |
| Investments | Three summary cards; `Yearly Total Investment` and `Monthly Revenue` charts; `My Investment`; `Trending Stock` | Heights `1024 / 795 / 1577` (**Measured from export (2026-12-30)**); compact mobile table; negative Investments return shown in green in one place (**Observed in export (2026-12-30)** content risk) | Visually confirmed (guide inspection, 2026-12-29) |
| Credit Cards | Three bank cards; `Card Expense Statistics` donut; `Card List`; `Add New Card` form; `Card Setting` | Heights `1319 / 1002 / 1983` (**Measured from export (2026-12-30)**); card gradients sampled, not full definitions | Visually confirmed (guide inspection, 2026-12-29) |
| Loans | Four summary cards; `Active Loans Overview` table with `Repay` buttons | Heights `1024 / 784 / 812` (**Measured from export (2026-12-30)**); malformed Loans total (**Observed in export (2026-12-30)** content risk); mobile Loans summary metrics use peeking row (**Observed in export (2026-12-30)**; scroll behavior **Inference from export**) | Visually confirmed (guide inspection, 2026-12-29) |
| Services | Bank-services catalog with `Bank Services List` and `View Details` actions | No service-detail frame exists; Heights `1024 / 784 / 812` (**Measured from export (2026-12-30)**); mobile featured cards use peeking row; Lorem Ipsum service metadata (**Observed in export (2026-12-30)** content risk) | Visually confirmed (guide inspection, 2026-12-29) |
| Settings — `Edit Profile` tab | Profile photo; fields for name, username, email, masked password, date of birth, addresses, city, postal code, country; `Save` | Heights `1024 / 784 / 1333` (**Measured from export (2026-12-30)**); mobile outer card `325` px wide with about `20` px inner padding (**Measured from export (2026-12-30)**) | Visually confirmed (guide inspection, 2026-12-29) |
| Settings — `Preference` tab | `Currency` and `Time Zone` selectors; three `Notification` switches; `Save` | Heights `1024 / 784 / 812` (**Measured from export (2026-12-30)**) | Visually confirmed (guide inspection, 2026-12-29) |
| Settings — `Security` tab | `Two-factor Authentication` switch; `Change Password` form; `Save` | Heights `1024 / 784 / 812` (**Measured from export (2026-12-30)**) | Visually confirmed (guide inspection, 2026-12-29) |

### Settings tab structure

- `Setting Page 1`, `Setting Page 2`, and `Setting Page 3` are **three tabs of ONE Settings screen**, not independent screens — Visually confirmed (guide inspection, 2026-12-29).
- Confirmed tabs: `Edit Profile`, `Preference`, `Security` — Visually confirmed (guide inspection, 2026-12-29).
- Mapping `Setting Page 1 → Edit Profile`, `Setting Page 2 → Preference`, `Setting Page 3 → Security` is **Inference from export**/prior label order; individual mapping was not separately stated in visual findings.
- Tab-switching mechanism, default tab, URL representation, and selected-tab visuals are **Unknown/unverified**.
- Mobile keeps three Settings tabs across — **Measured from export (2026-12-30)**.

## 3. Export-observed template/content risks (not product copy)

The following issues are **Observed in export (2026-12-30)** and must be treated as template/content risks, not product copy:

| Observed risk | Detail | Notes/evidence |
| --- | --- | --- |
| Misspellings/typos | `"Dipost"`, `"Envestment Value"`, `"Namain Card"`, `"Change Pic Code"`, `"digita currency"` | Observed in export (2026-12-30). `digita currency` was also Previously recorded in AGENTS.md line 192. Do not copy into product copy. |
| Placeholder metadata | Lorem Ipsum service metadata | Observed in export (2026-12-30) |
| Repeated placeholder data | Repeated placeholder data across content | Observed in export (2026-12-30) |
| Mismatched chart legends | Chart legends do not match their charts/content | Observed in export (2026-12-30) |
| Malformed Loans total | A malformed total appears in Loans | Observed in export (2026-12-30) |
| Unexplained blue outline button | One unexplained blue outline button appears in some lists | Observed in export (2026-12-30); possible hover/highlight is **Inference from export**; not a confirmed state design |
| Negative return shown green | A negative Investments return is shown in green in one place | Observed in export (2026-12-30); semantic color inconsistency risk |

### Previously recorded AGENTS.md content notes (not overwritten)

`AGENTS.md` line 192 previously recorded `digita currency`, `Many publishing`, and a duplicate `Business loans` row in Services. These remain **Previously recorded in AGENTS.md**; the export list confirms `digita currency` as a risk but does not overwrite the prior record. `Many publishing` and the duplicate row remain prior notes; do not treat template placeholder copy as approved product copy.

### Content not supplied/transcribed

The following remain **Unknown/unverified** and must not be invented:

- Complete exact copy beyond the titles/labels/risks listed above (full table rows, card data, chart axes/values, helper text, footer/legal, toast/error copy).
- Exact visible page headings/title text beyond the screen identity/centered mobile title structure.
- Input labels beyond field names listed, placeholders, default values, and validation messages.
- Notification switch labels/descriptions and individual notification names.
- Currency/Time Zone option lists.
- Card details/card numbers/balances/personal data.
- Prototype links, navigation destinations, and event handlers.

## 4. Forms, controls, and measured geometry

| Screen/area | Visible form/control | Observed elements | Geometry/status |
| --- | --- | --- | --- |
| Credit Cards | `Add New Card` form | Form exists — Visually confirmed (guide inspection, 2026-12-29) | Inputs about `50` px high desktop — Measured from export (2026-12-30); fields, labels, validation, submission, success/error unknown |
| Credit Cards | `Card Setting` | Control/section exists — Visually confirmed (guide inspection, 2026-12-29) | Exact control type/behavior unknown |
| Settings — `Edit Profile` | Profile/address form | Profile photo; name, username, email, masked password, date of birth, addresses, city, postal code, country; `Save` — Visually confirmed (guide inspection, 2026-12-29) | Desktop inputs/primary button about `50` px high — Measured from export (2026-12-30); mobile form labels about `13–14` px — Inference from export; validation/editability/password-change/upload/submit states unknown |
| Settings — `Preference` | Preference form | `Currency` and `Time Zone` selectors; three `Notification` switches; `Save` — Visually confirmed (guide inspection, 2026-12-29) | Selector mechanism, option lists, defaults, toggle/persistence, submit/success/error states unknown |
| Settings — `Security` | Security form | `Two-factor Authentication` switch; `Change Password` form; `Save` — Visually confirmed (guide inspection, 2026-12-29) | Password fields, validation, switch behavior, submit/success/error states unknown |
| Transaction | `Add Card` control | Appears with cards — Visually confirmed (guide inspection, 2026-12-29) | Desktop primary button about `50` px high — Measured from export (2026-12-30); target screen/form/modal unknown |
| Services | `View Details` actions | Action appears in bank-services catalog — Visually confirmed (guide inspection, 2026-12-29) | Outline pill buttons about `40` px high desktop — Measured from export (2026-12-30); destination undefined because no service-detail frame exists |
| Loans | `Repay` buttons | Appear in `Active Loans Overview` table — Visually confirmed (guide inspection, 2026-12-29) | Repayment flow/confirmation/success/error states unknown |
| Lists/actions | Label-above-input fields, primary buttons, outline pill buttons, switches | Reusable patterns visible across forms/controls — Visually confirmed (guide inspection, 2026-12-29) | Desktop primary buttons/inputs about `50` px; outline pills about `40` px — Measured from export (2026-12-30); states unknown |

No input validation rules, error messages, disabled behavior, submit behavior, or API interactions are confirmed.

## 5. Navigation and action behavior

| Area | Confirmed | Not confirmed / unknown |
| --- | --- | --- |
| Services `View Details` | Actions appear in catalog — Visually confirmed (guide inspection, 2026-12-29); no service-detail screen exists — known gap | Destination/interaction unknown; **Observed in export (2026-12-30)** that action is present, but no detail frame |
| Sidebar `My Privileges` | Item appears in sidebar — Visually confirmed (guide inspection, 2026-12-29); no dedicated frame — known gap | Destination unknown |
| Settings tabs | Three tabs of one Settings screen: Edit Profile, Preference, Security — Visually confirmed (guide inspection, 2026-12-29) | Tab mechanism, default tab, URLs, keyboard behavior unknown |
| Mobile navigation | Hamburger left, centered title, avatar right, full-width search below — Visually confirmed (guide inspection, 2026-12-29); no opened mobile hamburger menu frame exists — known gap | Opened menu design/behavior not designed/unknown; no sidebar, bottom nav, logo, settings gear, or notification bell |
| Transaction table tabs/pagination | `All` / `Income` / `Expense` tabs and pagination visible — Visually confirmed (guide inspection, 2026-12-29) | Filtering/page size/control behavior/loading unknown |
| Search/notification/profile panels | Not seen in frames | Content/behavior unknown |
| General route navigation | No route mapping approved | Routes, keyboard/focus navigation, RTL navigation behavior unknown; proposals unapproved |

No prototype connections, click targets, overlays, or transition data were retrieved from Figma.

## 6. Interaction and state coverage

| State/interaction | Finding | Evidence |
| --- | --- | --- |
| Hover / focus / pressed / disabled states | Not seen/designed in frames | Not in supplied designs; Unknown/unverified |
| Form errors / validation / submitting / success | Not seen/designed | Visually confirmed (guide inspection, 2026-12-29) for form errors absent; other states Unknown |
| Empty / loading / error / success states | Not seen/designed | Not present in frames; Unknown/unverified |
| Modals | Not seen/designed | Visually confirmed (guide inspection, 2026-12-29); Unknown |
| Open dropdowns / date pickers | Not seen/designed | Visually confirmed (guide inspection, 2026-12-29) for open dropdowns; date pickers Unknown |
| Chart tooltips / chart interactions | Not seen/designed | Visually confirmed (guide inspection, 2026-12-29) for chart tooltips; interactions Unknown |
| Opened mobile hamburger menu | No such frame exists | Visually confirmed (guide inspection, 2026-12-29); known gap |
| Service-detail screen | No such frame exists | Visually confirmed (guide inspection, 2026-12-29); known gap |
| `My Privileges` frame | No dedicated frame exists | Visually confirmed (guide inspection, 2026-12-29); known gap |
| Search / notification / profile panels | Not seen in frames | Unknown/unverified |
| RTL/localization behavior | Not supplied/represented | Unknown/unverified |
| Partial-data state | Not seen in frames | Unknown/unverified |
| Prototype links/triggers | Not retrieved | Unknown/unverified |

One unexplained blue outline button in some lists is **Observed in export (2026-12-30)**; whether it is hover/highlight or another state is **Inference from export** and not a confirmed design.

## 7. Interaction requirements from AGENTS.md (not Figma designs)

- Theme and language changes must occur without refresh; persistence and SSR-safe initialization mechanisms are **undecided** (no PRD).
- Persian (RTL) and English (LTR) must be supported; RTL visual behavior/localization is **Unknown/unverified** in the supplied designs.
- UI strings belong in i18n dictionaries; numbers/currency/dates use `Intl.*` with active locale.
- Keyboard accessibility, clear focus, labels, alt text, and reduced-motion respect are required; actual focus designs/states are not present.
- Server Components by default with minimal `"use client"` boundaries; architecture/MVVM remains **unapproved/undecided**.

## 8. Missing deliverables for content and interactions

- Official Figma tokens/variables/styles (measured/sampled values are only implementation references).
- Complete exact content inventory/sample data source and approved real copy.
- Designs for hover/focus/pressed/disabled, loading/empty/error/success, form validation/submission, open dropdowns/date pickers/modals/tooltips, chart interactions, search/notification/profile panels.
- `My Privileges` frame, service-detail frame, opened mobile menu.
- Approved routes/navigation/prototype specification, RTL/localization behavior, and Persian font decisions.
- Approved i18n dictionary and formatting conventions.
- Resolution/decision for template copy risks and primary-blue conflict (`#2D60FF` recorded vs `#1814F3` sampled).
