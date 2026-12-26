// Content for the home page's "Rekhon on screen" gallery.
//
// Why:  the home page described ten projects in words and showed none of them. A recruiter who gives
//       the page a few seconds needs to see something that exists.
// What: eight screens of Rekhon as it is now.
// Result: the gallery the home page renders.
//
// Each image is a baseline recorded by the app's own screenshot tests, copied from
// feature/*/src/test/snapshots/images in the AI_personal_cfo repository at 5a1cd84 (2026-12-25) and
// converted to WebP. The amounts are test fixtures, not anybody's finances.
//
// WHEN THE APP'S DESIGN CHANGES, COPY THESE AGAIN from that folder. Do not take them from the PDFs in
// public/docs: those are dated copies, and using them put the retired design on the home page.
//
// Changelog:
//   2026-12-26 — Created, then replaced the same day with the screens recorded after the redesign.

const size = { width: 461, height: 1000 }

/**
 * The gallery.
 *
 * Input:  none — this is data.
 * Output: { title, world, intro, link: { to, label }, items[] }. Each item is
 *         { src, width, height, title, caption }; `caption` also serves as the image's alt text.
 */
export const showcase = {
  title: 'Rekhon on screen',
  world: 'rekhon', // its colours, wherever the gallery is shown
  intro:
    'Rekhon is my offline money app for Android. These are its current screens, recorded by the app\u2019s own tests with sample figures.',
  link: { to: '/rekhon', label: 'What the app does' },
  items: [
    {
      src: '/media/rekhon/home.webp',
      ...size,
      title: 'Home',
      caption: 'Home leads with one figure, what is safe to spend, and keeps the working one tap away.',
    },
    {
      src: '/media/rekhon/can-i-afford-this.webp',
      ...size,
      title: 'Can I afford this?',
      caption: 'The advisor answers in one word, then shows what it checked and what the purchase would move.',
    },
    {
      src: '/media/rekhon/ask-rekhon.webp',
      ...size,
      title: 'Ask Rekhon',
      caption: 'Asked something the records cannot answer, the assistant says so instead of guessing.',
    },
    {
      src: '/media/rekhon/reports.webp',
      ...size,
      title: 'Reports',
      caption: 'Reports open with what is left this month, then the plan and the usual pattern of spending.',
    },
    {
      src: '/media/rekhon/emergency-fund.webp',
      ...size,
      title: 'Emergency fund',
      caption: 'How full the cushion is, how many months it covers and what would finish it.',
    },
    {
      src: '/media/rekhon/debts.webp',
      ...size,
      title: 'Your debts',
      caption: 'Every debt in one place, costliest rate first, with what paying only the minimums would cost.',
    },
    {
      src: '/media/rekhon/add-transaction.webp',
      ...size,
      title: 'Add transaction',
      caption: 'Adding a spend takes an amount and a category. The rest is optional.',
    },
    {
      src: '/media/rekhon/things-you-own.webp',
      ...size,
      title: 'Things you own',
      caption: 'Renewals and warranties, with a repair-or-replace answer for the things past their expected life.',
    },
  ],
}
