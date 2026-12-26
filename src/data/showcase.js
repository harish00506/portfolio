// Content for the home page's "On screen" gallery.
//
// Why:  the home page described ten projects in words and showed none of them. A recruiter who gives
//       the page a few seconds needs to see something that exists.
// What: eight Rekhon screens. The first five are the shipped app, recorded by its own screenshot
//       tests; the last three are from a redesign that was drawn and never adopted.
// Result: the gallery the home page renders, with every picture labelled as one kind or the other,
//       because a proposal mistaken for the shipped app would be a false claim (CLAUDE.md §1.3).
//
// Every image was extracted, not redrawn, from a PDF already in public/docs:
//   shipped    rekhon-screens.pdf   (pdfimages -png, pages 6, 17, 22, 25, 27)
//   proposals  rekhon-design-v4.pdf (pdfimages -png, page 4)
// The amounts on screen are test fixtures, not anybody's finances.
//
// Changelog:
//   2026-12-26 — Created.

/** The two kinds of picture. The label is printed on each one. */
export const showcaseKind = {
  shipped: 'Shipped screen',
  proposal: 'Design proposal',
}

const shippedSize = { width: 461, height: 1000 }
const proposalSize = { width: 720, height: 1520 }

/**
 * The gallery.
 *
 * Input:  none — this is data.
 * Output: { title, intro, link: { to, label }, items[] }. Each item is
 *         { src, width, height, title, caption, kind }; `caption` also serves as the image's alt text.
 */
export const showcase = {
  title: 'Rekhon on screen',
  intro:
    'Rekhon is my offline money app for Android. Five of these screens are the app as it ships, recorded by its own tests. The last three are from a redesign I drew and have not adopted.',
  link: { to: '/rekhon', label: 'What the app does' },
  items: [
    {
      src: '/media/rekhon/dashboard.webp',
      ...shippedSize,
      title: 'Dashboard',
      caption: 'The dashboard leads with what is safe to spend and lists every deduction behind the figure.',
      kind: showcaseKind.shipped,
    },
    {
      src: '/media/rekhon/assistant-refusal.webp',
      ...shippedSize,
      title: 'The assistant declining',
      caption: 'Asked something the records cannot answer, the assistant says so instead of guessing.',
      kind: showcaseKind.shipped,
    },
    {
      src: '/media/rekhon/what-if.webp',
      ...shippedSize,
      title: 'What if?',
      caption: 'The simulator compares prepaying a loan with investing, and ranks which debt to clear first.',
      kind: showcaseKind.shipped,
    },
    {
      src: '/media/rekhon/consents.webp',
      ...shippedSize,
      title: 'Consents',
      caption: 'Each optional feature is off until allowed, and shows when consent was given or withdrawn.',
      kind: showcaseKind.shipped,
    },
    {
      src: '/media/rekhon/budgets.webp',
      ...shippedSize,
      title: 'Budgets',
      caption: 'Each budget shows what is left and where the month will finish at the current rate.',
      kind: showcaseKind.shipped,
    },
    {
      src: '/media/rekhon/proposal-home.webp',
      ...proposalSize,
      title: 'Home, redrawn',
      caption: 'The proposed home screen: one large figure, a net worth chart and a watchlist.',
      kind: showcaseKind.proposal,
    },
    {
      src: '/media/rekhon/proposal-investments.webp',
      ...proposalSize,
      title: 'Investments, redrawn',
      caption: 'The proposed investments screen, with a money-weighted return beside the current value.',
      kind: showcaseKind.proposal,
    },
    {
      src: '/media/rekhon/proposal-spending.webp',
      ...proposalSize,
      title: 'Spending, redrawn',
      caption: 'The proposed spending report, comparing each category with its usual month.',
      kind: showcaseKind.proposal,
    },
  ],
}
