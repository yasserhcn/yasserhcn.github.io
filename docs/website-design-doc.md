# Personal Website — Design & Requirements

**Status:** Ready for implementation  
**Version:** 1.0  
**Date:** 2026-11-15  
**Related:** `docs/design-brainstorm.md` (decision history)

---

## 1. Summary

A single-page personal website for an AI engineer with a long-standing interest in aerospace. The site is aimed primarily at corporate recruiters and secondarily at technical peers. It presents identity, current status, contact details, a résumé, three featured projects, professional and educational history, community involvement, and a capability map.

The visual concept is a subtle, front-facing grid that behaves like a fabric: it bends under the cursor and seats a small number of surfaces, without ever competing with the content. The aerospace reference is carried by structure — field labels, status tags, thin rules, document layouts, block diagrams — not by decorative props.

The site must feel technical and considered, but remain quiet enough for a recruiter. A more expressive personal site is being built separately; this one is the professional baseline.

---

## 2. Goals

1. A recruiter should understand who the person is, what they do, where they work, and how to contact them within the first two viewports.
2. The résumé should be findable and unambiguous.
3. Three featured projects should be readable without leaving the page.
4. Experience, education, and community involvement should be scannable at a glance.
5. The capability map should communicate both what the person can do and where each capability came from.
6. The background should feel alive only when the cursor moves; it must never make text harder to read.
7. The site should feel like an aerospace-oriented office, but outsiders should simply read it as a precise, technical portfolio.

### Success criteria

- The first viewport contains name, role, one-line positioning, current status, contact links, and résumé.
- All five sections are reachable from the right rail and by native scrolling.
- No text depends on animation, color alone, or hover.
- The page holds 60fps on a mid-range laptop during pointer movement.
- The site is fully usable with a keyboard and with `prefers-reduced-motion`.
- The layout works at 360px width without horizontal scrolling.

---

## 3. Audience and tone

**Primary:** corporate recruiters and hiring managers, often scanning on a laptop in under a minute.  
**Secondary:** engineers and aerospace people who may recognize the structural references.

Tone:

- Direct, understated, specific.
- Every piece of text must be informational. No filler copy, fake telemetry, fake form numbers, or decorative labels.
- Confidence through restraint. No "space enthusiast" clichés, no mission-control cosplay.
- The aerospace layer is a second read, not a prerequisite for understanding the page.

---

## 4. Scope and non-goals

### In scope for v1

- Single landing page with five sections: Index, Designed Systems, Service Record, Capability Map, Contact.
- Fabric background with pointer warp, card dimple, static stars, and tunable constants.
- Right-side section rail complementary to the native scrollbar.
- Three featured projects with a strip rack and a detail panel.
- Three-track service record with a shared vertical time axis.
- Inverted-tree capability map with provenance marks.
- Contact block styled as a technical printout.
- Responsive desktop, tablet, and mobile layouts.
- Reduced-motion and no-WebGL fallbacks.
- Placeholder content plus a typed content schema.

### Out of scope for v1

- Blog or Writing section. Add only when a first post exists. It becomes section 06 and Contact moves to 07.
- Motion motes and section-entry ripples. Code hooks may be reserved, but no implementation in this version.
- Photographs of the person. The site must not include faces.
- Stock imagery, decorative illustrations, or generated art unrelated to the work.
- Light theme or theme toggle. Dark only.
- Footer.
- Full-screen scroll snapping, scroll hijacking, or scroll locking.
- Custom scrollbar replacement. The native scrollbar remains authoritative.
- Node-map or hybrid capability graphs with skill-level edges.
- Scatter plots with confidence or proficiency axes.
- Percentages, progress bars, or proficiency scores.
- Themed résumé labels such as "dossier" or "crew file."
- "Details available on request" copy.
- Published research section.

---

## 5. Design principles

1. **Content first, texture second.** The fabric is background; it must never reduce legibility.
2. **Consistent asymmetry.** Content is left, supporting material is right. Sections vary in whether a support column exists, not in which side it sits on.
3. **Theme through grammar.** Monospace labels, thin rules, status tags, revision dates, field structures, and block diagrams carry the aerospace reference.
4. **One signature surface.** The fabric seats a small number of surfaces, not every card.
5. **Native behavior wins.** Native scrollbar, native anchors, native keyboard behavior. Custom controls are complementary.
6. **No false precision.** Real dates, real metrics, real statuses. No invented T+ values, coordinates, page numbers, or confidence scores.
7. **Motion is a response, not an ambient loop.** The grid moves under the pointer and when a surface seats. Nothing idles except static stars.
8. **Every state has a fallback.** Reduced motion, no WebGL, no JavaScript, and touch input must all remain usable.

---

## 6. Information architecture

