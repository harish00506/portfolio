# Pine Switchroom: design system
> Porcelain panels and pine ink under workroom light

**App:** harishg.com, the portfolio of an Agentic AI & Automation Engineer, read by recruiters and hiring
engineers. **Platform:** web. **Theme:** light and dark. **Density:** airy.

Size carries the hierarchy: a name that spans the page, very large section titles, plain body text. One
accent, pine, marks what can be acted on. Depth comes from tone steps, never shadows. Twice on the home
page the surface turns dark pine: for the pictures, and for the closing contact block.

The values live in `src/index.css`; this file explains them. Change both together. Motion is in
`src/motion.css`, with its rules in `CLAUDE.md` §4.

## Colours

| Name | Light | Dark | Band | Token | Role |
|---|---|---|---|---|---|
| Porcelain | `#f9fbfa` | `#0d1211` | `#0b2821` | `--background` | Page background |
| Ink | `#101916` | `#eef2f0` | `#eff5f2` | `--foreground` | Text and headings |
| Sheet | `#ffffff` | `#141a18` | `#123029` | `--card` | Cards on a tinted section |
| Mist | `#eef2f0` | `#1d2523` | `#1b3c33` | `--secondary` | Tinted sections, tiles, badges |
| Lichen | `#52605c` | `#a1afa9` | `#afc5bc` | `--muted-foreground` | Captions and secondary text |
| Pine | `#0d5e47` | `#68d4a7` | `#74dcb1` | `--primary` | The one accent: main action, links, focus, the role line |
| On pine | `#ffffff` | `#0a1512` | `#09201a` | `--primary-foreground` | Text on a pine fill |
| Copper | `#8f4914` | `#ebb170` | `#eeb677` | `--brand-accent` | Notes and code strings only |
| Seam | `#d8dfdb` | `#2d3935` | `#32584d` | `--border` | Outline buttons and image rings |

**Band** is the `.band` class (`<Section band>`): it redefines the tokens, so components inside need no
special case.

Contrast (AA needs 4.5 for body text):

| Pair | Light | Dark | Band |
|---|---|---|---|
| foreground on background | 17.2 | 16.7 | 14.2 |
| muted-foreground on background | 6.3 | 8.3 | 8.6 |
| muted-foreground on secondary | 5.8 | 6.9 | 6.6 |
| primary on background | 7.5 | 10.4 | 9.4 |
| primary on secondary | 6.9 | 8.6 | 7.2 |
| primary-foreground on primary | 7.8 | 10.2 | 10.2 |
| brand-accent on card | 6.7 | 9.3 | 7.8 |

## Type

| Role | Family | Size | Weight | Line height | Tracking |
|---|---|---|---|---|---|
| Name (home h1) | Bricolage Grotesque | clamp(4.5rem, 22vw, 17rem) | 700 | 0.86 | -0.05em |
| Closing headline | Bricolage Grotesque | clamp(4rem, 18vw, 15rem) | 700 | 0.84 | -0.045em |
| Case-study title | Bricolage Grotesque | clamp(3rem, 10vw, 7.5rem) | 700 | 0.9 | -0.04em |
| Section title | Bricolage Grotesque | clamp(2.75rem, 8vw, 6rem) | 700 | 0.94 | -0.035em |
| Small headings | Bricolage Grotesque | 1.125 to 2.25rem | 600 to 700 | 1.02 to 1.25 | -0.01em |
| Body | Atkinson Hyperlegible Next | 1 to 1.5rem | 400 | 1.6 | 0 |
| Code only | Martian Mono | 0.8rem | 400 | 1.6 | 0 |

All three are open-licensed and self-hosted. Bricolage is pinned to its largest optical size, so do not set
running text in it.

## Shape and spacing

- 4 px base. Container 1180 px. Section padding 4 / 6 / 7 rem by breakpoint. Card padding 1.5 to 3 rem.
- Radius: 12 px cards, tiles and images; 10 px buttons; 8 px and under for small chips.
- No shadows and no divider lines. A tile is one tone step from what it sits on.

## Components

- **Primary button:** pine fill, one per view. **Secondary:** outline.
- **Nav link:** 44 px target; the current page is a filled tab.
- **Proof tile** (`ProofStrip`): a figure, what it counts, and its project. The whole tile links to the case study.
- **Project card:** `lead` (full width, with a screen), `compact` (home), `full` (/works).
- **Gallery** (`MediaShowcase`): in a band; pictures open in a dialog.

## Do and don't

- Do use the band for pictures and the closing block only. A third on one page and none stands out.
- Do let one project lead and the rest pair up.
- Don't add a second accent. Copper is for notes and code strings.
- Don't use pine for failure or warning; those take `--destructive`.
- Don't use all-caps titles, labels above headings, gradients or glass.

## Inspired by

- Attio: one accent on a near-white page, tight headline tracking. https://styles.refero.design/style/08c8700c-f278-42bc-812e-f60dc6ce996e
- 14islands: hierarchy by size, media in dark full-width blocks, projects in pairs. https://styles.refero.design/style/139c4bee-396d-494c-baf0-fe211bf4928d
- Parallel Web Systems: a dark closing band that echoes an earlier one. https://styles.refero.design/style/32845f27-6b24-48be-af25-8e664f826b30
