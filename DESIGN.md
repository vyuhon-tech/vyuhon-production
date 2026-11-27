# Vyuhon — "Formation" design system

The redesign takes its cue from Google Labs (open white canvas, huge expressive
type, pill UI, large rounded tiles, playful "try it" moments) and Google Antigravity
(particle fields, floating icon ribbons, glow-framed product cards), and grounds it in
Vyuhon's own name: a *vyūha* is a strategic formation — many parts moving as one.

## Signature ideas
| Idea | Where | File |
|---|---|---|
| **Dash-ring field**: a full-bleed field of brand-coloured dashes, each pointing at a centre. A lit ring forms around that centre and glides after the cursor; at rest it sits in the free space beside the headline (measured from the real text). Faint everywhere else, so the copy stays clean | Home hero | `components/ui/DashField.tsx` |
| **Hover-to-form icons**: a living grey dot field that drifts in slow waves and softly twinkles. Hovering it acts like a lens: dots under the cursor swell, part slightly and take on the discipline colour. The symbol (target, bulb, cursor, sparkle, code, nodes, infinity) then assembles in a ripple outward from the hovered dot, and dissolves back from wherever the cursor leaves. Keyboard focus forms it from the centre; on touch it forms when the panel is in view | Services (7 discipline panels) | `components/ui/MorphIcon.tsx` |
| **Particle arch**: a glowing ribbon of particle rows on a dark panel. The legs are blue, the apex cycles through the brand spectrum, it ripples and breathes, faint dotted orbits turn around it, and it leans toward the cursor | AI Platform hero | `components/ui/ParticleArch.tsx` |
| **Floating icon wave**: a row of circular icons (7 disciplines plus capabilities) bobbing in a travelling wave. Hovering one lifts it and shows its name, and each links to its service or capability. Pure CSS | Home, above "What we do" | `components/home/IconWave.tsx` |
| **Glow-card showcase rows**: copy on the left; on the right, a large card with a soft, slowly drifting spectrum halo framing an illustrative product UI (agent run, model health, data layer, eval scorecard, inference service). The UIs animate when they scroll into view. They depict how the platform works, with no invented performance figures | AI Platform capabilities | `components/platform/Mocks.tsx` |
| **Particle closing panel**: every page's closing CTA uses the dash field in its dark tone, with luminous blues and violets and a ring that follows the cursor | All pages (BigCTA) | `components/ui/BigCTA.tsx` |
| **Generative art**: seeded SVG artwork per discipline, journey stage and insight category (orbit, spark, grid, neural, stack, flow, pulse, field), animated with CSS only | Tiles, covers, panels | `components/ui/Art.tsx`, `lib/brand.ts` |
| **Labs-style tile carousel** for the 7 disciplines | Home | `components/home/DisciplineCarousel.tsx` |
| **Scroll-lit manifesto**: words light up as you read | Home, About | `components/home/Manifesto.tsx` |
| **Auto-playing 9-stage journey** stepper | Home | `components/home/Journey.tsx` |
| **Category filter chips** over insights | Home, Insights | `components/layout/InsightsClient.tsx` |

All three particle effects share `lib/canvasLoop.ts`, which handles sharp rendering on high-density screens, pausing when off screen or when the tab is hidden, frame-rate-independent timing, and a single still frame for visitors with reduced motion turned on. They are plain 2D canvas, with no WebGL or three.js. Draws are batched (one stroke or fill per colour and brightness level), so the hero costs about 0.5ms per frame with 2,450 dashes.

## Navigation
`<html data-scroll-behavior="smooth">` keeps smooth scrolling for in-page anchors while letting Next.js jump instantly to the top on page changes. Without it, pages could open scrolled to the bottom.

## Tokens (app/globals.css `:root`)
- **Colour**: white canvas (`--bg`), soft lavender (`--bg-soft`), near-black night sections (`--night`). The brand hues come from the logo: violet `#9775FF`, blue `#3B75FD` and teal `#29DCA4`, plus amber `#FFB02E` and coral `#FF6A55` as accents. `--spectrum` is the signature gradient.
- **Type**: the Google Labs stack: **Google Sans** for headings and body (its optical-size axis supplies the Display and Text cuts) and **Google Sans Code** for mono labels. All are OFL-licensed and loaded from Google Fonts. The hierarchy follows Labs:
  - Display headings use weight 450 (Antigravity's in-between weight; Google Sans' axis covers 400–700), line-height 1.0–1.1 and gentle negative tracking (−0.02 to −0.035em).
  - Card and section titles use weight 500 with about −0.01em tracking.
  - Body text uses weight 400 at a 1.5–1.6 line-height.
  - Labels are 12px uppercase mono with +0.05em tracking.
- **Shape**: pills (`999px`) for every control; 20/28/40px radii for cards, tiles and panels.
- **Motion**: `.reveal`, `.reveal-scale` and `<Split>` (word-by-word rise) are driven by `components/ui/Motion.tsx`. Everything respects `prefers-reduced-motion`, and content is force-revealed after 4s if JS is slow.

## Adding things
- New discipline, category or stage colours and art go in `lib/brand.ts`.
- End every page with `<BigCTA>`. Open inner pages with `<PageHero>` (pass `dark` for the night variant).