| Slot | Title | Purpose | Primary artifact |
|---|---|---|---|
| 01 | Index | Identity, positioning, current status, contact, résumé | Business-card layout |
| 02 | Designed Systems | Three featured projects plus archive | Strip rack + detail panel |
| 03 | Service Record | Professional experience, education, community | Three vertical timelines |
| 04 | Capability Map | Capabilities and provenance | Inverted tree with cross-cutting band |
| 05 | Contact | Contact details and résumé | Technical printout |
| future 06 | Writing | Blog entries | Not built until first post |

Section titles are final. "Index" is intentional: neutral, works as a card index, and avoids "hero" or "about me."

---

## 7. Global layout

### Desktop

- Max content width: 1360px.
- 12-column grid, 24px gutters.
- Outer page padding: 48px on large screens, 40px on standard desktop.
- Main content: columns 1–7.
- Gutter: column 8.
- Supporting content: columns 9–12.
- Section rail sits outside the grid, near the native scrollbar.
- No fixed header, no wordmark bar. The hero name is the identity; the rail is the navigation.

```
│←────────────── 12 columns, max 1360 ──────────────→│   rail
┌───────────────────────────────────────────────────┐   ● 01 Index
│ 1 2 3 4 5 6 7 │ 8 │ 9 10 11 12                    │   ○ 02 Designed Systems
│                                                   │   ○ 03 Service Record
│                    content                        │   ○ 04 Capability Map
│                                                   │   ○ 05 Contact
└───────────────────────────────────────────────────┘
```

The rule is not "every section is two columns." It is "content is left; supporting material is right." Sections 03 and 04 run full width. Section 02 uses a 5/6 split. Section 05 is a narrow document column with intentional empty space.

### Breakpoints

| Name | Width | Layout |
|---|---|---|
| Mobile | < 720px | Single column, 20px padding, rail removed, sticky section label |
| Tablet | 720–1023px | Single or two-column depending on section, 32px padding, rail removed |
| Desktop | 1024–1439px | 12-column grid, rail visible |
| Wide | ≥ 1440px | Same grid, centered, max 1360px |

### Section rhythm

- Sections are separated by generous vertical space, not by full-height panels.
- No uniform `100vh` section heights; content determines height.
- Section headers share one structure: index, title, optional one-line framing.
- No footer. The page ends after Contact.

---

## 8. Navigation and scrolling

### Native scrollbar

- Retain the native scrollbar.
- Style it thin and dark with `scrollbar-width` and `scrollbar-color` so it harmonizes with the rail.
- Reserve its space with `scrollbar-gutter: stable` so layout does not shift.
- Do not replace it with a custom draggable scrollbar.

### Right rail

- Visible on desktop and wide screens only.
- Position: outside the content grid, approximately 12–16px inward from the native scrollbar.
- Contains one tick per section, positioned at the section's scroll fraction.
- Ticks are buttons with accessible labels.
- Active tick is longer and uses the accent color.
- Only the active section label is visible by default. Other labels appear on hover or keyboard focus.
- No progress line. The native thumb already communicates progress.
- Clicking a tick smooth-scrolls to the section.
- Rail is not a progress meter, not draggable, and not a scroll replacement.

### Scroll behavior

- No snapping, no scroll lock, and no scroll hijacking.
- Native momentum scrolling is preserved.
- Click-to-section uses a 600–800ms ease-in-out scroll.
- The animation cancels immediately on wheel, touch, keydown, or pointer input.
- With reduced motion, the jump is instant.
- Update the URL hash with history replacement so the back button is not polluted.
- Move focus to the target section heading after arrival for screen-reader users.
- Anchor links work without JavaScript.

### Mobile

- No rail.
- A small sticky label (`02 / Designed Systems`) appears in the top-left corner while scrolling.
- The label updates with the active section.
- No top progress hairline.
- Tapping the label is not required to navigate; it is orientation, not a menu.

---

## 9. Fabric background

### Concept

A front-facing sheet of fine graph paper on a dark grey field. The grid should read as texture at first glance, not as a literal notebook. The pointer is a small mass that bends the sheet; one or two surfaces seat into it with a shallow dimple and contact shadow. The effect is visible when you look for it and invisible when you are reading.

The fabric is not a 3D scene, not a floor perspective, and not a starfield. It is a flat sheet with local deformation.

### Composition

1. Full-screen fixed WebGL canvas behind all content.
2. Fine grid plus major grid lines.
3. Soft vignette and film grain.
4. Static sparse stars behind the grid.
5. Pointer warp, damped.
6. Shallow dimple beneath registered seated surfaces.
7. Optional future layers: drifting motes and section-entry ripple. Not implemented in v1.

### Defaults

