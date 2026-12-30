# Figma Screen Inventory

**Correction date:** 2026-12-30  
**Status:** **Screen identity, structure, and visible content are visually confirmed; geometry is measured and flat colors are sampled from 30 exported PNGs as implementation references; official Figma tokens remain unknown/unverified.**

> **Evidence labels:**
> - **Visually confirmed (guide inspection, 2026-12-29):** read-only public-file visual inspection without login and without Inspect/Dev Mode; covers identity, structure, and visible content only.
> - **Measured from export (2026-12-30):** geometry measured from the 30 frame PNGs (desktop 2x, tablet 2x, mobile 3x).
> - **Sampled color from export (2026-12-30):** flat-area colors sampled from the PNGs; implementation references, not official tokens.
> - **Inference from export:** inference from PNG pixels (for example radii, type sizes, scroll behavior).
> - **Observed in export (2026-12-30):** direct export observation of content/layout behavior.
> - **Previously recorded in AGENTS.md:** prior reference data, not overwritten by export data.
> - **Unknown/unverified:** unavailable official token/state data.

## 1. File and page inventory

| Item | Result | Evidence |
| --- | --- | --- |
| File key | `SivHAnR9ib9hlAcosggv2P` | Provided and recorded in `AGENTS.md` line 80 |
| Exact file name | **Unknown/unverified** | Not supplied by visual or export inventory |
| Page `Hello` | Template cover only; **not a product screen** | Visually confirmed (guide inspection, 2026-12-29) |
| Page `Design` | Contains **all 10 product screens** in three breakpoint groups: desktop `1440`, tablet `1024`, mobile `375`; **30 frames total** | Visually confirmed (guide inspection, 2026-12-29) |
| Page node IDs | Prior `AGENTS.md` line 82 records page `0:1` with metadata name `dY~? Design`; not re-verified from PNGs | Previously recorded in AGENTS.md |

## 2. Export inventory and logical frame sizes

| Breakpoint group | PNGs | PNG width | Scale | Logical width | Evidence |
| --- | --- | --- | --- | --- | --- |
| Desktop | 10 | `2880` px | `2x` | `1440` px | Measured from export (2026-12-30) |
| Tablet | 10 | `2048` px | `2x` | `1024` px | Measured from export (2026-12-30) |
| Mobile | 10 | `1125` px | `3x` | `375` px | Measured from export (2026-12-30) |
| **Total PNGs** | **30** | — | — | — | Measured from export (2026-12-30) |

### Per-screen logical heights

All heights below are **Measured from export (2026-12-30)**.

| # | Screen | Desktop (`1440` logical width) | Tablet (`1024` logical width) | Mobile (`375` logical width) |
| --- | --- | --- | --- | --- |
| 1 | Main Dashboard | `1175` px | `936` px | `1778` px |
| 2 | Transaction | `1024` px | `771` px | `1095` px |
| 3 | Accounts | `1024` px | `782` px | `1488` px |
| 4 | Investments | `1024` px | `795` px | `1577` px |
| 5 | Credit Cards | `1319` px | `1002` px | `1983` px |
| 6 | Loans | `1024` px | `784` px | `812` px |
| 7 | Services | `1024` px | `784` px | `812` px |
| 8 | Setting Page 1 — Settings tab: Edit Profile | `1024` px | `784` px | `1333` px |
| 9 | Setting Page 2 — Settings tab: Preference | `1024` px | `784` px | `812` px |
| 10 | Setting Page 3 — Settings tab: Security | `1024` px | `784` px | `812` px |

The exported logical widths/heights match the prior `AGENTS.md` registry dimensions. Node IDs remain **Previously recorded in AGENTS.md**.

## 3. Additional frames, overlays, and states

