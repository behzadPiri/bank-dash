# Figma Design Tokens and Export-Derived References

**Correction date:** 2026-12-30  
**Status:** **Official Figma variables/styles/tokens remain unknown/unverified.** The values below are separated by evidence type: visually confirmed structure/content, measured geometry and sampled flat colors from the 30 exported frame PNGs (**implementation references only**), inferences from export, and previously recorded `AGENTS.md` references. No sample overwrites a recorded value.

> **Evidence labels:**
> - **Visually confirmed (guide inspection, 2026-12-29):** read-only public-file visual inspection without login and without Inspect/Dev Mode; structure/content only.
> - **Measured from export (2026-12-30):** geometry/dimensions measured from the 30 exported PNGs (desktop 2x, tablet 2x, mobile 3x).
> - **Sampled color from export (2026-12-30):** flat-area pixel colors sampled from the PNGs; not official tokens.
> - **Inference from export:** typography sizes, corner radii, and interaction patterns inferred from PNG pixels; not proven by exports.
> - **Previously recorded in AGENTS.md:** prior reference values (last checked 2026-12-25), kept separate and not overwritten.
> - **Unknown/unverified:** official Figma tokens/variables/styles, Auto Layout, component properties, exact font metrics, and missing states.
> - **Proposal / product requirement:** unapproved suggestion or requirement without finalized Figma values.

## 1. Official Figma token status

No fresh Figma variables, variable collections/modes, text styles, color styles, effect styles, or grid styles were retrieved. The initial Figma MCP design-read call failed on quota and no retry or new Figma call was made; the 30 PNG exports do not expose variables or styles.

| Token source | Status |
| --- | --- |
| Figma variables / collections / modes | **Unknown/unverified** |
| Figma text styles | **Unknown/unverified** |
| Figma color / effect / grid styles | **Unknown/unverified** |
| Figma Auto Layout rules / constraints | **Unknown/unverified** |
| Component variant/property definitions | **Unknown/unverified** |
| Export-derived measured geometry | **Measured from export (2026-12-30)** — implementation reference only |
| Export-derived flat colors | **Sampled color from export (2026-12-30)** — implementation reference only |
| Export-derived type/radius observations | **Inference from export** — not official tokens |

**Rule:** Treat measured/sampled values as provisional implementation references, not as official Figma tokens. Exact production tokens require official Figma variables/styles or an approved token-definition decision.

## 2. Export inventory

| Group | PNGs | PNG width | Scale | Logical width | Evidence |
| --- | --- | --- | --- | --- | --- |
| Desktop | 10 | `2880` px | `2x` | `1440` px | Measured from export (2026-12-30) |
| Tablet | 10 | `2048` px | `2x` | `1024` px | Measured from export (2026-12-30) |
| Mobile | 10 | `1125` px | `3x` | `375` px | Measured from export (2026-12-30) |

Per-screen logical heights are recorded in `README.md` and `screen-inventory.md` (all **Measured from export (2026-12-30)**).

## 3. Measured layout references

### Desktop — Measured from export (2026-12-30)

| Item | Measured value | Note |
| --- | --- | --- |
| Sidebar width | `250` px | Supports previously recorded value |
| Header height | `100` px | Supports previously recorded value |
| Main side padding | `40` px | Supports previously recorded value |
| Main content width | `1110` px | Supports previously recorded value |
| Dominant card gap | `30` px | Implementation reference |
| Recurring grid A | `350 + 30 + 350 + 30 + 350` px | 3-column |
| Recurring grid B | `730 + 30 + 350` px | 2-column |
| Recurring grid C | `350 + 30 + 730` px | Inverse 2-column |
| Recurring grid D | `540 + 30 + 540` px | 2-column |
| Recurring grid E | `445 + 30 + 635` px and inverse | 2-column |
| Summary card columns | Four × `255` px with `30` px gaps | — |
| Full-width tables/rows/Settings panel | `1110` px | — |
| Summary card height | About `120` px | Implementation reference |
| Bank card size | About `350×235` px | Implementation reference |
| List row height | About `90` px | Implementation reference |
| Input / primary button height | About `50` px | Implementation reference |
| Outline pill button height | About `40` px | Implementation reference |
| Large-card radius | Appears about `25` px | **Inference from export**; consistent with previously recorded `25` px desktop reference |