| Parameter | Default | Range | Notes |
|---|---|---|---|
| Background | `#0a0b0d` | — | Dark grey, not pure black |
| Minor cell size | 48px | 24–96 | |
| Minor line opacity | 0.05 | 0.02–0.12 | |
| Major grid interval | every 5 cells | 0 or 3–10 | 0 disables |
| Major line opacity | 0.09 | 0.04–0.16 | |
| Line width | 1px | 0.5–2 | |
| Grain | 0.02 | 0–0.05 | Kills banding |
| Vignette | 0.5 | 0–1 | Fades grid at edges |
| Pointer radius | 180px | 80–400 | |
| Pointer strength | 16px | 0–60 | Maximum displacement |
| Pointer falloff | 2.0 | 1–4 | Higher is tighter |
| Pointer ease | 0.08 | 0.02–0.2 | Per-frame follow |
| Scroll parallax | 4px | 0–12 | |
| Card dimple enabled | true | — | |
| Dimple depth | 4px | 0–12 | Keep shallow |
| Dimple softness | 24px | 8–64 | Rounded-rect SDF |
| Contact shadow | 0.25 | 0–0.5 | |
| Stars enabled | true | — | |
| Star count | 60 | 0–200 | Static, no twinkle |
| Star opacity | 0.35 | 0–0.8 | |
| Star parallax | 6px | 0–20 | |

All values are constants in code. None are exposed to visitors.

### Seated surfaces

- The dimple is opt-in per surface, not automatic for every card.
- v1 applies it to the project detail panel and the contact printout.
- At most one seated surface is visible per viewport.
- The grid is fully occluded beneath the surface itself. The dimple is visible only around the edges.
- A soft contact shadow and slight local darkening seat the surface.
- Text is never placed over a deformed grid area.

### Pointer behavior

- Pointer position is converted to normalized coordinates and damped.
- The deformation is a smooth radial well with a capped depth.
- No trails, no rings, no particles, no glow.
- On touch devices there is no pointer mass. The sheet remains static except for scroll parallax and the seated surfaces.

### Deferred motion layers

The following are explicitly not built in v1, but the design leaves room for them:

- **Motion motes:** 8–12 tiny points drifting along grid lines, deflected near the cursor.
- **Section ripple:** a single 600–900ms ripple from a newly active section edge.

Both are reserved as future experiments. They must remain off by default even if added later, and must respect reduced motion. No code is required for them in v1.

### Tuning

- A development-only tuning panel is available behind a query flag or keyboard shortcut.
- It exposes the parameters above and updates the shader live.
- Values persist to local storage.
- A "copy config" action exports the current values so they can be frozen back into the constants module.
- The panel is excluded from production builds.

### Reduced motion

- Pointer warp disabled.
- Dimple animation disabled; the seated surface remains flat.
- No parallax.
- Stars remain static.
- Grid remains visible and static.

### No-WebGL fallback

- If WebGL is unavailable or context creation fails, render a static CSS grid using the same colors and approximate spacing.
- Content, navigation, and layout are unaffected.
- No error message is shown to the visitor.

### Performance

- One canvas, no 3D scene graph.
- Device pixel ratio capped at 1.5.
- Render loop pauses when the tab is hidden.
- Avoid layout reads per frame except for the registered seated-surface rectangles.
- Target 60fps on desktop; acceptable degradation on low-end mobile.
- No Three.js or React Three Fiber dependency is required for this design. Remove the old galaxy scene if it is not reused.

---

## 10. Visual system

### Typography

- **Sans:** Inter. Used for names, headings, body copy, and UI.
- **Mono:** IBM Plex Mono. Used for labels, dates, IDs, status tags, figure captions, revision metadata, and rail labels.
- Self-host both fonts (local WOFF2 or a package) to avoid runtime third-party requests.
- Fallback stacks: system sans for Inter; `ui-monospace`, `SFMono-Regular`, `Menlo`, monospace for IBM Plex Mono.

| Role | Size | Weight | Notes |
|---|---|---|---|
| Name | clamp(56px, 8vw, 96px) | 500–600 | Tight tracking |
| Section title | 36–44px | 500 | |
| Subheading | 20–24px | 500 | |
| Body | 17–18px | 400 | 1.6 line height |
| Small body | 15–16px | 400 | |
| Mono label | 11–12px | 400/500 | Uppercase, 0.08em tracking |
| Figure caption | 11px | 400 | Mono |
| Rail label | 11px | 400 | Mono |

### Color

