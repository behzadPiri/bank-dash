# Figma Gaps, conflicts, and Open Decisions

**Correction date:** 2026-12-30  
**Status:** **Export-derived geometry is measured and flat colors are sampled as implementation references. Official Figma tokens/variables/styles, Auto Layout rules, component variants, missing screens/states, and all product/architecture decisions remain unknown or unapproved.** No proposal is decided.

> **Evidence labels:**
> - **Visually confirmed (guide inspection, 2026-12-29):** identity/structure/visible content only.
> - **Measured from export (2026-12-30):** dimensions from the 30 frame PNGs (desktop 2x, tablet 2x, mobile 3x).
> - **Sampled color from export (2026-12-30):** flat-area pixel samples; implementation references, not official tokens.
> - **Inference from export:** inferred typography/radii/behavior from pixels.
> - **Observed in export (2026-12-30):** content/layout observations including inconsistencies and template risks.
> - **Previously recorded in AGENTS.md:** prior category retained separately.
> - **Unknown/unverified:** official tokens, missing states/screens, and unconfirmed behavior.
> - **Proposal:** unapproved suggestion.

## 1. Resolved evidence state (not open gaps)

| Item | Current evidence | Label |
| --- | --- | --- |
| `Hello` page | Template cover only; not a product screen | Visually confirmed (guide inspection, 2026-12-29) |
| `Design` page | 10 screens × 3 breakpoint groups = 30 frames | Visually confirmed (guide inspection, 2026-12-29) |
| Frame export dimensions | Desktop 10 PNGs 2880 px wide (1440 @2x); Tablet 10 PNGs 2048 px (1024 @2x); Mobile 10 PNGs 1125 px (375 @3x); all logical heights recorded | Measured from export (2026-12-30) |
| Desktop layout geometry | Sidebar 250, header 100, padding 40, content 1110, dominant gap 30; recurring grids and component sizes measured | Measured from export (2026-12-30) |
| Tablet layout geometry | Sidebar ~230, header ~85–90, padding ~25–26, inner content ~743, gaps ~24–26; compressed desktop layout | Measured from export (2026-12-30) |
| Mobile layout geometry | Shell hamburger/title/avatar/search; avatar 35, padding 25, content 325, search ~325×40; settings card 325 with ~20 inner padding; exceptions and peeking rows | Measured from export (2026-12-30); peeking scroll behavior Inference from export |
| Flat colors | Page/surface/text/semantic colors and icon tints sampled; see conflicts below | Sampled color from export (2026-12-30) |
| Settings frames | Setting Page 1/2/3 are three tabs of one Settings screen: Edit Profile, Preference, Security | Visually confirmed (guide inspection, 2026-12-29) |
| Services purpose | Bank-services catalog with `Bank Services List` and `View Details`; no service-detail frame | Visually confirmed (guide inspection, 2026-12-29) |
| My Privileges | Sidebar contains item; dedicated frame missing — known gap | Visually confirmed (guide inspection, 2026-12-29) |
| Opened mobile menu | No opened hamburger menu frame — known gap | Visually confirmed (guide inspection, 2026-12-29) |

## 2. Open gaps and unknown items

| # | Gap/unknown | Detail | Status/evidence |
| --- | --- | --- | --- |
| 1 | **Official Figma tokens/variables/styles** | Official variables, collections/modes, text/color/effect/grid styles remain unretrieved; measured/sampled export data are provisional implementation references only, not official tokens. Font family/exact weights/line heights/letter spacing, full gradients, and official shadows also remain unverified. | **Unknown/unverified** |
| 2 | **Auto Layout rules** | Auto Layout behavior, constraints, resize rules, CSS breakpoints/intermediate widths not available from PNGs. | **Unknown/unverified** |
| 3 | **Component variants** | Component sets, variants, properties, instance structure, component-specific tokens not available. | **Unknown/unverified** |
| 4 | **`My Privileges` screen** | Dedicated frame and content missing; sidebar item exists. | Known gap — Visually confirmed (guide inspection, 2026-12-29) |
| 5 | **Service-detail screen** | `View Details` actions exist; no detail screen/frame/destination/behavior. | Known gap — Visually confirmed (guide inspection, 2026-12-29) |
| 6 | **Opened mobile menu** | No opened hamburger menu frame; menu layout/items/behavior not designed. | Known gap / not designed — Visually confirmed (guide inspection, 2026-12-29) |
| 7 | **Hover / focus / pressed / disabled states** | Not seen/designed in frames. | Unknown/not designed — Visually confirmed (guide inspection, 2026-12-29) |
| 8 | **Loading / empty / error / success states** | Not seen/designed in frames. | Unknown/not designed |
| 9 | **Form validation and submission states** | Validation, errors, disabled, submitting, success, upload/password behavior not designed. | Unknown/not designed; form errors absent Visually confirmed (guide inspection, 2026-12-29) |
| 10 | **Open dropdowns, date pickers, modals, tooltips** | Not seen/designed in frames. | Unknown/not designed; open dropdowns/modals/tooltips absent Visually confirmed (guide inspection, 2026-12-29) |
| 11 | **Chart interactions** | Tooltips, filters, legends interactivity, datasets not designed/specified. | Unknown/not designed; tooltips absent Visually confirmed (guide inspection, 2026-12-29) |
| 12 | **Search, notification, and profile panels** | Not seen in frames; content and behavior unknown. | Unknown/unverified |
| 13 | **RTL and localization behavior** | RTL layout, Persian typography, RTL charts/tables, locale formatting behavior not represented in supplied findings/exports. | Unknown/unverified |
| 14 | **Unapproved decisions** | Routes, architecture/MVVM, themes, and i18n remain open/unapproved (section 4). | **Unapproved — none decided** |