### Tablet — Measured from export (2026-12-30)

| Item | Measured value | Note |
| --- | --- | --- |
| Expanded sidebar width | About `230` px | Remains visible at `1024` px |
| Header height | About `85–90` px | Implementation reference |
| Content side padding | About `25–26` px | Implementation reference |
| Inner content width | About `743` px | Implementation reference |
| Major gaps | Commonly `24–26` px | Implementation reference |
| Layout model | Compressed desktop, not stacked mobile | Multi-column grids, full tables, side-by-side panels remain — Measured from export (2026-12-30) |
| Overflow/truncation risk | Visible at `1024` px in dashboard transaction titles, tables, service rows, summary cards, card list | Observed in export (2026-12-30); Persian/RTL and larger currency values increase risk |

### Mobile — Measured from export (2026-12-30)

| Item | Measured value | Note |
| --- | --- | --- |
| Shell | Hamburger left, centered title, avatar right, full-width pill search below | No sidebar, bottom nav, logo, settings gear, or notification bell |
| Avatar | `35` px | Implementation reference |
| Page side padding | `25` px | Implementation reference |
| Content width | `325` px | Implementation reference |
| Search size | About `325×40` px | Pill search |
| Settings outer card | `325` px wide with about `20` px inner padding | — |
| Layout model | Mostly single-column stacking | Exceptions: Accounts `2×2` summary grid; compact Investments/Loans tables; three Settings tabs across |
| Peeking bank cards | About `265×170` px with about `65` px of next card visible | Horizontal scroll/carousel behavior is **Inference from export** |
| Large-card radius | Appears about `15–20` px | **Inference from export**; smaller than previously recorded desktop `25` px reference |
| Background model | Dashboard content on white without large section cards; other screens pale gray background with white cards/rows | **Observed in export (2026-12-30)** inconsistency; not a decided product rule |

## 4. Sampled flat colors — implementation references only

All values in this section are **Sampled color from export (2026-12-30)** from flat areas; they are **not official Figma tokens**.

| Role / description | Sampled value | Related/other samples | Notes |
| --- | --- | --- | --- |
| Page background | `#F5F7FA` | — | Matches previously recorded main-content background; not official token |
| Surface | `#FFFFFF` | — | White cards/panels/header surface |
| Navy headings | `#343C6A` | — | Matches previously recorded Primary 2 value by sample; independent sample only |
| Near-black text | `#232323` | — | Previously observed value; sample matches |
| Secondary blue-gray | `#718EBF` | — | Previously observed value; sample matches |
| Inactive navigation gray | `#B1B1B1` | — | New sample |
| Saturated primary blue | `#1814F3` | Related pixels `#1A16F3` | **CONFLICT** with previously recorded Primary 3 `#2D60FF`; both retained (see section 5) |
| Teal | `#16DBCC` | — | Matches prior observed value |
| Positive green | `#41D4A8` | — | Matches prior observed value |
| Negative red | `#FF4B4A` | — | Matches prior observed value |
| Pink/red accent | `#FE5C73` | — | Matches prior recorded `Secondery` spelling/value |
| Orange | `#FC7900` | — | Flat-area sample |
| Amber | `#FCAA0B` | — | Flat-area sample |
| Magenta | `#FA00FF` | — | Flat-area sample |
| Pink | `#FF82AC` | — | Flat-area sample |
| Border/divider | `#E6EFF5` | — | Also `#DFEAF2` below; both sampled |
| Border/divider | `#DFEAF2` | — | Previously observed value; sample matches |
| Icon tint | `#E7EDFF` | — | Flat-area sample |
| Icon tint | `#FFE0EB` | — | Flat-area sample |
| Icon tint | `#DCFAF8` | — | Flat-area sample |
| Icon tint | `#FFF5D9` | — | Flat-area sample |

### Gradients — sampled observations only