| Token | Value | Use |
|---|---|---|
| `--bg` | `#0a0b0d` | Page background |
| `--surface` | `#14161a` | Strips, document panels |
| `--surface-raised` | `#191c21` | Selected strip, hover state |
| `--ink` | `#e7e9ec` | Primary text |
| `--muted` | `#8b929c` | Secondary text |
| `--faint` | `#5b616b` | Metadata, captions |
| `--line` | `#2a2e34` | Rules and borders |
| `--accent` | `#d9a05b` | Work track, links, active states |
| `--steel` | `#7f9bb8` | Education track |
| `--community` | `#9aa0a6` | Community track, neutral and dashed |

Rules:

- One accent for interactive states. Do not introduce a second interactive color.
- Lane colors are desaturated and always paired with text labels. Color is never the only carrier.
- Community uses a neutral line with a dashed edge rather than a third hue.
- No gradients except a subtle scrim behind text if needed for contrast.
- No colored body text.

### Surfaces and rules

- Thin 1px rules at `--line`.
- Corner radius: 2px maximum on surfaces; most elements are square.
- No heavy shadows. Only the contact shadow under seated surfaces.
- No glassmorphism, no frosted cards, no glow.
- Icons: line icons only, 14–16px, for external links and the résumé document. No decorative icon sets.

### Content scrim

A subtle left-to-right scrim darkens the content side of the page so text contrast does not depend on the grid. The grid remains more visible on the supporting side.

---

## 11. Section specifications

### 11.1 — 01 Index

**Purpose:** business card. A visitor who never scrolls should still know who this is and how to reach them.

**Layout**

- Content left, columns 1–7.
- Status block right, columns 9–12.

**Content left**

- Eyebrow, mono: `AI ENGINEER — ML SYSTEMS`.
- Name: large, the dominant element on the page.
- One sentence: what the person does, with the aerospace interest implied or stated plainly.
- No project links. Project discovery belongs below the fold.
- No hero image or portrait.

**Status block right**

Ruled rows with mono keys and regular values:

- `CURRENT` — role and organization.
- `FOCUS` — one line.
- `STATUS` — location, timezone, availability.
- `EMAIL` — mailto link.
- `GITHUB` — external link.
- `LINKEDIN` — external link.
- `RÉSUMÉ` — literal label, `PDF` tag, document icon, external link.

The résumé row is the strongest call to action in the hero. It must be obvious without being generic.

**Hint below**

- A single thin vertical line continues from the hero through the fold.
- It has a slow, low-amplitude pulse.
- No text, no chevron, no "scroll down."
- Reduced motion: static line.

**Mobile**

- Name, sentence, then status block stacked beneath.
- Résumé row remains visible without scrolling past the hero.
- No rail.

---

### 11.2 — 02 Designed Systems

**Purpose:** show three strong projects without forcing a click-through, and keep the rest available without clutter.

**Layout**

- Section header spans columns 1–7.
- Strip rack: columns 1–5.
- Detail panel: columns 7–12.
- Archive below the split.

**Strip rack**

Three featured strips, stacked vertically with small gaps. Each strip is a matte dark surface (`--surface`), with a 1px top highlight and monospace fields.

Fields:

- Project ID: `PRJ-01`, `PRJ-02`, `PRJ-03`.
- Name, dominant.
- Year.
- Status: `INTERNAL`, `OPEN SOURCE`, `PERSONAL`, or `PROTOTYPE`.
- Stack: two or three items.
- A link/arrow for public projects.

States:

- Default: neutral surface.
- Hover: slight lift and brighter surface.
- Selected: accent left edge, 1px lift, brighter top highlight.
- Focus: visible keyboard ring; same as selected styling plus outline.

No rotation, no torn edges, no paper texture, no pins, no tape. The physical cue comes from proportions and field structure.

**Detail panel**

Order:

1. Header: ID, name, status, year.
2. Purpose: one or two sentences.
3. Hero figure: `FIG. 01`, full panel width, 16:10 or 4:3.
4. Goals achieved: two or three bullets, with real metrics only when shareable.
5. Figure grid: optional 2×2 tiles, each with caption. Omit entirely if only one figure exists.
6. Decisions and challenges: two short blocks.
7. Stack tags and links.

For internal projects:

- Show purpose, goals, stack, and a generic descriptive diagram.
- Omit the figure grid if assets are not shareable.
- Do not add a restriction banner.
- Do not use "details available on request."

No internal scrolling. The panel grows with the page. Transition between projects is a 150ms crossfade; reduced motion is instant.

**Archive**

- A plain list below the split: year, name, status, one line.
- Items link out when public.
- Archive items do not populate the detail panel.
- Six to ten entries maximum in v1.

**Interaction**

- Desktop: strips behave as a tab list; detail panel is the tab panel. Arrow keys move selection; Enter/Space activates.
- Mobile: strips become an accordion; the selected project expands beneath its strip. One project open at a time.
- First project selected by default.
- Selection updates the hash, e.g. `#prj-01`, for deep linking.
- On load, the hash selects the matching project if present.
- No hover-only information.

