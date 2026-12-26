// Content for /services and the home page's "Need something built?" section.
//
// Why:  the site spoke only to employers. Somebody with a business problem had to work out from project
//       names whether they could hire me, and then face an empty email.
// What: what I build, in the client's words, each with a project they can look at, and the questions a
//       first message should answer.
// Result: a visitor can match their problem to a service, check the proof, and write in one click.
//
// Every service names proof that is on this site and is my own work. Phone agents are left out on
// purpose: they are my employer's product (CortexCraft.ai), so I do not offer them privately here.
// No prices, delivery times or guarantees: none has been decided, so none is stated.
//
// Changelog:
//   2026-12-26 — Created.

import { profile, projects } from './portfolio.js'

/** Input: slug - string. Output: { name, to } for a project link; a slug that stops existing fails the build. */
const proof = (slug) => ({ name: projects.find((p) => p.slug === slug).name, to: `/works/${slug}` })

// What a first message should say. The page lists these, and the email opens with them.
const questions = [
  'What should it do, in a sentence or two?',
  'Who will use it, and how do they do this job today?',
  'Is there anything it has to work with: a website, a spreadsheet, another system?',
  'When do you need it, and is there a budget in mind?',
]

/**
 * The email link, with the subject and the questions filled in.
 * Input: none. Output: a mailto: URL.
 */
function enquiryLink() {
  const body = ['Hi Harish,', '', ...questions.flatMap((q) => [q, '', ''])].join('\r\n')
  return `mailto:${profile.email}?subject=${encodeURIComponent('Project enquiry')}&body=${encodeURIComponent(body)}`
}

export const services = {
  metaTitle: 'Android, web and AI app developer in Bengaluru',
  metaDescription:
    'Need an app or an automation? I build Android apps, websites, business tools, AI assistants and forecasting dashboards. See a project like yours.',

  title: 'Need something built?',
  intro:
    'I build apps and automations for people and small businesses. Pick the one closest to your problem and look at a project like it.',

  // Outcome first, technology last: the reader is buying the first part.
  items: [
    {
      id: 'android',
      title: 'An Android app',
      text: 'Your idea as an app people can install. It can work offline, read receipts with the camera, and keep private data on the phone.',
      proof: [proof('rekhon'), proof('grocerygo')],
    },
    {
      id: 'web',
      title: 'A website or business tool',
      text: 'A landing page for your business, or a tool with logins, records and a dashboard in place of a shared spreadsheet.',
      proof: [proof('taskflow')],
    },
    {
      id: 'assistant',
      title: 'An assistant that knows your data',
      text: 'Ask a question in plain words and get an answer drawn from your own records and documents.',
      proof: [proof('fingraph-ai')],
    },
    {
      id: 'automation',
      title: 'Automation for repeat work',
      text: 'The steps somebody repeats every day, done by software, with a person approving anything that matters.',
      proof: [proof('jiraflow-agent')],
    },
    {
      id: 'forecasting',
      title: 'Sales and stock forecasting',
      text: 'What is likely to sell, when to reorder and how much to hold, worked out from your sales history.',
      proof: [proof('stocksense-ai')],
    },
  ],

  proofLabel: 'See:',

  enquiry: {
    title: 'What to put in your first message',
    text: 'Short answers are fine, and so is "I do not know yet". The button opens an email with these questions in it.',
    questions,
    label: 'Email me about a project',
    href: enquiryLink(),
  },
}
