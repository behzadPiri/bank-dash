# BankDash Figma Extraction, Visual Inspection, and Export Measurement Audit

**Original Figma MCP extraction attempt:** 2026-12-29  
**Visual-inspection findings:** 2026-12-29  
**Export measurement/sampling:** 2026-12-30  
**Documentation correction:** 2026-12-30

**Current status:** **Structure/content is visually confirmed; geometry is measured and flat-area colors are sampled from the 30 exported frame PNGs as implementation references; official Figma variables/styles/tokens remain unknown/unverified.** Figma MCP design reads remain blocked by the Starter-plan quota error recorded below. No Figma calls were made for the export stage.

> **Evidence labels used throughout `docs/figma/`:**
> - **Visually confirmed (guide inspection, 2026-12-29):** read-only public-file visual inspection by the project guide without account login and without Inspect/Dev Mode. Covers screen identity, structure, and visible content only.
> - **Measured from export (2026-12-30):** geometry/dimensions measured from the 30 exported frame PNGs (desktop 2x, tablet 2x, mobile 3x). Implementation references, not official Figma tokens.
> - **Sampled color from export (2026-12-30):** flat-area pixel colors sampled from the exported PNGs. Implementation references, not official Figma variables/styles/tokens.
> - **Inference from export:** typography sizes, corner radii, or interaction patterns inferred from PNG pixels and cannot be proven from the exports alone.
> - **Observed in export (2026-12-30):** content/layout issue observed directly in exported frames (for example template copy or overflow risk).
> - **Previously recorded in AGENTS.md:** values/data already in `AGENTS.md` (last checked 2026-12-25), kept separate and not overwritten by export samples.
> - **Unknown/unverified:** not obtainable from the inspection, exports, or prior records; official Figma tokens/variables/styles and missing states/screens remain here.
> - **Proposal:** an unapproved route, component, token, architecture, theme, or i18n suggestion.

Export measurements and samples are **not official Figma tokens**. Where a sampled value conflicts with a recorded value, both are retained and the conflict is flagged explicitly. No visual or pixel estimate is presented as an official token.

## File identity

| Field | Value | Evidence |
| --- | --- | --- |
| Figma URL | `https://www.figma.com/design/SivHAnR9ib9hlAcosggv2P/BankDash---Dashboard-UI-Kit---Admin-Template-Dashboard---Admin-Dashboard--Community-?node-id=0-1&p=f&t=C7ALALuX0JX8Vsgy-0` | Provided by task; file key also recorded in `AGENTS.md` line 80. |
| File key | `SivHAnR9ib9hlAcosggv2P` | Provided by task; previously recorded in `AGENTS.md` line 80. |
| Exact file name | **Unknown/unverified** | Not supplied by the visual findings or export inventory; no MCP file metadata retrieved. |
| Pages | `Hello` and `Design` | Visually confirmed (guide inspection, 2026-12-29) |
| `Hello` page purpose | Template cover only; not a product screen | Visually confirmed (guide inspection, 2026-12-29) |
| `Design` page contents | All 10 product screens in three breakpoint groups: desktop `1440`, tablet `1024`, mobile `375`; `30` frames total | Visually confirmed (guide inspection, 2026-12-29) |
| Page node IDs | `AGENTS.md` line 82 previously records page `0:1` with metadata name `dY~? Design`; node IDs were not re-verified from PNGs | Previously recorded in AGENTS.md |
| Export frame PNGs | 10 desktop + 10 tablet + 10 mobile = 30 PNGs | Measured from export (2026-12-30) for dimensions; supplied export inventory |

## Access scope and limitations

### Figma MCP attempt (2026-12-29)

- **Plan and seat:** Figma **Starter** plan. `whoami` returned seats **Full** and **View**. No account email was reported.
- **Succeeded:** `whoami` returned plan/seat information; `create_session` initialized a read-only session.
- **Failed:** The first design-reading call, `get_metadata` on file `SivHAnR9ib9hlAcosggv2P` with no node target, returned the Starter-plan quota error quoted below.
- **Call discipline:** No retry, alternative route, comments call, or library call was made. No Figma design data was returned through MCP.
- **Visual inspection (2026-12-29):** performed outside Figma MCP on the public file, without login and without Inspect/Dev Mode.
- **Export measurement/sampling (2026-12-30):** performed on the supplied 30 exported frame PNGs. **Zero Figma calls** were made in either documentation stage.
- **Official token status:** Figma variables, text styles, color styles, effects, grids, Auto Layout, and component properties were not retrieved and remain **unknown/unverified**.

## Exact Figma MCP quota error

```text
You've reached the Figma MCP tool call limit on the Starter plan. Upgrade your plan for more tool calls: https://www.figma.com/files/team/1241642889636272003/all-projects?upgrade=mcp_rate_limit_paywall Use the whoami tool for more plan details. Learn more at https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/
```