- Bank cards use gradients, not a single flat color — Observed in export (2026-12-30).
- Sampled desktop/mobile card blue moves roughly from `#4B48ED` toward `#1814F3` — **Sampled color from export (2026-12-30)**.
- **Do not present this sample as the full gradient definition.** It does not establish all stops, angle, interpolation, or per-theme gradient variants.
- Previously recorded gradient endpoints `#4C49ED → #0A06F4` remain in the **Previously recorded in AGENTS.md** category (section 6). The sampled direction/related endpoints differ from those recorded endpoints; both are retained and flagged for verification (see section 5).

## 5. Conflicts and discrepancies

### 5.1 Primary blue — explicit unresolved conflict

| Evidence category | Name/value | Status |
| --- | --- | --- |
| Previously recorded in AGENTS.md | `Primary 3` = `#2D60FF` | Retained unchanged |
| Sampled color from export (2026-12-30) | Saturated primary blue `#1814F3` (related pixels `#1A16F3`) | Retained as sample |
| Conflict status | **CONFLICT — unresolved** | The PNG sample does not match the recorded `#2D60FF`; do not silently choose one. Official Figma value remains **Unknown/unverified**. |

### 5.2 Gradient comparison — flagged for verification

| Evidence category | Value | Status |
| --- | --- | --- |
| Previously recorded in AGENTS.md | Gradient `#4C49ED → #0A06F4` | Retained unchanged; scope previously limited to Main Dashboard record |
| Sampled color from export (2026-12-30) | Card blue moves roughly `#4B48ED → #1814F3` | Not a full gradient definition; sampled observation |
| Comparison status | **Difference flagged** | Both retained; PNG sampling cannot confirm the official gradient definition or whether differences come from card variants/rendering. Official value remains **Unknown/unverified**. |

### 5.3 Supported/non-conflicting checks

- Desktop `1440` width, sidebar `250`, header `100`, padding `40`, content `1110` measured from export support the previously recorded desktop shell references. They remain separate evidence categories.
- Desktop large-card radius appears about `25` px — **Inference from export**, consistent with the previously recorded reference.
- Mobile large-card radius appears about `15–20` px — **Inference from export**, smaller than the recorded desktop reference; this is a breakpoint difference, not a takeover of the recorded desktop value.
- `#F5F7FA`, `#FFFFFF`, `#343C6A`, `#232323`, `#718EBF`, `#16DBCC`, `#41D4A8`, `#FF4B4A`, `#FE5C73`, `#E6EFF5`, `#DFEAF2` sampled values match prior reference/observed values where applicable; they are still independent samples, not official tokens.

## 6. Typography — Inference from export

All font-size ranges below are **Inference from export**. Font family, exact weights, line heights, letter spacing, and responsive type rules cannot be proven from PNGs and remain **Unknown/unverified**; `Inter` remains a **Previously recorded in AGENTS.md** reference only.

| Viewport | Inferred sizes |
| --- | --- |
| Desktop | Hierarchy consistent with recorded `28/22/16` px styles; labels/dates/table headers about `14–16` px; chart labels about `12–14` px; bank-card micro-labels about `11–12` px — **Inference from export** |
| Tablet | Titles about `26–28` px; section headings about `20–22` px; body/table/form text about `14–16` px; secondary/chart text about `12–14` px — **Inference from export** |
| Mobile | Title about `20` px; section headings about `16–18` px; primary row titles about `14–16` px; body/form labels about `13–14` px; secondary text about `12–13` px; chart labels about `11–12` px — **Inference from export** |

## 7. Previous AGENTS.md references — separate, not overwritten

These values are **Previously recorded in AGENTS.md** lines 113–147 and are not replaced by export measurements/samples. Export corroboration/conflicts are noted separately in sections 3–5.

### Shell dimensions

| Element | Prior reference value | Evidence |
| --- | --- | --- |
| Reference desktop frame | `1440` px wide | Previously recorded in AGENTS.md; corroborated by measured desktop width |
| Sidebar | `250` px | Previously recorded in AGENTS.md; corroborated by measurement |
| Header | `100` px tall | Previously recorded in AGENTS.md; corroborated by measurement |
| Main content padding | `40` px | Previously recorded in AGENTS.md; corroborated by measurement |
| Main content area | `1110` px grid | Previously recorded in AGENTS.md; corroborated by measurement |
| Main content background | `#F5F7FA` | Previously recorded in AGENTS.md; sampled value matches |