| Category | Finding | Evidence |
| --- | --- | --- |
| Additional product screens beyond the 10 | All 10 product screens are accounted for on the `Design` page | Visually confirmed (guide inspection, 2026-12-29) |
| `My Privileges` dedicated frame | **Does not exist**, although the sidebar contains `My Privileges` | Visually confirmed (guide inspection, 2026-12-29); known gap |
| Service-detail screen | **Does not exist as a frame**, although Services shows `View Details` actions | Visually confirmed (guide inspection, 2026-12-29); known gap |
| Opened mobile hamburger menu frame | **Does not exist** | Visually confirmed (guide inspection, 2026-12-29); known gap / not designed |
| Hover / focus / pressed / disabled states | **Not seen/designed in the frames** | Visually confirmed (guide inspection, 2026-12-29) + export review; unknown |
| Loading / empty / error / success states | **Not seen/designed in the frames** | Not present in supplied findings; unknown |
| Form validation / submit / error states | **Not seen/designed** | Visually confirmed (guide inspection, 2026-12-29) for errors; other form states unknown |
| Open dropdowns, date pickers, modals, tooltips | **Not seen/designed** | Visually confirmed (guide inspection, 2026-12-29); unknown |
| Chart interactions/tooltips | **Not seen/designed** | Visually confirmed (guide inspection, 2026-12-29); unknown |
| Search, notification, and profile panels | **Not seen in frames** | Unknown |
| RTL/localization behavior | **Not represented in supplied findings/exports** | Unknown |
| Formal component/component-set frames, variants, hidden layers | Not supplied; node-level metadata unavailable | Unknown/unverified |

## 4. Shell structure and measured geometry

| Viewport | Structure | Geometry | Labels |
| --- | --- | --- | --- |
| Desktop | Sidebar + visibly white header containing search, settings, notifications, avatar | Sidebar `250` px; header `100` px | Structure: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30) |
| Tablet | Expanded sidebar remains; header present; compressed desktop layout | Sidebar about `230` px; header about `85–90` px; content side padding about `25–26` px; inner content width about `743` px; major gaps commonly `24–26` px | Structure: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30) |
| Mobile | Hamburger left, centered title, avatar right, full-width pill search below header. No sidebar, bottom navigation, logo, settings gear, or notification bell. Opened hamburger menu not designed. | Avatar `35` px; search about `325×40` px; page side padding `25` px; content width `325` px | Structure: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30) |

- `My Privileges` appears in the sidebar — Visually confirmed (guide inspection, 2026-12-29); no dedicated frame exists — known gap.
- Opened mobile hamburger menu frame does not exist — Visually confirmed (guide inspection, 2026-12-29); known gap.
- Tablet is a compressed desktop layout, not a stacked mobile layout: multi-column grids, full tables, and side-by-side panels remain — Measured from export (2026-12-30).

## 5. Export-derived layout measurements and observations

### Desktop — Measured from export (2026-12-30)

- Main side padding `40` px; content width `1110` px; dominant card gap `30` px.
- Recurring grids: `350 + 30 + 350 + 30 + 350`; `730 + 30 + 350`; `350 + 30 + 730`; `540 + 30 + 540`; `445 + 30 + 635` and inverse; four `255` px summary columns with `30` px gaps; full-width `1110` px tables/rows/Settings panel.
- Summary cards about `120` px high; bank cards about `350×235` px; list rows about `90` px; inputs and primary buttons about `50` px high; outline pill buttons about `40` px high.
- Large-card radius appears about `25` px — **Inference from export**, consistent with the previously recorded desktop `25` px reference.
- Desktop hierarchy is consistent with previously recorded `28/22/16` px typography references — **Inference from export**; exact family/weights/line heights/letter spacing unknown.

### Tablet — Measured from export (2026-12-30)

- Geometry: sidebar about `230` px, header about `85–90` px, side padding about `25–26` px, inner content about `743` px, major gaps `24–26` px.
- Layout remains multi-column with full tables and side-by-side panels; it is not stacked like mobile.
- Truncation/overflow risk is already visible at `1024` px in dashboard transaction titles, tables, service rows, summary cards, and card list — **Observed in export (2026-12-30)**. Persian/RTL and larger currency values increase this risk.
- Typography: titles about `26–28` px, section headings `20–22` px, body/table/form text `14–16` px, secondary/chart text `12–14` px — **Inference from export**.

### Mobile — Measured from export (2026-12-30)