## Figma MCP call log

Calls were sequential. After the failed `get_metadata` call, no further Figma MCP calls were made. No Figma calls were made during the visual-inspection or export-measurement stages.

| # | Tool | Target page/node | Purpose | Result | Data provided |
| --- | --- | --- | --- | --- | --- |
| 1 | `whoami` | Authenticated account | Check available plan and seat before read calls | **Success** | Plan: Starter. Seats: Full and View. No email reported. |
| 2 | `create_session` | File `SivHAnR9ib9hlAcosggv2P` | Initialize a read-only extraction session | **Success** | Session identifier; no design data. |
| 3 | `get_metadata` | File `SivHAnR9ib9hlAcosggv2P`, no `nodeId` (page-list level) | Retrieve top-level page inventory | **Failure — quota limit** | No metadata returned. Exact error above. |

## Export inventory

All dimensions below are **Measured from export (2026-12-30)**. Desktop PNGs are `2880` px wide (`1440` logical px at `2x`); tablet PNGs are `2048` px wide (`1024` logical px at `2x`); mobile PNGs are `1125` px wide (`375` logical px at `3x`).

| Breakpoint group | PNGs | PNG width | Scale | Logical width |
| --- | --- | --- | --- | --- |
| Desktop | 10 | `2880` px | `2x` | `1440` px |
| Tablet | 10 | `2048` px | `2x` | `1024` px |
| Mobile | 10 | `1125` px | `3x` | `375` px |

### Logical frame heights by screen

| # | Screen | Desktop logical height (`2x`) | Tablet logical height (`2x`) | Mobile logical height (`3x`) |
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

These widths and heights match the prior `AGENTS.md` screen registry sizes; **node IDs** from that registry remain **Previously recorded in AGENTS.md** and were not re-verified from PNGs.

## Key export-derived layout findings

### Desktop — Measured from export (2026-12-30)

- Sidebar `250` px, header `100` px, main side padding `40` px, content width `1110` px, dominant card gap `30` px. These support the previously recorded references.
- Recurring measured grids: `350 + 30 + 350 + 30 + 350`; `730 + 30 + 350`; `350 + 30 + 730`; `540 + 30 + 540`; `445 + 30 + 635` and inverse; four `255` px summary columns with `30` px gaps; full-width `1110` px tables/rows/Settings panel.
- Summary cards about `120` px high; bank cards about `350×235` px; list rows about `90` px; inputs and primary buttons about `50` px high; outline pill buttons about `40` px high.
- Large-card radius appears about `25` px — **Inference from export** (corner profile), consistent with the previously recorded desktop radius reference.

### Tablet — Measured from export (2026-12-30)

- Expanded sidebar remains, about `230` px wide. Header about `85–90` px high. Content side padding about `25–26` px; inner content width about `743` px. Major gaps commonly `24–26` px.
- Tablet is a compressed desktop layout, not a stacked mobile layout: multi-column grids, full tables, and side-by-side panels remain.
- Truncation/overflow risk is visible at `1024` px in dashboard transaction titles, tables, service rows, summary cards, and card list — **Observed in export (2026-12-30)**. Persian/RTL and larger currency values increase this risk.

### Mobile — Measured from export (2026-12-30)

- Shell: hamburger at left, centered title, `35` px avatar at right, full-width pill search below. No sidebar, bottom navigation, logo, settings gear, or notification bell. Opened hamburger menu is not designed.
- Page side padding `25` px; content width `325` px. Search is about `325×40` px. Settings outer card is `325` px wide with about `20` px inner padding.
- Mostly single-column stacking. Exceptions: Accounts `2×2` summary grid, compact Investments/Loans tables, and three Settings tabs across.
- Peeking horizontal rows (possible horizontal scroll/carousel — **Inference from export**) for bank cards, Loans summary metrics, and Services featured cards. Peeking bank cards are about `265×170` px with about `65` px of the next card visible.
- Dashboard content sits on white without large section cards; other screens use a pale gray background with white cards/rows — **Observed inconsistency in export**, not a decided product rule.
- Large-card radius appears about `15–20` px — **Inference from export**; smaller than the previously recorded desktop `25` px reference.

### Colors — Sampled color from export (2026-12-30)

Flat-area samples (implementation references only; not official tokens):

