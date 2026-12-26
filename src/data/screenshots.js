// Screenshots of the projects, keyed by project slug.
//
// Why:  a project list of words asks a reader to take ten projects on trust. A screen shows one exists.
// What: the pictures for the Work page cards and the case studies. The first one goes on the card.
// Result: a project with an entry here shows its screens in both places; one without shows text only.
//
// Every picture is the project's own code, run from its public repository with the sample data that
// repository ships (or, for TaskFlow, sample tasks typed in). None shows a customer. JiraFlow's is its
// public pull request list on GitHub. The files are in public/projects/<slug>/; the prerender fails if
// one is missing. CortexCraft's products (the voice agent, LeadCall and KisanVoice) are left out until
// the owner has the company's permission to show them.
//
// Changelog:
//   2026-12-26 — Created. Replaces the empty `action.screenshots` fields in portfolio.js.

/** Every screenshot: { [slug]: [{ src, width, height, caption }] }. `caption` is also the alt text. */
export const screenshots = {
  'stocksense-ai': [
    {
      src: '/projects/stocksense-ai/forecast.webp',
      width: 1440,
      height: 868,
      caption: 'A daily sales forecast with its likely range, on the sample data that comes with the project.',
    },
    {
      src: '/projects/stocksense-ai/inventory.webp',
      width: 1440,
      height: 868,
      caption: 'How much stock to hold: expected demand, a safety buffer, and a suggested order.',
    },
    {
      src: '/projects/stocksense-ai/abc-analysis.webp',
      width: 1440,
      height: 823,
      caption: 'ABC analysis: which products bring in most of the revenue, so they get stocked first.',
    },
  ],
  'fingraph-ai': [
    {
      src: '/projects/fingraph-ai/graph.webp',
      width: 1440,
      height: 900,
      caption: 'The sample bank as a graph: advisors, their clients, and each client\u2019s accounts, loans and cards.',
    },
    {
      src: '/projects/fingraph-ai/chat.webp',
      width: 1440,
      height: 900,
      caption: 'The chat screen. An advisor picks a client, then asks about their records in plain words.',
    },
  ],
  'jiraflow-agent': [
    {
      src: '/projects/jiraflow-agent/pull-requests.webp',
      width: 1100,
      height: 688,
      caption: 'Pull requests the agent opened from Jira tickets in a test repository. Each title is the ticket\u2019s own wording.',
    },
  ],
  zentrax: [
    {
      src: '/projects/zentrax/dashboard.webp',
      width: 1440,
      height: 900,
      caption: 'The control screen: voice, gesture and game modes, with the commands listed on the right.',
    },
  ],
  taskflow: [
    {
      src: '/projects/taskflow/lists.webp',
      width: 800,
      height: 500,
      caption: 'Task lists, each with its progress.',
    },
    {
      src: '/projects/taskflow/tasks.webp',
      width: 960,
      height: 600,
      caption: 'One list, with a priority and a due date on every task.',
    },
  ],
}

/**
 * Why: most callers have a slug and some projects have no pictures.
 * Input: slug - string. Output: the project's screenshots, or an empty array.
 */
export function screenshotsFor(slug) {
  return screenshots[slug] ?? []
}