### Named colors

| Figma style name in prior record | Prior value | Evidence |
| --- | --- | --- |
| Primary 2 | `#343C6A` | Previously recorded in AGENTS.md |
| Primary 3 | `#2D60FF` | Previously recorded in AGENTS.md — **CONFLICT with sampled `#1814F3`/`#1A16F3`; retained** |
| Secondery (prior spelling) | `#FE5C73` | Previously recorded in AGENTS.md |
| text\|dark | `#4F4F4F` | Previously recorded in AGENTS.md |
| icon\|light | `#EFF3F9` | Previously recorded in AGENTS.md |

### Other colors observed in the prior Main Dashboard record

`#718EBF`, `#232323`, `#FFFFFF`, `#F3F3F5`, `#E6EFF5`, `#DFEAF2`, `#16DBCC`, `#41D4A8`, `#FF4B4A`, and blue gradient `#4C49ED → #0A06F4` — Previously recorded in AGENTS.md lines 132–133. No mapping to Morning/Afternoon/Night themes is confirmed.

### Typography

| Prior style name | Prior family | Size | Weight | Evidence |
| --- | --- | --- | --- | --- |
| Heading one | Inter | `28px` | `600` SemiBold | Previously recorded in AGENTS.md |
| Heading two | Inter | `22px` | `600` SemiBold | Previously recorded in AGENTS.md |
| Heading three | Inter | `18px` | `500` Medium | Previously recorded in AGENTS.md |
| Body one | Inter | `16px` | `400` Regular | Previously recorded in AGENTS.md |
| Body two | Inter | `15px` | `400` Regular | Previously recorded in AGENTS.md |

Prior output note: `lineHeight: 100`, `letterSpacing: 0`; CSS equivalent is **Unknown/unverified**. Existing `src/app/layout.tsx` loads `Geist`/`Geist_Mono` for Latin only; Persian/RTL font remains **undecided** (no PRD).

### Shape and shadow

| Finding | Prior value | Evidence |
| --- | --- | --- |
| Shadow 1 | Color `#E7E4E8CC`, offset `(4, 4)`, blur `18`, spread `-2` | Previously recorded in AGENTS.md |
| Card radius | `25px` observed | Previously recorded in AGENTS.md; export corner-profile inference about `25` px desktop is consistent |
| Capsule radius | `30px` observed | Previously recorded in AGENTS.md; generalization not confirmed |

## 8. Product theme requirements (not Figma token values)

From `AGENTS.md` product requirements (lines 160–175), not from Figma:

- Required product themes: **Morning**, **Afternoon**, **Night**, and **Automatic**.
- Automatic local-time ranges are **Unknown/unverified / undecided** (no PRD).
- Morning/Afternoon/Night visual palettes and semantic token sets are **Unknown/unverified**.
- Theme persistence mechanism (e.g., `localStorage` vs cookie) and SSR/FOUC strategy are **undecided**.
- Theme changes must be immediate without refresh and avoid FOUC/hydration mismatch.
- All colors, fonts, sizes, spacing, radii, shadows, and z-indexes must eventually become semantic tokens in a central layer; raw palette values belong only in token definitions.

## 9. Remaining token unknowns

- Official Figma variables/styles/tokens and variable modes.
- Auto Layout rules, constraints, CSS breakpoints/ranges, intermediate-width behavior.
- Exact font family/weights/line heights/letter spacing and Persian/RTL typography.
- Full gradient definitions, shadow values beyond prior record, border/effect details, chart/status token semantics.
- Component-specific token usage and theme palettes.
- Resolved decision for the primary-blue conflict (`#2D60FF` recorded vs `#1814F3` sampled) and official confirmation of card gradient endpoints.
- Machine-readable companion `design-tokens.json` records prior references, export-derived sections, and conflicts separately; no official/invented token values are added.