**Content placeholders**

- `[Project 01]`, `[Project 02]`, `[Project 03]`.
- `[One-line purpose]`.
- `[Goal with measurable outcome]`.
- `[Descriptive diagram]`.

---

### 11.3 — 03 Service Record

**Purpose:** show professional experience, education, and community involvement on a shared time axis so overlap is visible.

**Layout**

- Full width.
- Shared vertical time axis from the earliest entry to the current year.
- Three tracks: Work, Education, Community.
- Track rules at approximately 6%, 38%, and 70% of the content width.
- Vertical scale: 72–90px per year. Expected section height: 700–900px.

**Time axis**

- Faint horizontal hairlines every two years across all three tracks.
- Opacity 4–6%.
- Year numbers in the left margin only.
- This is a scale, not a table.

**Tracks**

- Each track line starts at its first entry's year and ends at its last entry's year, or at the current year if ongoing.
- Line weight is consistent across tracks: 2px.
- Length encodes duration.
- Lane label (`WORK`, `EDUCATION`, `COMMUNITY`) sits at the top of the line, horizontal.
- Track colors: Work uses `--accent`; Education uses `--steel`; Community uses `--community` with a dashed edge.
- If a track has a long gap, break the solid line through the gap.

**Entries**

- A 6px tick on the rule.
- Date range in mono.
- Role or degree.
- Organization.
- One or two outcome lines, max ~28 characters per line.
- Text is always horizontal.
- No boxes around entries, no arrows, no bars.

**Content**

- Work: roles, organizations, date ranges, outcomes or scope.
- Education: degrees, institutions, date ranges, focus.
- Community: clubs, non-profit dev groups, roles, date ranges, scope.
- Older or minor roles may be compressed to a single line.

**Mobile**

- Stack the three tracks in order: Work, Education, Community.
- Each keeps its own vertical rule, label, and dates.
- Cross-track alignment is lost; dates carry the overlap.

---

### 11.4 — 04 Capability Map

**Purpose:** show what the person can do and where each capability came from, in a structure that reads as a system diagram without becoming a graph.

**Structure**

- Inverted tree.
- Three field columns: `AEROSPACE`, `SOFTWARE`, `AI / ML`.
- Each field has a capability panel above it and its field header below.
- A cross-cutting band spans the full width beneath the field headers.
- Orthogonal connectors, no arrowheads.
- The architecture feel comes from blocks and containment, not from runtime flow.

```
04 / CAPABILITY MAP

        ┌──────────────────┐   ┌──────────────────┐   ┌──────────────────┐
        │ Orbital mechanics│   │ CI/CD            │   │ Deep learning    │
        │ RTOS             │   │ Containers       │   │ AI safety        │
        │ Embedded systems │   │ Architecture     │   │ Interpretability │
        └────────┬─────────┘   └────────┬─────────┘   └────────┬─────────┘
                 │                      │                      │
        ─────────┴──────────  ──────────┴──────────  ──────────┴──────────
             AEROSPACE              SOFTWARE                 AI / ML

        ┌──────────────────────────────────────────────────────────────────┐
        │ CROSS-CUTTING   security · observability · reliability            │
        └──────────────────────────────────────────────────────────────────┘
```

**Fields**

- `AEROSPACE`: orbital mechanics, RTOS, embedded systems, and related domain knowledge.
- `SOFTWARE`: CI/CD, containers, software architecture, and related engineering practice.
- `AI / ML`: deep learning, AI safety, interpretability, and related modeling knowledge.

"Data Science" is not used as a field label. The topics listed are AI/ML topics.

**Capability entries**

- Name in sans.
- Three provenance marks: `F`, `A`, `C`.
- `F` — formal education or coursework.
- `A` — applied in a job, project, or hands-on work.
- `C` — conceptual or high-level knowledge, no hands-on experience.
- Multiple marks are allowed for one capability.
- A single legend explains the three marks.
- No percentages, bars, or confidence scores.

**Placement and overlap**

- Each capability is placed in its primary field.
- One line under the title or in the legend: `Placed by primary field; several capabilities span more than one.`
- No secondary tags and no skill-level edges in v1.
- The map is not presented as mutually exclusive.

**Cross-cutting band**

- Spans the full width.
- Candidates: `security`, `observability`, `reliability`.
- Reliability is included if it fits without crowding; it may be trimmed to two items during content review.
- The band has a dashed top border or a bus line connecting the three field columns.
- It carries provenance marks like any other capability set.
- It is not a fourth field and must not be labeled as one.

**Responsive**

