# Figma Components and Assets

**Correction date:** 2026-12-30  
**Status:** **Formal Figma components, variants/properties, Auto Layout, and asset node details remain unknown/unverified.** Export-derived geometry and visible repeated patterns are documented as implementation references only, separated from prior `AGENTS.md` references and official tokens.

> **Evidence labels:**
> - **Visually confirmed (guide inspection, 2026-12-29):** public-file visual inspection without login/Inspect; visible structure/content only.
> - **Measured from export (2026-12-30):** dimensions measured from the 30 frame PNGs.
> - **Sampled color from export (2026-12-30):** flat-area color samples; not official tokens.
> - **Inference from export:** inferred typography, radii, or interaction behavior from pixels.
> - **Observed in export (2026-12-30):** direct observation of template/layout issues.
> - **Previously recorded in AGENTS.md:** prior reference data, not overwritten.
> - **Unknown/unverified:** official components/variants, tokens, and missing states.
> - **Proposal:** unapproved component/architecture suggestion.

## 1. Formal Figma component and asset inventory

No Figma component/component-set nodes, component properties, variants, instance trees, Auto Layout rules, or asset node metadata were retrieved. The initial Figma MCP design-read failed on quota; no Figma calls were made for the export stage, and the 30 PNG exports do not expose component metadata.

| Question | Status |
| --- | --- |
| Component sets, names, and reuse map | **Unknown/unverified** |
| Component properties and variants | **Unknown/unverified** |
| Instance tree and overrides | **Unknown/unverified** |
| Auto Layout rules and constraints | **Unknown/unverified** |
| Component-specific tokens | **Unknown/unverified** (official tokens); export references available |
| Asset image fills, vector/raster classification, node IDs, export URLs | **Unknown/unverified** |

**Do not claim any pattern below is a formal Figma component.** Patterns are visible/measured implementation references.

## 2. Reusable visual patterns from export

All pattern identities below are **Visually confirmed (guide inspection, 2026-12-29)** unless supplemented by export measurements.

