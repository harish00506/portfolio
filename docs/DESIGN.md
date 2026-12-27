# Switchroom: design system
> A carmine portfolio with one green room in it

**App:** harishg.com, the portfolio of an Agentic AI & Automation Engineer, read by recruiters and hiring
engineers. **Platform:** web. **Theme:** light and dark. **Density:** airy.

Size carries the hierarchy: a name that spans the page, very large section titles, plain body text. One
accent marks what can be acted on. Depth comes from tone steps, never shadows. Twice on the home
page the surface turns dark: pine for the pictures of Rekhon, wine for the closing contact block.

The values live in `src/index.css`; this file explains them. Change both together. Motion is in
`src/motion.css`, with its rules in `CLAUDE.md` §4.

## Colours

The site is **carmine**. **Rekhon is a place of its own, in pine**: its four pages, its card on the home page
and /works, and the gallery of its screens. Green therefore always means Rekhon, and nothing else uses it.

`.world-rekhon` redefines the tokens. `worldFor()` in `portfolio.js` says which pages have it (from a
project's `world` field), and the prerender writes it on `<html>`, so the first paint is already right.
`.band` is the dark block, and takes the colour of the world it is in.

### Site: carmine

| Token | Light | Dark | Band | Role |
|---|---|---|---|---|
| `--background` | `#fcfcfd` | `#0d0e11` | `#250e13` | Page background |
| `--foreground` | `#121417` | `#edeff3` | `#f7f3f4` | Text and headings |
| `--card` | `#ffffff` | `#14161a` | `#31161c` | Cards on a tinted section |
| `--secondary` | `#f3f4f6` | `#1d2025` | `#3d1f26` | Tinted sections, tiles, badges |
| `--muted-foreground` | `#5c6170` | `#9aa0ac` | `#c8b6bb` | Captions and secondary text |
| `--primary` | `#b4223b` | `#ff6b81` | `#ff8597` | The one accent: main action, links, focus |
| `--primary-foreground` | `#ffffff` | `#0d0e11` | `#1f0a0f` | Text on the accent |
| `--brand-accent` | `#3b5b91` | `#91b1e8` | `#a0bcee` | Notes and code strings only |
| `--border` | `#e2e4e9` | `#262a31` | `#59363e` | Outline buttons and image rings |

| Contrast (AA needs 4.5) | Light | Dark | Band |
|---|---|---|---|
| foreground on background | 18.0 | 16.8 | 16.6 |
| muted-foreground on background | 6.0 | 7.4 | 9.4 |
| muted-foreground on secondary | 5.6 | 6.2 | 7.6 |
| primary on background | 6.3 | 7.1 | 7.9 |
| primary on secondary | 5.9 | 6.0 | 6.4 |
| primary-foreground on primary | 6.5 | 7.1 | 8.2 |
| brand-accent on card | 6.8 | 8.3 | 8.7 |
| brand-accent on background | 6.6 | 8.9 | 9.5 |
| destructive on background | 5.6 | 7.4 | 7.9 |

### Rekhon: pine

| Token | Light | Dark | Band | Role |
|---|---|---|---|---|
| `--background` | `#edf8f3` | `#0b1915` | `#0b2821` | Page background |
| `--foreground` | `#101916` | `#eef2f0` | `#eff5f2` | Text and headings |
| `--card` | `#ffffff` | `#11221d` | `#123029` | Cards on a tinted section |
| `--secondary` | `#deede6` | `#1a2d28` | `#1b3c33` | Tinted sections, tiles, badges |
| `--muted-foreground` | `#465952` | `#a1afa9` | `#afc5bc` | Captions and secondary text |
| `--primary` | `#0d5e47` | `#68d4a7` | `#74dcb1` | The one accent: main action, links, focus |
| `--primary-foreground` | `#ffffff` | `#0a1512` | `#09201a` | Text on the accent |
| `--brand-accent` | `#8f4914` | `#ebb170` | `#eeb677` | Notes and code strings only |
| `--border` | `#c3d5cd` | `#2d3935` | `#32584d` | Outline buttons and image rings |

| Contrast (AA needs 4.5) | Light | Dark | Band |
|---|---|---|---|
| foreground on background | 16.5 | 16.0 | 14.2 |
| muted-foreground on background | 6.9 | 7.9 | 8.6 |
| muted-foreground on secondary | 6.2 | 6.4 | 6.6 |
| primary on background | 7.1 | 9.9 | 9.4 |
| primary on secondary | 6.4 | 8.0 | 7.2 |
| primary-foreground on primary | 7.8 | 10.2 | 10.2 |
| brand-accent on card | 6.7 | 8.7 | 7.8 |
| brand-accent on background | 6.2 | 9.5 | 8.7 |
| destructive on background | 5.9 | 6.2 | 6.1 |

## Moving between the two

| Moment | What happens | Why (how people read it) |
|---|---|---|
| Before the click | Rekhon's card is already green on a carmine page | Priming: the colour of the next page is no surprise. The one card that differs is also the one noticed first (Von Restorff). |
| Click | The green page opens as a circle from the pointer, 700 ms | Cause and effect: a change that starts where you touched feels like yours. It starts at once, so nothing feels slow (Doherty). |
| Inside | All four pages, their footer and the browser bar stay green | Similarity: same colour, same place. You always know whether you are still in Rekhon. |
| Leaving, or Back | The green closes on the click, or on the point you entered at, 480 ms | A clear ending (Peak-End). Shorter than the entrance, because someone leaving wants the next thing. |

With reduced motion, or in a browser without View Transitions, the colours change with the page and nothing
moves. These are uses of psychology to orient people; nothing here pressures them.

## Type

| Role | Family | Size | Weight | Line height | Tracking |
|---|---|---|---|---|---|
| Name (home h1) | Bricolage Grotesque | min(26vw, clamp(4.5rem, 22vw, 17rem)) | 700 | 0.86 | -0.05em |
| Closing headline | Bricolage Grotesque | clamp(4rem, 18vw, 15rem) | 700 | 0.84 | -0.045em |
| Case-study title | Bricolage Grotesque | clamp(min(3rem, 17vw), 10vw, 7.5rem) | 700 | 0.9 | -0.04em |
| Section title | Bricolage Grotesque | clamp(2.75rem, 8vw, 6rem) | 700 | 0.94 | -0.035em |
| Small headings | Bricolage Grotesque | 1.125 to 2.25rem | 600 to 700 | 1.02 to 1.25 | -0.01em |
| Body | Atkinson Hyperlegible Next | 1 to 1.5rem | 400 | 1.6 | 0 |
| Code only | Martian Mono | 0.8rem | 400 | 1.6 | 0 |

Running text is at most `52ch` wide, about 75 characters: `ch` is the width of Atkinson's wide zero, so `68ch`
held nearly 100.

All three are open-licensed and self-hosted. Bricolage is pinned to its largest optical size, so do not set
running text in it.

## Shape and spacing

- 4 px base. Container 1180 px. Section padding 4 / 6 / 7 rem by breakpoint. Card padding 1.5 to 3 rem.
- Radius: 12 px cards, tiles and images; 10 px buttons; 8 px and under for small chips.
- No shadows and no divider lines. A tile is one tone step from what it sits on.

## Components

- **Primary button:** accent fill, one per view. **Secondary:** outline.
- **Standalone text link** (`.text-link`): ink text, accent underline, 44 px target.
- **Dialogs and the phone menu** take `.roomy-close`, which makes the generated close button 44 px.
- **Nav link:** 44 px target; the current page is a filled tab.
- **Proof tile** (`ProofStrip`): a figure, what it counts, and its project. The whole tile links to the case study.
- **Project card:** `lead` (full width, with a screen), `compact` (home), `full` (/works).
- **Gallery** (`MediaShowcase`): in a band; pictures open in a dialog.

## Do and don't

- Do use the band for pictures and the closing block only. A third on one page and none stands out.
- Do let one project lead and the rest pair up.
- Don't add a second accent to a world, and don't use green outside Rekhon.
- Don't use the accent for failure or warning; those take `--destructive`.
- Don't use all-caps titles, labels above headings, gradients or glass.

## Inspired by

- Attio: one accent on a near-white page, tight headline tracking. https://styles.refero.design/style/08c8700c-f278-42bc-812e-f60dc6ce996e
- 14islands: hierarchy by size, media in dark full-width blocks, projects in pairs. https://styles.refero.design/style/139c4bee-396d-494c-baf0-fe211bf4928d
- Parallel Web Systems: a dark closing band that echoes an earlier one. https://styles.refero.design/style/32845f27-6b24-48be-af25-8e664f826b30