- Desktop: three columns plus full-width band.
- Tablet: three columns narrow, or two plus one.
- Mobile: stack the three fields; cross-cutting band last.
- Connectors collapse; the block order remains.

---

### 11.5 — 05 Contact

**Purpose:** a clear, memorable end to the page.

**Layout**

- Narrow document column, roughly columns 2–7 or 1–7 depending on balance.
- Intentional empty space to the right.
- No footer.

**Style**

A technical printout:

- Mono keys, regular values.
- Ruled rows with generous line height.
- Dotted leaders between key and value, e.g. `EMAIL ······· you@domain`.
- No dashed margins in addition to the dotted leaders. One document cue only.
- No paper texture, no dot-matrix font, no ink-bleed effects.
- No fake page numbers, form numbers, or revision codes beyond a real last-updated date.

**Fields**

- `EMAIL` — mailto link.
- `GITHUB` — external link.
- `LINKEDIN` — external link.
- `RÉSUMÉ` — literal label, `PDF` tag, document icon.
- `LOCATION` — city and timezone.
- `LAST UPDATED` — real date.

**Closing**

- The page ends after the contact block.
- No footer, no copyright line, no social icon row.

---

## 12. Content model

Content lives in typed data modules, not in JSX. Copy is placeholder in v1 and can be replaced without layout changes.

### Profile

| Field | Type | Notes |
|---|---|---|
| name | string | Display name |
| eyebrow | string | e.g. `AI ENGINEER — ML SYSTEMS` |
| sentence | string | One sentence, max ~140 characters |
| currentRole | string | Role and organization |
| focus | string | One line |
| status | string | Location, timezone, availability |
| email | string | |
| github | string | URL |
| linkedin | string | URL |
| resumeUrl | string | PDF |
| resumeMeta | string | e.g. `PDF · 1 page` |

### Project

| Field | Type | Notes |
|---|---|---|
| id | string | `PRJ-01` |
| name | string | |
| year | string | |
| status | enum | `INTERNAL`, `OPEN SOURCE`, `PERSONAL`, `PROTOTYPE` |
| stack | string[] | Two or three items |
| purpose | string | One or two sentences |
| role | string | Optional |
| goals | string[] | Two or three outcomes |
| decisions | string[] | Two short blocks |
| figures | Figure[] | Hero plus optional grid |
| links | Link[] | Public links only |
| shareable | boolean | Controls figure availability |

### Figure

| Field | Type | Notes |
|---|---|---|
| src | string | Image or diagram |
| alt | string | Required |
| caption | string | `FIG. 01 — ...` |
| aspect | string | `16:10` or `4:3` |

### Record entry

| Field | Type | Notes |
|---|---|---|
| track | enum | `work`, `education`, `community` |
| start | number | Year |
| end | number or null | Null means ongoing |
| role | string | Role or degree |
| organization | string | |
| outcomes | string[] | One or two lines |

### Capability

| Field | Type | Notes |
|---|---|---|
| field | enum | `aerospace`, `software`, `ai-ml` |
| name | string | One to three words |
| formal | boolean | |
| applied | boolean | |
| conceptual | boolean | |
| crossCutting | boolean | Renders in the band |

### Contact

| Field | Type | Notes |
|---|---|---|
| email | string | |
| github | string | |
| linkedin | string | |
| resumeUrl | string | |
| location | string | |
| updated | string | Real date |

---

## 13. Interaction and motion budget

| Interaction | Behavior | Reduced motion |
|---|---|---|
| Pointer over fabric | Damped 16px warp within 180px | Disabled |
| Seated surface | 4px dimple + contact shadow | Static, no dimple animation |
| Section rail click | 600–800ms scroll, hash update, focus heading | Instant jump |
| Project selection | 150ms crossfade | Instant swap |
| Strip hover | 1px lift, surface brightens | No lift; brightness only |
| Rail labels | Fade in on hover/focus | Instant |
| Hero hint line | Slow low-amplitude pulse | Static |
| Stars | Static | Static |
| Motion motes | Not implemented | — |
| Section ripple | Not implemented | — |

Rules:

- No auto-advancing projects.
- No ambient grid drift.
- No parallax on touch.
- No motion that loops indefinitely except the hero hint line, and that must be extremely subtle.
- All hover states have focus equivalents.

---

## 14. Accessibility

- Semantic landmarks: `header`, `main`, `section`, `nav` for the rail.
- One `h1` (name); section titles are `h2`; project names and subheads are `h3`.
- Skip link to main content.
- Rail ticks are buttons with accessible names.
- Project strips use tab semantics on desktop and accordion semantics on mobile.
- Visible focus rings on all interactive elements.
- External links announce that they open a new tab.
- The résumé link announces PDF.
- Color is never the sole carrier of meaning: tracks have labels, provenance uses `F/A/C` letters, statuses use text.
- Minimum contrast: WCAG AA for text and interactive elements.
- The canvas is `aria-hidden`.
- No hover-only information.
- `prefers-reduced-motion` disables warp, dimple animation, parallax, rail label fade, hint pulse, and project crossfade.
- Touch targets at least 44×44px.
- The page remains usable with JavaScript disabled: anchors, content, and native scrolling work.

