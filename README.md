# Personal Website

A single-page, dark-only portfolio for an AI engineer with an aerospace interest. The structure is deliberately quiet: a business-card index, three selected systems, a shared-time service record, a capability map, and a contact printout. The background is a front-facing line grid that bends under the pointer and seats two surfaces.

**Status:** v1 implementation with placeholder content. Replace the content modules and assets before publishing.

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- A single WebGL2 fragment shader for the fabric (no Three.js)
- Self-hosted Inter and IBM Plex Mono via Fontsource

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
```

## Publish with GitHub Pages

The `Deploy to GitHub Pages` workflow builds and deploys the site when changes
are pushed to `main`. You can also start it manually from the Actions tab.

In the repository settings, open **Pages** and set the build and deployment
source to **GitHub Actions**. The workflow publishes the `dist` build output.
Vite automatically uses the repository subpath for project sites and `/` for
repositories named `<owner>.github.io`.

## Where to edit content

| File | Contains |
|---|---|
| `src/content/profile.ts` | Name, eyebrow, positioning sentence, current role, status, links, résumé path |
| `src/content/projects.ts` | Three featured projects, diagrams, archive entries |
| `src/content/record.ts` | Work, education, and community timeline entries |
| `src/content/capabilities.ts` | Capability inventory and `F / A / C` provenance |
| `src/content/contact.ts` | Contact values and last-updated date |
| `index.html` | Title, description, Open Graph tags |
| `public/resume.pdf` | Placeholder PDF — replace with the real résumé |
| `public/og.png` | Placeholder social image — replace with a real render |

Figures are inline schematics driven by `figure.variant` and `figure.labels` in `src/content/projects.ts`. To use real images instead, extend the figure type and swap the rendering in `src/components/projects/ProjectFigure.tsx`.

## Fabric tuning

The fabric constants live in `src/config/fabric.ts`. In development, open the tuning panel with:

- `?tune=1` in the URL, or
- `Ctrl+Shift+G`

Changes apply live and persist to `localStorage`. **Copy config** exports the current values so they can be frozen back into `defaultFabricConfig`. The panel is excluded from production builds.

Motion motes and section-entry ripples are intentionally not implemented in v1. `reservedMotionLayers` in `src/config/fabric.ts` and the panel's reserved rows mark the extension point; no renderer is attached.

## Behavior notes

- Native scrolling and the native scrollbar are preserved. The right rail is complementary and click-to-jump only.
- The fabric pauses when the tab is hidden, caps device pixel ratio at 1.5, and falls back to a static CSS grid when WebGL2 is unavailable.
- `prefers-reduced-motion` disables pointer warp, dimple animation, parallax, label fades, the hint pulse, and project crossfades.
- The site remains usable with JavaScript disabled: content, anchors, and native scrolling work.

## Design reference

- `docs/website-design-doc.md` — requirements, layout, section specs, acceptance criteria
- `docs/design-brainstorm.md` — decision history

## Placeholder checklist

- [ ] Replace the name, sentence, role, status, email, and social URLs
- [ ] Replace the three projects, archive entries, and figure labels
- [ ] Replace work, education, and community entries
- [ ] Confirm capability names and provenance marks
- [ ] Replace `public/resume.pdf`
- [ ] Replace `public/og.png` and update metadata in `index.html`
- [ ] Set a real last-updated date in `src/content/contact.ts`