- Page side padding `25` px; content width `325` px; search about `325×40` px; avatar `35` px; Settings outer card `325` px wide with about `20` px inner padding.
- Mostly single-column stacking. Measured exceptions: Accounts `2×2` summary grid; compact Investments/Loans tables; three Settings tabs across.
- Peeking horizontal rows for bank cards, Loans summary metrics, and Services featured cards — **Observed in export (2026-12-30)**; horizontal scroll/carousel behavior is **Inference from export**. Peeking bank cards are about `265×170` px with about `65` px of the next card visible.
- Dashboard content sits on white without large section cards; other screens use pale gray background with white cards/rows — **Observed in export (2026-12-30)**, an observed inconsistency, not a decided product rule.
- Large-card radius appears about `15–20` px — **Inference from export**, smaller than the previously recorded desktop `25` px reference.
- Typography: title about `20` px, section headings `16–18` px, primary row titles `14–16` px, body/form labels `13–14` px, secondary text `12–13` px, chart labels `11–12` px — **Inference from export**.

### Color/background note

Flat colors (including page background `#F5F7FA`, surface `#FFFFFF`, primary blue `#1814F3` vs recorded Primary 3 `#2D60FF`, gradients, borders, icon tints) are documented in `design-tokens.md` and `design-tokens.json`. All are **Sampled color from export (2026-12-30)** and are implementation references, not official tokens.

## 6. Prior AGENTS.md node registry (not re-verified node IDs)

These node IDs and recorded sizes are **Previously recorded in AGENTS.md** lines 87–98. The logical widths/heights match the export dimensions; node IDs themselves were not re-verified from PNGs.

| Prior screen label | Desktop node ID and recorded size | Tablet node ID and recorded size | Mobile node ID and recorded size |
| --- | --- | --- | --- |
| Main Dashboard | `78:351` — `1440×1175` | `147:4` — `1024×936` | `169:3352` — `375×1778` |
| Transaction | `105:0` — `1440×1024` | `150:111` — `1024×771` | `181:279` — `375×1095` |
| Accounts | `101:0` — `1440×1024` | `152:269` — `1024×782` | `185:58` — `375×1488` |
| Investments | `104:60` — `1440×1024` | `152:1134` — `1024×795` | `192:165` — `375×1577` |
| Credit Cards | `101:371` — `1440×1319` | `158:118` — `1024×1002` | `196:190` — `375×1983` |
| Loans | `101:677` — `1440×1024` | `158:819` — `1024×784` | `196:681` — `375×812` |
| Services | `112:941` — `1440×1024` | `163:2` — `1024×784` | `199:2` — `375×812` |
| Setting Page 1 | `112:279` — `1440×1024` | `163:753` — `1024×784` | `199:598` — `375×1333` |
| Setting Page 2 | `112:504` — `1440×1024` | `163:1191` — `1024×784` | `199:815` — `375×812` |
| Setting Page 3 | `112:699` — `1440×1024` | `163:1463` — `1024×784` | `201:2` — `375×812` |

## 7. Specific screen-identity checks

| Question | Answer | Evidence |
| --- | --- | --- |
| What is `Services`? | A bank-services catalog with a `Bank Services List` and `View Details` actions; no service-detail frame exists | Visually confirmed (guide inspection, 2026-12-29) |
| What are `Setting Page 1/2/3`? | The three tabs of **one Settings screen**, not three independent screens: `Edit Profile`, `Preference`, `Security` | Visually confirmed (guide inspection, 2026-12-29) |
| Does `My Privileges` have a screen? | Sidebar contains `My Privileges`, but no dedicated frame exists — known gap | Visually confirmed (guide inspection, 2026-12-29) |
| Is there an opened mobile menu? | No opened mobile hamburger menu frame exists | Visually confirmed (guide inspection, 2026-12-29) |
| Any content risks? | Template issues observed in export: `"Dipost"`, `"Envestment Value"`, `"Namain Card"`, `"Change Pic Code"`, `"digita currency"`, Lorem Ipsum service metadata, repeated placeholder data, mismatched chart legends, malformed Loans total, unexplained blue outline button in some lists, negative Investments return shown green in one place | Observed in export (2026-12-30); see `content-and-interactions.md` |

**Settings tab-to-page mapping:** Mapping `Setting Page 1 → Edit Profile`, `Setting Page 2 → Preference`, `Setting Page 3 → Security` is an **Inference from export**/prior label ordering; individual frame-to-tab mapping was not separately stated in the visual findings.