---

## 15. Responsive behavior

| Element | Desktop | Tablet | Mobile |
|---|---|---|---|
| Rail | Visible | Hidden | Hidden; sticky section label |
| Hero | 7/4 split | Stacked or 7/5 | Stacked |
| Project section | Rack + detail panel | Rack + detail, narrower | Accordion |
| Service record | Three tracks | Three tracks, tighter | Stacked tracks |
| Capability map | Three columns + band | Three or two columns | Stacked fields + band |
| Contact | Narrow document column | Narrow | Full width |
| Figures | Full panel width, 2×2 grid | Full width, 2×2 | Full width, single column |

No horizontal scrolling at 360px.

---

## 16. Technical architecture

### Stack

- React 19.
- Vite.
- TypeScript.
- Tailwind CSS v4.
- One full-screen WebGL2 fragment shader for the fabric.
- No Three.js or React Three Fiber required. Remove the old galaxy scene and its dependencies if they are not reused.
- No router. Single page with hash anchors.
- Typed content modules. No CMS.

### Proposed structure

```
src/
  components/
    FabricBackground.tsx
    SectionRail.tsx
    MobileSectionLabel.tsx
    SectionHeader.tsx
    sections/
      IndexSection.tsx
      DesignedSystemsSection.tsx
      ServiceRecordSection.tsx
      CapabilityMapSection.tsx
      ContactSection.tsx
    projects/
      ProjectStrip.tsx
      ProjectDetail.tsx
      FigureGrid.tsx
      ProjectArchive.tsx
    record/
      RecordTrack.tsx
      RecordEntry.tsx
    capability/
      CapabilityField.tsx
      CrossCuttingBand.tsx
      ProvenanceMarks.tsx
  config/
    fabric.ts
    theme.ts
  content/
    profile.ts
    projects.ts
    record.ts
    capabilities.ts
    contact.ts
  hooks/
    useActiveSection.ts
    useReducedMotion.ts
    useSmoothScroll.ts
    useSeatedSurfaces.ts
  fabric/
    grid-shader.ts
  App.tsx
  main.tsx
  index.css
```

### Implementation notes

- `fabric.ts` holds every tunable constant. The dev panel writes to it and can export values.
- `useSeatedSurfaces` registers DOM rectangles for the project detail panel and contact printout. The shader receives their normalized bounds.
- The grid shader is screen-space, analytic, and anti-aliased.
- The rail uses `IntersectionObserver` or scroll position to determine the active section.
- Content is typed and validated at build time. No runtime content fetching.
- Images are lazy-loaded below the fold. Diagrams use explicit aspect ratios to prevent layout shift.

---

## 17. Performance

- First meaningful paint under 2.5s on a mid-range connection.
- Fabric canvas is the only continuous render loop; it pauses when hidden.
- DPR capped at 1.5.
- No large image payloads above the fold.
- Fonts subset and self-hosted.
- No Three.js bundle if unused.
- Avoid layout reads in animation frames except for registered seated surfaces.
- Target 60fps during pointer movement on desktop.
- On low-end devices, reduce star count and disable grain before reducing grid resolution.

---

## 18. SEO and metadata

- `<html lang="en">`.
- Title: `[Name] — AI Engineer`.
- Description: one sentence derived from the hero sentence.
- Theme color: `#0a0b0d`.
- Favicon: simple monogram or grid mark; no stock icon.
- Open Graph title, description, and image. The OG image can be a static render of the hero; do not use a face.
- No analytics unless explicitly requested later.

---

## 19. Asset requirements

- No photographs of the person.
- Figures are descriptive diagrams, charts, architecture sketches, or redacted screenshots.
- Each figure has alt text and a caption.
- Confidential projects use generic diagrams that communicate the problem and approach without proprietary detail.
- Figure aspect ratios: hero 16:10 or 4:3; grid tiles 4:3 or 1:1.
- Assets should be optimized WebP or SVG where possible.
- If an asset is missing, the slot collapses; do not show a placeholder box.

---

## 20. Implementation phases

1. **Foundation**
   - Design tokens, fonts, global styles.
   - Page shell, grid, section scaffolding.
   - Content schema and placeholder data.

2. **Fabric**
   - WebGL canvas and grid shader.
   - Config module and dev tuning panel.
   - Pointer warp, seated surfaces, stars.
   - Reduced-motion and no-WebGL fallbacks.