| Pattern | Where/evidence | Export-derived dimensions/notes |
| --- | --- | --- |
| App shell | Desktop/tablet: sidebar + white header with search, settings, notifications, avatar. Mobile: hamburger left + centered title + avatar right + full-width pill search below; no sidebar, bottom nav, logo, settings gear, or notification bell | Desktop sidebar `250` px, header `100` px (**Measured from export (2026-12-30)**); tablet sidebar about `230` px, header about `85–90` px (**Measured from export (2026-12-30)**); mobile avatar `35` px, search about `325×40` px (**Measured from export (2026-12-30)**) |
| Section heading with optional action | Visible across screen layouts | Type sizing **Inference from export** (desktop labels/headers about `14–16` px; tablet headings about `20–22` px; mobile section headings about `16–18` px) |
| Summary metric card | Accounts (four), Investments (three), Loans (four) | Desktop summary cards about `120` px high, four-column grid `255` px + `30` px gaps (**Measured from export (2026-12-30)**); mobile Accounts uses `2×2` summary grid (**Measured from export (2026-12-30)**) |
| Bank card variants | Main Dashboard, Credit Cards (three cards), Accounts (`My Card`) | Desktop about `350×235` px; mobile peeking cards about `265×170` px with about `65` px of next card visible (**Measured from export (2026-12-30)**); card gradients sampled, not full definitions (**Sampled color from export (2026-12-30)**) |
| White rounded card | Other screens use pale gray background with white cards/rows; Dashboard mobile sits on white without large section cards | Large-card radius: desktop about `25` px — **Inference from export**; mobile about `15–20` px — **Inference from export**; mobile background difference **Observed in export (2026-12-30)** inconsistency |
| Icon list row | Visible across lists/cards | Desktop list rows about `90` px high (**Measured from export (2026-12-30)**); icon tints sampled `#E7EDFF`, `#FFE0EB`, `#DCFAF8`, `#FFF5D9` (**Sampled color from export (2026-12-30)**) |
| Data table | `Recent Transactions` with `All`/`Income`/`Expense` tabs and pagination; `Active Loans Overview` with `Repay` buttons; compact Investments/Loans tables on mobile | Desktop full-width tables `1110` px (**Measured from export (2026-12-30)**); tablet keeps full tables with visible overflow/truncation risk (**Observed in export (2026-12-30)**) |
| Underline tabs | Transaction table tabs (`All`, `Income`, `Expense`); Settings tabs (`Edit Profile`, `Preference`, `Security`) | Mobile Settings keeps three tabs across (**Measured from export (2026-12-30)**); active/inactive behavior not confirmed |
| Pagination | Transaction `Recent Transactions` table | Exact control sizes/states unknown |
| Label-above-input form field | Settings `Edit Profile`, `Preference`, `Security`; `Add New Card`; `Change Password` | Desktop inputs about `50` px high (**Measured from export (2026-12-30)**); mobile form labels about `13–14` px (**Inference from export**) |
| Primary button | `Save`, `Add Card`, `Repay` and other primary actions | Desktop about `50` px high (**Measured from export (2026-12-30)**); sampled primary blue `#1814F3` conflicts with prior Primary 3 `#2D60FF` (**Sampled color from export (2026-12-30)**; see `design-tokens.md`) |
| Outline pill button | `View Details` and other pill actions | Desktop about `40` px high (**Measured from export (2026-12-30)**) |
| Switch | Three `Notification` switches in `Preference`; `Two-factor Authentication` switch in `Security` | On/off visuals and interaction states not designed/unknown |
| Chart card | `Weekly Activity` bar chart; `Expense Statistics` donut; `Balance History` line chart; `My Expense` chart; `Debit & Credit Overview` chart; `Yearly Total Investment` and `Monthly Revenue` charts; `Card Expense Statistics` donut | Chart labels about `12–14` px desktop, `12–14` px tablet, `11–12` px mobile (**Inference from export**); chart colors/datasets/interactions unknown |
| Avatar/person item | Header avatar; profile photo in Settings `Edit Profile`; person items in lists | Mobile header avatar `35` px (**Measured from export (2026-12-30)**); asset source/crop unknown |
| Settings tab panel | One Settings screen with `Edit Profile`, `Preference`, `Security` tabs | Mobile outer card `325` px wide with about `20` px inner padding (**Measured from export (2026-12-30)**) |
| Mobile peeking horizontal row | Bank cards; Loans summary metrics; Services featured cards | Peeking content **Observed in export (2026-12-30)**; horizontal scroll/carousel behavior **Inference from export** |

### Measured recurring desktop grids — Measured from export (2026-12-30)

- `350 + 30 + 350 + 30 + 350`
- `730 + 30 + 350`; `350 + 30 + 730`
- `540 + 30 + 540`
- `445 + 30 + 635` and inverse
- Four `255` px summary columns with `30` px gaps
- Full-width `1110` px tables/rows/Settings panel

## 3. States and interaction observations

- No opened mobile hamburger menu frame exists — Visually confirmed (guide inspection, 2026-12-29); known gap.
- Hover/focus/pressed/disabled states, loading/empty/error/success states, form validation, open dropdowns/date pickers/modals/tooltips, chart interactions, search/notification/profile panels, and RTL/localization behavior are **not designed in the supplied evidence / Unknown/unverified**.
- Hover/focus and some state absences were **Visually confirmed (guide inspection, 2026-12-29)**; export review shows no corresponding designed state frames.
- One unexplained blue outline button appears in some lists — **Observed in export (2026-12-30)**. Possibility that it is a hover/highlight state is **Inference from export**, not a confirmed state design.
- Tab-switching mechanics, selected-tab visuals, dropdown options, toggle visuals, and prototype links are **Unknown/unverified**.

## 4. Asset inventory and export status

No Figma image fills, vectors, node IDs, file formats, dimensions, or export URLs were retrieved. The 30 frame PNGs are evidence exports only; no individual assets were extracted from them into the repository.