## 3. Conflicts, discrepancies, and observed inconsistencies

### 3.1 Primary blue — unresolved conflict

| Evidence category | Value/name | Status |
| --- | --- | --- |
| Previously recorded in AGENTS.md | `Primary 3` = `#2D60FF` | Retained unchanged |
| Sampled color from export (2026-12-30) | Saturated primary blue `#1814F3` (related pixels `#1A16F3`) | Retained as sample |
| Conflict | **CONFLICT — unresolved** | PNG sample does not match recorded `#2D60FF`; both retained; do not silently choose one; official Figma value **Unknown/unverified**. |

### 3.2 Bank-card gradient — flagged difference

| Evidence category | Value | Status |
| --- | --- | --- |
| Previously recorded in AGENTS.md | `#4C49ED → #0A06F4` | Retained in prior category; prior Main Dashboard record only |
| Sampled color from export (2026-12-30) | Desktop/mobile card blue moves roughly `#4B48ED → #1814F3` | Not a full gradient definition |
| Difference | **Flagged for verification** | Samples differ from recorded endpoints; both retained; official gradient **Unknown/unverified**. |

### 3.3 Observed layout/content inconsistencies (not decided rules)

- **Mobile background inconsistency:** Dashboard content sits on white without large section cards; other screens use pale gray background with white cards/rows — **Observed in export (2026-12-30)**; not a decided product rule.
- **Mobile radius difference:** Large-card radius appears about `15–20` px on mobile — **Inference from export**, smaller than the previously recorded desktop `25` px reference; desktop export corner profile appears about `25` px — **Inference from export**. Not a conflict with the recorded desktop reference; responsive rule undecided.
- **Tablet overflow risk:** Truncation/overflow is already visible at `1024` px in dashboard transaction titles, tables, service rows, summary cards, and card list — **Observed in export (2026-12-30)**; Persian/RTL and larger currency values increase risk.
- **Template/content risks:** `"Dipost"`, `"Envestment Value"`, `"Namain Card"`, `"Change Pic Code"`, `"digita currency"`, Lorem Ipsum service metadata, repeated placeholder data, mismatched chart legends, malformed Loans total, unexplained blue outline button in some lists (**possible hover/highlight — Inference from export**), and negative Investments return shown in green in one place — all **Observed in export (2026-12-30)** content risks, not product copy.
- **Gradient use:** Bank cards use gradients rather than a flat color — **Observed in export (2026-12-30)**; flat samples are not gradient definitions.

## 4. Unapproved decisions (all still open)

No option below is decided. None may be treated as approved by visual inspection, export measurement/sampling, or prior `AGENTS.md` proposals.

### 4.1 Routes

**Status: Proposal only — unapproved.** No route is decided and no screens/pages exist.

Settings is one screen with three tabs (`Edit Profile`, `Preference`, `Security`) — Visually confirmed (guide inspection, 2026-12-29); do not split into three independent routes/screens without explicit product decision.

| Screen (visually confirmed identity) | Proposed route | Proposed tab/state handling | Status |
| --- | --- | --- | --- |
| Main Dashboard | `/` | None proposed | Proposal — unapproved |
| Transaction | `/transactions` | None proposed | Proposal — unapproved |
| Accounts | `/accounts` | None proposed | Proposal — unapproved |
| Investments | `/investments` | None proposed | Proposal — unapproved |
| Credit Cards | `/credit-cards` | None proposed | Proposal — unapproved |
| Loans | `/loans` | None proposed | Proposal — unapproved |
| Services | `/services` | Service-detail route cannot be mapped because no detail frame exists | Proposal — unapproved |
| Settings (one screen) | `/settings` | Tabs `Edit Profile`, `Preference`, `Security`; exact URL representation (query/hash/local state) undecided | Proposal — unapproved |