3. **Navigation**
   - Section rail, active state, hover/focus labels.
   - Smooth scroll, hash updates, focus management.
   - Mobile sticky section label.

4. **Sections**
   - Index.
   - Designed Systems.
   - Service Record.
   - Capability Map.
   - Contact.

5. **Quality pass**
   - Responsive checks at 360, 768, 1024, 1440.
   - Keyboard and screen-reader pass.
   - Reduced-motion and no-WebGL pass.
   - Performance pass.
   - Replace placeholder copy and assets.
   - Lint and production build.

---

## 21. Acceptance criteria

- [ ] Exactly five sections in order: Index, Designed Systems, Service Record, Capability Map, Contact.
- [ ] No footer.
- [ ] No faces or personal photographs.
- [ ] Hero contains name, role, sentence, current status, contact links, and résumé.
- [ ] Résumé is labeled literally and links to a PDF.
- [ ] Three featured projects in a strip rack with a detail panel.
- [ ] Project detail shows the hero figure before the goals.
- [ ] Internal projects show purpose, goals, stack, and a generic diagram only.
- [ ] No "details on request" copy.
- [ ] Service Record uses three vertical tracks on a shared year axis with hairline year lines.
- [ ] Track line length encodes duration.
- [ ] Capability Map uses three fields and a full-width cross-cutting band.
- [ ] Capability provenance uses `F/A/C` marks, not percentages.
- [ ] "Placed by primary field" note is present.
- [ ] Contact uses dotted leaders and a real last-updated date.
- [ ] Native scrollbar is retained and styled.
- [ ] Rail ticks are visible, active label appears, click-to-jump works.
- [ ] No scroll snapping or scroll hijacking.
- [ ] No motion motes or section ripples.
- [ ] Fabric is subtle at first glance; pointer warp and seated surfaces only.
- [ ] Reduced motion disables all motion.
- [ ] Static CSS grid fallback works without WebGL.
- [ ] Keyboard navigation works throughout.
- [ ] No horizontal scrolling at 360px.
- [ ] Lint and production build pass.

---

## 22. Open items and future work

- Real copy: name, sentence, current role, status, links, location.
- Real project data and diagrams for the three featured projects.
- Archive project list.
- Record entries for work, education, and community.
- Capability inventory and provenance marks.
- Decide whether `reliability` stays in the cross-cutting band after content review.
- Writing section after the first post; Contact moves to 06 or 07 accordingly.
- Optional future experiments: motion motes and section ripple, off by default.
- Hosting, domain, and analytics decision.
- Open Graph image production.
- Accessibility audit with a screen reader.
- Performance audit on a low-end device.

---

## Appendix A — Copy placeholders

Hero sentence candidates (choose and edit):

1. "I build AI systems that hold up in production, and spend the rest of my time thinking about flight."
2. "AI engineer designing reliable, safely deployed systems — with a long-standing obsession with aerospace."
3. "I design systems, integrate AI without breaking things, and have never stopped reading about aerospace."

Project placeholders:

- `[Project 01] — [One-line purpose]`
- `[Project 02] — [One-line purpose]`
- `[Project 03] — [One-line purpose]`

Record placeholders:

- `[Year–Year] [Role], [Organization]`
- `[Year–Year] [Degree], [Institution]`
- `[Year–Year] [Role], [Community organization]`

Contact placeholder:

- `EMAIL ······· [you@domain]`
- `GITHUB ······ [/handle]`
- `LINKEDIN ···· [/in/handle]`
- `LOCATION ···· [City · UTC±X]`

---

## Appendix B — Decision log

| Decision | Choice |
|---|---|
| Theme | Dark only |
| Layout | Single continuous page, no snapping |
| Scrollbar | Native, retained and styled |
| Rail | Section ticks only, click-to-jump |
| Fabric | Front-facing line grid, pointer-only mass |
| Stars | Sparse, static, on by default |
| Motes | Deferred |
| Ripple | Deferred |
| Card dimple | Project detail and contact only |
| Typography | Inter + IBM Plex Mono |
| Accent | Amber `#d9a05b` |
| Education | Steel `#7f9bb8` |
| Community | Neutral `#9aa0a6`, dashed |
| Projects | Strip rack + detail panel |
| Project order | Figure first, then goals |
| Experience | Three vertical tracks, shared year axis |
| Capabilities | Inverted tree, three fields, cross-cutting band |
| Provenance | `F / A / C`, multiple allowed |
| Overlap | Primary placement, note only |
| Contact | Printout structure, dotted leaders |
| Footer | None |
| Blog | Deferred until first post |

---

_This document defines what to build. It does not contain implementation code._