| Asset/content type | Visual presence | Asset metadata/export status |
| --- | --- | --- |
| Bank card visuals | Main Dashboard; three bank cards on Credit Cards; `My Card` on Accounts — Visually confirmed (guide inspection, 2026-12-29) | Card gradients sampled roughly `#4B48ED → #1814F3` on desktop/mobile (**Sampled color from export (2026-12-30)**), not a full gradient definition; vector/raster, node IDs, dimensions, and asset files **Unknown/unverified** |
| Profile photo / avatars | Settings `Edit Profile` profile photo; header avatar — Visually confirmed (guide inspection, 2026-12-29) | Mobile avatar `35` px (**Measured from export (2026-12-30)**); source, crop, node ID, format unknown |
| Chart graphics | Bar, donut, and line chart types as listed in section 2 — Visually confirmed (guide inspection, 2026-12-29) | Vector/image/code-generation unknown; chart data, legends (some mismatched — **Observed in export (2026-12-30)**), colors, interactions unknown |
| Icons/illustrations | Icon list rows and icon tints present; individual icon set not enumerated | Icon tints sampled `#E7EDFF`, `#FFE0EB`, `#DCFAF8`, `#FFF5D9` (**Sampled color from export (2026-12-30)**); icon set/SVG sources/node IDs **Unknown/unverified** |

- No Figma assets or SVGs were downloaded during this stage.
- No screenshots or cropped UI images were added to the repository.
- No `public/` assets or component files were added; this stage is documentation-only.

**Rule from `AGENTS.md`:** real raster assets (avatars, card images, illustrations) should eventually use `next/image` with proper dimensions/alt; icons/vectors should be genuine SVGs extracted from Figma, not screenshots. None have been extracted yet.

## 5. Proposed React component mapping (unapproved)

These are **Proposal** entries from visible/measured patterns and the target architecture in `AGENTS.md`; none is implemented or approved.

| Proposed component area | Basis | Status |
| --- | --- | --- |
| Layout shell | Measured desktop/tablet sidebar+header; mobile hamburger/title/avatar/search | Proposal — unapproved |
| Section heading with optional action | Visible repeated layout pattern | Proposal — unapproved |
| Summary metric card | Accounts, Investments, Loans summary cards | Proposal — unapproved |
| Bank card variants | Visible bank cards with gradient samples and desktop/mobile sizes | Proposal — unapproved; official variants unknown |
| White rounded card | White surfaces/cards; radii inference from export | Proposal — unapproved |
| Icon list row | List rows with icons | Proposal — unapproved |
| Data table + pagination + underline tabs | Transaction, Loans, Settings tab patterns | Proposal — unapproved |
| Form controls (label-above-input, primary button, outline pill button, switch) | Forms and Settings controls/actions | Proposal — unapproved |
| Chart card | Bar/donut/line chart patterns | Proposal — unapproved |
| Avatar/person item | Header avatar, profile photo, person list items | Proposal — unapproved |
| Settings tab panel | One Settings screen, three tabs | Proposal — unapproved |
| Mobile peeking horizontal row | Peeking bank cards, Loans metrics, Services featured cards | Proposal — unapproved; scroll/carousel behavior inference only |
| Service-detail screen | Needed only if `View Details` navigates; no frame exists | Proposal/product decision — unapproved |

## 6. Deliverables still missing

- Official Figma component/variant/property inventory, Auto Layout rules, and node IDs.
- Official variables/styles/tokens distinct from export-derived implementation references.
- Exportable SVG icons/vectors and raster assets with metadata and alt-text decisions.
- Designs for missing states: hover/focus/pressed/disabled, loading/empty/error/success, form validation, open dropdowns/date pickers/modals/tooltips, chart interactions.
- Missing screens/panels: `My Privileges`, service-detail screen, opened mobile menu, search/notification/profile panels.
- RTL/localization behavior and Persian font decisions.
- Resolution of primary-blue sample conflict (`#2D60FF` recorded vs `#1814F3` sampled) and confirmation of gradient endpoints.