Notes:

- Proposed route names are illustrative and not derived from approved IA.
- No route proposed for `My Privileges` (frame missing) or service-detail (frame missing).
- Tab-to-page numbering mapping remains an **Inference from export**/prior labels.
- Mobile menu destinations/items undefined because opened menu frame missing.

### 4.2 Architecture and MVVM

**Status: Open / unapproved.**

- Target folder structure in `AGENTS.md` section 2 is explicitly **proposed** and not created.
- Whether to use MVVM-style presentation, hooks/store boundaries, or another architecture is **undecided/unapproved**.
- Component granularity, data-fetching, state management, forms, chart library, i18n library, and theme mechanism remain **unapproved**.
- Server/Client Component split, caching/Suspense patterns require Next.js 16 docs when implementation is approved; details remain **open**.

### 4.3 Themes

**Status: Open / unapproved.**

- Required product themes per `AGENTS.md`: Morning, Afternoon, Night, Automatic; visual palettes/token sets are **Unknown/unverified** and not part of supplied export findings.
- Automatic local-time ranges are **undecided** (no PRD).
- Persistence mechanism (e.g., `localStorage` vs cookie) and SSR/FOUC strategy are **undecided**.
- When Automatic updates across time boundaries is **undecided**.
- No semantic theme tokens created; prior light references do not define three themes.

### 4.4 Internationalization (i18n) and RTL/LTR

**Status: Open / unapproved.**

- Required languages per `AGENTS.md`: Persian (RTL) and English (LTR); RTL/localization behavior is **Unknown/unverified** in supplied findings/exports.
- Persian/RTL font family/typography **undecided**.
- i18n library/strategy, dictionary structure, locale detection/default locale, URL handling, persistence **undecided**.
- Exact translated copy, number/currency/date formatting conventions, RTL chart/table behavior **undecided**.
- Whether language/direction switching uses client state, cookies, or routes **unapproved**.
- No UI strings implemented/approved.

## 5. Proposed reusable component candidates (unapproved)

These are **Proposal** candidates based on visible/measured patterns; no formal Figma component inventory exists.

| Candidate | Basis | Status |
| --- | --- | --- |
| App shell | Desktop/tablet sidebar+header; mobile hamburger/title/avatar/search | Proposal — unapproved |
| Section heading with optional action | Visible repeated layout pattern | Proposal — unapproved |
| Summary metric card | Accounts, Investments, Loans summary cards | Proposal — unapproved |
| Bank card variants | Visible bank cards; gradients sampled not fully defined | Proposal — unapproved |
| White rounded card | White surfaces/cards; radii inference | Proposal — unapproved |
| Icon list row | List rows with icons | Proposal — unapproved |
| Data table, underline tabs, pagination | Transaction, Loans, Settings patterns | Proposal — unapproved |
| Label-above-input field, primary button, outline pill button, switch | Forms/controls across screens | Proposal — unapproved |
| Chart card | Bar, donut, line chart patterns | Proposal — unapproved |
| Avatar/person item | Header avatar, profile photo, person items | Proposal — unapproved |
| Settings tab panel | One Settings screen with three tabs | Proposal — unapproved |
| Mobile peeking horizontal row | Bank cards, Loans metrics, Services featured cards; scroll behavior inference | Proposal — unapproved |
| Service-detail screen | Only if `View Details` navigates; no frame exists | Proposal/product decision — unapproved |

## 6. Decision tracker

| Decision area | Status | Approved choice |
| --- | --- | --- |
| Official Figma tokens/variables/styles | Unknown | None |
| Auto Layout rules / component variants | Unknown | None |
| `My Privileges` frame | Missing | None |
| Opened mobile menu | Missing / not designed | None |
| Interaction/form/chart states and panels | Missing / not designed | None |
| Service-detail screen | Missing | None |
| Primary-blue conflict / gradient endpoints | Unresolved / flagged | None |
| Routes and IA | Open — proposals unapproved | None |
| Architecture and MVVM | Open — unapproved | None |
| Themes (Morning/Afternoon/Night/Automatic) | Open — unapproved | None |
| i18n, RTL/LTR, Persian font | Open — unapproved | None |
| Mobile background/radius responsive rules | Observed inconsistency / unapproved | None |

## 7. Implementation block status

- Documentation-only stage: no application code, routes, components, token files, packages, or config created/changed.
- Measured/sampled export references can guide provisional exploration but **must not be treated as official tokens** or as approved final design values.
- No UI implementation should be declared final while official tokens/variables/styles, Auto Layout/component metadata, missing screens/states, conflicts, and unapproved decisions remain unresolved.
- **No unapproved proposal in this document is decided.**