- Page background `#F5F7FA`; surface `#FFFFFF`; navy headings `#343C6A`; near-black text `#232323`; secondary blue-gray `#718EBF`; inactive navigation gray `#B1B1B1`.
- Saturated primary blue `#1814F3` (related pixels `#1A16F3`). **CONFLICT:** previously recorded Primary 3 is `#2D60FF`; both retained and flagged — the PNG sample does not match the recorded value.
- Teal `#16DBCC`; positive green `#41D4A8`; negative red `#FF4B4A`; pink/red accent `#FE5C73`; orange `#FC7900`; amber `#FCAA0B`; magenta `#FA00FF`; pink `#FF82AC`.
- Borders/dividers `#E6EFF5` and `#DFEAF2`; icon tints `#E7EDFF`, `#FFE0EB`, `#DCFAF8`, `#FFF5D9`.
- Bank cards use gradients, not one flat color. Sampled desktop/mobile card blue moves roughly from `#4B48ED` toward `#1814F3`; this is **not** a full gradient definition. Previously recorded gradient endpoints `#4C49ED → #0A06F4` remain in the prior-reference category; the difference is flagged for verification.

### Typography — Inference from export

- Desktop hierarchy is consistent with the recorded `28/22/16` px styles. Labels/dates/table headers about `14–16` px; chart labels about `12–14` px; bank-card micro-labels about `11–12` px.
- Tablet titles about `26–28` px, section headings about `20–22` px, body/table/form text about `14–16` px, secondary/chart text about `12–14` px.
- Mobile title about `20` px, section headings about `16–18` px, primary row titles about `14–16` px, body/form labels about `13–14` px, secondary text about `12–13` px, chart labels about `11–12` px.
- Font family (`Inter` remains a prior recorded reference only), exact weights, line heights, and letter spacing cannot be proven from PNGs and remain **Unknown/unverified**.

## Completeness matrix

Every entry records three dimensions: structure/content, geometry/colors from export, and official tokens. Setting Page 1, 2, and 3 are the three tabs of **one Settings screen** (`Edit Profile`, `Preference`, `Security`), not three independent screens.

| # | Screen | Desktop | Tablet | Mobile |
| --- | --- | --- | --- | --- |
| 1 | Main Dashboard | Structure/content: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30); colors: Sampled color from export (2026-12-30); official tokens: Unknown/unverified | Structure/content: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30); colors: Sampled color from export (2026-12-30); official tokens: Unknown/unverified | Structure/content: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30); colors: Sampled color from export (2026-12-30); official tokens: Unknown/unverified |
| 2 | Transaction | Structure/content: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30); colors: Sampled color from export (2026-12-30); official tokens: Unknown/unverified | Structure/content: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30); colors: Sampled color from export (2026-12-30); official tokens: Unknown/unverified | Structure/content: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30); colors: Sampled color from export (2026-12-30); official tokens: Unknown/unverified |
| 3 | Accounts | Structure/content: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30); colors: Sampled color from export (2026-12-30); official tokens: Unknown/unverified | Structure/content: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30); colors: Sampled color from export (2026-12-30); official tokens: Unknown/unverified | Structure/content: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30); colors: Sampled color from export (2026-12-30); official tokens: Unknown/unverified |
| 4 | Investments | Structure/content: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30); colors: Sampled color from export (2026-12-30); official tokens: Unknown/unverified | Structure/content: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30); colors: Sampled color from export (2026-12-30); official tokens: Unknown/unverified | Structure/content: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30); colors: Sampled color from export (2026-12-30); official tokens: Unknown/unverified |
| 5 | Credit Cards | Structure/content: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30); colors: Sampled color from export (2026-12-30); official tokens: Unknown/unverified | Structure/content: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30); colors: Sampled color from export (2026-12-30); official tokens: Unknown/unverified | Structure/content: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30); colors: Sampled color from export (2026-12-30); official tokens: Unknown/unverified |
| 6 | Loans | Structure/content: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30); colors: Sampled color from export (2026-12-30); official tokens: Unknown/unverified | Structure/content: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30); colors: Sampled color from export (2026-12-30); official tokens: Unknown/unverified | Structure/content: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30); colors: Sampled color from export (2026-12-30); official tokens: Unknown/unverified |
| 7 | Services | Structure/content: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30); colors: Sampled color from export (2026-12-30); official tokens: Unknown/unverified | Structure/content: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30); colors: Sampled color from export (2026-12-30); official tokens: Unknown/unverified | Structure/content: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30); colors: Sampled color from export (2026-12-30); official tokens: Unknown/unverified |
| 8 | Setting Page 1 — Settings tab: Edit Profile | Structure/content: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30); colors: Sampled color from export (2026-12-30); official tokens: Unknown/unverified | Structure/content: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30); colors: Sampled color from export (2026-12-30); official tokens: Unknown/unverified | Structure/content: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30); colors: Sampled color from export (2026-12-30); official tokens: Unknown/unverified |
| 9 | Setting Page 2 — Settings tab: Preference | Structure/content: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30); colors: Sampled color from export (2026-12-30); official tokens: Unknown/unverified | Structure/content: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30); colors: Sampled color from export (2026-12-30); official tokens: Unknown/unverified | Structure/content: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30); colors: Sampled color from export (2026-12-30); official tokens: Unknown/unverified |
| 10 | Setting Page 3 — Settings tab: Security | Structure/content: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30); colors: Sampled color from export (2026-12-30); official tokens: Unknown/unverified | Structure/content: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30); colors: Sampled color from export (2026-12-30); official tokens: Unknown/unverified | Structure/content: Visually confirmed (guide inspection, 2026-12-29); geometry: Measured from export (2026-12-30); colors: Sampled color from export (2026-12-30); official tokens: Unknown/unverified |