## 8. Screen-by-screen structure, visible content, and responsive notes

All visible content below is **Visually confirmed (guide inspection, 2026-12-29)** unless otherwise noted. Geometry and colors are documented at shared breakpoint level above; official tokens remain **Unknown/unverified**.

| Screen | Visible content and structure | Responsive/export notes | Evidence/status |
| --- | --- | --- | --- |
| Main Dashboard | Bank cards; `Recent Transaction`; `Weekly Activity` bar chart; `Expense Statistics` donut; `Quick Transfer`; `Balance History` line chart | Desktop height `1175`; tablet `936`; mobile `1778` — Measured from export (2026-12-30). Mobile content sits on white without large section cards (observed inconsistency) | Structure/content: Visually confirmed (guide inspection, 2026-12-29); visual content evidence confirmed |
| Transaction | Cards with `Add Card`; `My Expense` chart; `Recent Transactions` table with `All` / `Income` / `Expense` tabs and pagination | Heights `1024` / `771` / `1095` — Measured from export (2026-12-30). Shared tablet overflow risk applies to tables | Structure/content: Visually confirmed (guide inspection, 2026-12-29) |
| Accounts | Four summary cards; `Last Transaction`; `My Card`; `Debit & Credit Overview` chart; `Invoices Sent` | Heights `1024` / `782` / `1488` — Measured from export (2026-12-30). Mobile exception: `2×2` summary grid | Structure/content: Visually confirmed (guide inspection, 2026-12-29) |
| Investments | Three summary cards; `Yearly Total Investment` and `Monthly Revenue` charts; `My Investment`; `Trending Stock` | Heights `1024` / `795` / `1577` — Measured from export (2026-12-30). Mobile exception: compact table | Structure/content: Visually confirmed (guide inspection, 2026-12-29) |
| Credit Cards | Three bank cards; `Card Expense Statistics` donut; `Card List`; `Add New Card` form; `Card Setting` | Heights `1319` / `1002` / `1983` — Measured from export (2026-12-30). Shared tablet overflow risk applies to card list | Structure/content: Visually confirmed (guide inspection, 2026-12-29) |
| Loans | Four summary cards; `Active Loans Overview` table with `Repay` buttons | Heights `1024` / `784` / `812` — Measured from export (2026-12-30). Mobile exception: compact table; Loans summary metrics use peeking horizontal row (Inference from export for scroll behavior) | Structure/content: Visually confirmed (guide inspection, 2026-12-29) |
| Services | Bank-services catalog with `Bank Services List` and `View Details` actions; no service-detail frame | Heights `1024` / `784` / `812` — Measured from export (2026-12-30). Mobile featured cards use peeking horizontal row; shared tablet overflow risk applies to service rows | Structure/content: Visually confirmed (guide inspection, 2026-12-29) |
| Setting Page 1 — inferred tab `Edit Profile` | Profile photo; name, username, email, masked password, date of birth, addresses, city, postal code, country; `Save` | Heights `1024` / `784` / `1333` — Measured from export (2026-12-30). Mobile outer card `325` px wide with about `20` px inner padding; three Settings tabs across | Structure/content: Visually confirmed (guide inspection, 2026-12-29); tab mapping Inference |
| Setting Page 2 — inferred tab `Preference` | `Currency` and `Time Zone` selectors; three `Notification` switches; `Save` | Heights `1024` / `784` / `812` — Measured from export (2026-12-30). Settings outer card layout as above | Structure/content: Visually confirmed (guide inspection, 2026-12-29); tab mapping Inference |
| Setting Page 3 — inferred tab `Security` | `Two-factor Authentication` switch; `Change Password` form; `Save` | Heights `1024` / `784` / `812` — Measured from export (2026-12-30). Settings outer card layout as above | Structure/content: Visually confirmed (guide inspection, 2026-12-29); tab mapping Inference |

### Content/inventory limits

- Full exact on-screen copy was not exhaustively transcribed from the PNGs beyond the visible content summaries and template-risk strings listed; unlisted copy must not be invented.
- Formal component/asset node metadata, official tokens, and hidden layers remain **Unknown/unverified**.
- No screen-specific responsive layout beyond the measured exceptions/notes above is claimed; any additional breakpoint-specific rearrangement was not supplied.