**Settings tab mapping note:** The visual inspection confirms three tabs—Edit Profile, Preference, Security—and lists their content in that order. Mapping `Setting Page 1 → Edit Profile`, `Setting Page 2 → Preference`, `Setting Page 3 → Security` is an **Inference from export**/prior labels; the visual findings did not separately state a numbered frame-to-tab mapping. The export inventory uses the tab names Edit Profile, Preference, Security.

## Summary of verification state

| Area | Status | Notes |
| --- | --- | --- |
| Account plan/seat | Verified via MCP | Starter plan; Full and View seats returned. |
| Pages and page names | Visually confirmed (guide inspection, 2026-12-29) | `Hello` is template cover only; `Design` contains all 10 screens. |
| Frame count and breakpoint groups | Visually confirmed + Measured from export (2026-12-30) | 30 frames; desktop `1440`, tablet `1024`, mobile `375` logical widths. |
| Frame PNG inventory | Measured from export (2026-12-30) | 10 desktop 2x, 10 tablet 2x, 10 mobile 3x; logical heights recorded above. |
| Shell structure | Visually confirmed (guide inspection, 2026-12-29) | Desktop/tablet sidebar + header; mobile hamburger/title/avatar/search; no sidebar/bottom nav on mobile. |
| Desktop geometry | Measured from export (2026-12-30) | Sidebar `250`, header `100`, padding `40`, content `1110`, grid values above. |
| Tablet geometry | Measured from export (2026-12-30) | Sidebar ~`230`, header ~`85–90`, padding ~`25–26`, inner content ~`743`, gaps ~`24–26`. |
| Mobile geometry | Measured from export (2026-12-30) | Padding `25`, content `325`, search ~`325×40`, avatar `35`, peeking cards ~`265×170` with ~`65` next card. |
| Flat colors | Sampled color from export (2026-12-30) | Implementation references; primary-blue conflict and gradient caution recorded in `design-tokens.md`. |
| Corners/typography | Inference from export | Large radius ~`25` px desktop; mobile ~`15–20` px; type scale ranges inferred; family/weights/line-height/letter-spacing unknown. |
| Official Figma tokens/variables/styles | Unknown/unverified | No Figma variable/style data retrieved; export samples do not replace official tokens. |
| Formal component/asset inventory | Unknown/unverified | Visible patterns measured; component sets/variants and asset node details not retrieved. |
| Missing screens and states | Known gaps / not designed | My Privileges frame, service-detail screen, opened mobile menu, hover/focus/pressed/disabled, loading/empty/error/success, validation, open dropdowns/date pickers/modals/tooltips, chart interactions, search/notification/profile panels, RTL behavior. |
| Content quality | Observed in export (2026-12-30) | Template typos, Lorem Ipsum metadata, repeated placeholder data, mismatched legends, malformed Loans total, unexplained outline button, green negative return — see `content-and-interactions.md`. |
| Accessibility review | Partial | Measured sizes available, but official contrast tokens/colors, focus/pressed/disabled states, and RTL behavior remain unknown/unverified. |

## Files in this documentation set

- `docs/figma/README.md` — overview, evidence labels, call log, export inventory, key findings, and completeness matrix.
- `docs/figma/screen-inventory.md` — frames, heights, shell, screen structure/content, export-derived responsive geometry, risks, and gaps.
- `docs/figma/design-tokens.md` — export-derived measurements/colors/typography inferences, conflicts, and separate previous `AGENTS.md` references; official tokens unknown.
- `docs/figma/design-tokens.json` — machine-readable prior references plus clearly separated export-derived values/conflicts; no official/invented tokens.
- `docs/figma/components-and-assets.md` — formal component/asset inventory status, measured visual patterns, candidate reusable components, and state/asset gaps.
- `docs/figma/content-and-interactions.md` — visible content, forms, navigation, missing states, and export-observed template/content risks.
- `docs/figma/gaps-and-decisions.md` — open gaps, evidence conflicts, observed inconsistencies, unapproved decision tracker, and route proposals.
