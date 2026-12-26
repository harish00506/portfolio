// Single source of truth for all portfolio content.
// Edit text, projects, skills and links here. Components read from this file.

// Site-level config used for SEO metadata, canonical URL and structured data.
// `url` is the single source of truth for the domain: the sitemap, robots.txt,
// canonical tags and JSON-LD are all generated from it. No trailing slash.
export const site = {
  url: 'https://www.harishg.com',
  ogImage: '/og-image.png', // 1200×630 image (add to /public for rich link previews)
}

export const profile = {
  name: 'Harish G',
  title: 'Agentic AI & Automation Engineer',
  tagline: 'I build voice agents, RAG pipelines and the Java, Python and JavaScript backends they run on.',
  availability: 'Open to AI, backend and full-stack roles.',
  clientPrompt: 'Need an app built?',
  location: 'Bengaluru, India',
  metaDescription:
    'Harish G is an Agentic AI & Automation Engineer in Bengaluru building Gemini Live voice agents, tool-calling systems and RAG with Python, FastAPI and Java.',
  email: 'harishgreddy.work@gmail.com',
  phone: '+91 7892855850',
  resumeUrl: '/resume.pdf',
  photo: '/profile.jpg',
  contactNote:
    'Hiring for AI, backend or full-stack work, or need an app or an automation built? Email me and tell me what you are working on.',
  socials: {
    github: 'https://github.com/harish00506/',
    linkedin: 'https://www.linkedin.com/in/harishgreddy/',
  },
  about: [
    'I have been a Software Developer at CortexCraft.ai since January 2026, after several years of freelance web and app work. I write backends in Spring Boot, Express.js and FastAPI, and connect them to LLMs, speech-to-text, text-to-speech and tool-calling agents.',
    'I work the way the repositories show: feature branches, a GitLab CI pipeline, and 132 pytest files on the voice-agent platform acting as the merge gate rather than an afterthought. On the AI side I keep the model constrained: tool calls go through declared functions, and extracted call data is coerced to its declared type before anything downstream trusts it.',
    'Most of what I build automates a job someone used to do by hand: dialling a lead list, taking a survey call, answering a banking question. I want to keep doing that in an AI engineering, backend or full-stack role.',
  ],
}

export const skills = [
  {
    group: 'Languages',
    items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'Kotlin', 'SQL'],
  },
  {
    group: 'Backend',
    items: ['Spring Boot', 'Express.js', 'Node.js', 'FastAPI', 'Celery', 'Alembic'],
  },
  {
    group: 'Frontend',
    items: ['React', 'Vite', 'Tailwind CSS', 'NextUI', 'Jetpack Compose'],
  },
  {
    group: 'Databases',
    items: ['PostgreSQL', 'MongoDB', 'Firebase', 'Neo4j', 'Supabase / pgvector', 'Redis'],
  },
  {
    group: 'AI / ML',
    items: [
      'LLM Integration',
      'RAG',
      'Context Management',
      'Agents & Tool Calling',
      'Output Guardrails',
      'Workflow Automation',
      'STT / TTS Systems',
      'Gemini Live',
      'LightGBM / Prophet',
    ],
  },
  {
    group: 'Tools',
    items: ['Git', 'GitLab', 'Docker', 'Postman', 'Android Studio', 'Figma'],
  },
  {
    group: 'Concepts',
    items: [
      'REST API Design',
      'System Design',
      'Modular Architecture',
      'JWT Auth & RBAC',
      'Query Optimisation',
    ],
  },
]

export const experience = [
  {
    role: 'Software Developer',
    company: 'CortexCraft.ai',
    period: 'Jan 2026 – Present',
    bullets: [
      'Built and maintain the voice-agent platform (589 of 626 commits on the SaaS platform, 67 of 75 on the core engine): Gemini Live phone agents over Twilio and Plivo, with per-agent RAG grounding, prompt generation, transcripts and an external REST API that other products call.',
      'Shipped LeadCall AI on that platform: multi-tenant outbound calling with Celery dial and callback workers, pitch documents re-indexed for RAG, Alembic-migrated PostgreSQL and a React dashboard.',
      'Own production reliability of the call pipeline: fixed outbound routing, added reconnect handling for dropped Gemini sockets, and traced a Docker TLS failure to NAT hairpinning.',
      'Design prompt frameworks, guardrails and agent orchestration with tool calling and safe escalation, so model output is constrained rather than trusted.',
      'Lead author (172 of 192 commits) on the multilingual farmer survey platform. Migrated it off a Node backend onto FastAPI, swapped Sarvam for Google STT/TTS behind a config-driven registry covering 24 locales, and put it on Jenkins CI without interrupting live surveys.',
      'Work AI into the delivery process itself, including an agent that turns Jira tickets into reviewed pull requests.',
    ],
  },
  {
    role: 'Freelance Web & App Developer',
    company: 'Self-Employed',
    period: '2023 – 2026',
    bullets: [
      'Built responsive landing pages and small business websites for local clients using React and Vite.',
      'Delivered small full-stack apps and automation scripts (Python / Node.js) tailored to client workflows.',
      'Handled ad-hoc bug fixes, feature additions and deployment support on a per-project freelance basis.',
    ],
  },
]

// Categories used for the project filter tabs.
export const projectCategories = ['All', 'AI', 'Full-Stack', 'ML', 'Mobile']

// Each project carries a STAR case study (Situation · Task · Action · Result).
// Flagship projects additionally include `action.samples`: real excerpts from each project's
// repo, trimmed for length. Screenshots live in screenshots.js, keyed by slug.
export const projects = [
  {
    slug: 'rekhon',
    name: 'Rekhon',
    featured: true,
    metaTitle: 'Rekhon: Offline-First Android Personal Finance',
    metaDescription:
      'Android personal-finance app that shows its working: every figure cites the rule that produced it. Fully offline, encrypted on device, exact paise maths.',
    categories: ['Mobile', 'AI'],
    note: 'Open source, dual-licensed',
    blurb:
      'Android personal-finance app that shows its working — every figure cites the rule and version that produced it. Fully offline and encrypted on the device, with no account and no server. Rupees are integer paise end to end, and a custom lint rule fails the build if a floating-point type ever holds an amount.',
    highlights: [
      'Every figure cites the rule id and version behind it, so an answer given months ago stays reproducible',
      'Exact paise arithmetic, enforced by a custom Android Lint rule that fails the build rather than a reviewer who must spot it',
      'Receipt OCR and bank-SMS parsing run on the device, behind per-feature consent that is off by default and revocable',
    ],
    tags: [
      'Kotlin',
      'Jetpack Compose',
      'Room / SQLCipher',
      'Hilt',
      'ML Kit',
      'Coroutines / Flow',
      'Android Keystore',
      'Gradle',
    ],
    links: { github: 'https://github.com/harish00506/Rekhon' },
    // The project's own page: what the app is, as opposed to this page, which is how it was built.
    // Shown on the home page's lead card. One of the gallery's images (see showcase.js for its source).
    cover: { src: '/media/rekhon/reports.webp', width: 461, height: 1000 },
    appPage: '/rekhon',
    // The documents page. Listed here for the same reason as appPage: an audit found it with one
    // inbound link against three or more for every other page on the site.
    docsPage: '/rekhon/docs',
    // The design proposals. Same story, found by the same check after they were split out.
    designPage: '/rekhon/design',
    // Its pages wear the app's green instead of the site's carmine: `.world-<name>` in src/index.css.
    world: 'rekhon',
    details: {
      role: 'Sole author',
      team: 'Solo project',
      timeline: 'July 2026 to present',
      commits: '349 of 350',
      responsibilities: [
        'Module graph: 60 Gradle modules on a one-way feature → domain → data/core dependency rule',
        'Deterministic wealth engines: amortisation, XIRR, allocation and concentration',
        'On-device encryption: SQLCipher keyed from the Android Keystore',
        'Capture pipeline: ML Kit receipt OCR and bank-SMS parsing behind revocable consent',
      ],
    },
    diagram: {
      title: 'A receipt becomes a cited figure',
      steps: [
        { label: 'Photo', does: 'You photograph a receipt.', detail: 'feature/transactions' },
        { label: 'On-device OCR', does: 'ML Kit reads the text on the phone itself, with no network call.', detail: 'ml/ocr (ML Kit)' },
        { label: 'Classification', does: 'Your own past choices, then built-in rules, suggest a category.', detail: 'domain/engines/classification' },
        { label: 'Exact paise', does: 'The amount is kept as whole paise, never as a decimal.', detail: 'core/model/Money.kt' },
        { label: 'Encrypted write', does: 'The transaction is saved to an encrypted database on the phone.', detail: 'core/database (Room + SQLCipher)' },
        { label: 'Rule evaluation', does: 'Rules turn transactions into figures, and each figure names its rule.', detail: 'ai/rules + domain/engines/insight' },
        { label: 'Dashboard + widget', does: 'You see the result in the app and on the home screen.', detail: 'feature/dashboard, widget' },
      ],
      stores: ['SQLCipher (Room)', 'Proto DataStore', 'Android Keystore'],
    },
    // Status lanes come from the repo's own records: CHANGELOG.md epic headers for what shipped,
    // and the ADRs named below for what is open, designed or blocked. `asOf` is the date of the
    // last commit the lanes were read from, so a stale roadmap is visible rather than implied.
    roadmap: {
      version: '0.13.9',
      asOf: '2026-10-10',
      source: 'Rekhon CHANGELOG.md and docs/adr/ on the public dev branch',
      lanes: [
        {
          id: 'shipped',
          label: 'Shipped and verified',
          items: [
            { title: 'Epic 0 — Foundations and the AI blueprint', ref: 'v0.1.0' },
            { title: 'Epic 1 — Foundation and core platform', ref: 'issues 1.1–1.10' },
            { title: 'Epic 2 — Onboarding, security and accounts', ref: 'v0.2.0' },
            { title: 'Epic 3 — Transactions and capture', ref: 'v0.3.0' },
            { title: 'Epic 4 — Categorisation and budgets', ref: 'v0.4.0' },
            { title: 'Epic 5 — Dashboard, export and widget', ref: 'v0.5.0' },
            { title: 'Epic 6 — Wealth: loans and investments', ref: 'v0.6.0' },
            { title: 'Epic 7 — Goals and emergency fund', ref: 'v0.7.0' },
            { title: 'Epic 8 — Backup and restore', ref: 'v0.8.0' },
            { title: 'Epic 9 — AI core engines', ref: 'v0.9.0' },
            { title: 'Epic 10 — Advisor and chat', ref: 'v0.10.0' },
            { title: 'Epic 11 — Privacy and security hardening', ref: 'issues 11.1–11.7' },
            { title: 'Epic 12 — Quality, testing and release', ref: 'v0.12.0' },
            { title: 'Epic 13 — Expansion', ref: 'v0.13.0' },
          ],
        },
        {
          id: 'current',
          label: 'Most recent committed work',
          items: [
            {
              title: '`import_batches` exists, and the wipe is checked rather than trusted',
              detail:
                'Closed the import-batch finding ADR-0074 had left open, and put a coverage check behind the wipe instead of taking it on trust.',
              ref: 'ADR-0078',
              href: 'https://github.com/harish00506/Rekhon/blob/main/docs/adr/0078-import-batches-exists-and-the-wipe-is-checked-not-trusted.md',
            },
            {
              title: 'The GST figure is stored, and `null` is not zero',
              detail: 'An absent tax figure and a zero tax figure are different claims, so they stopped sharing a representation.',
              ref: 'ADR-0077',
              href: 'https://github.com/harish00506/Rekhon/blob/main/docs/adr/0077-the-gst-figure-is-stored-and-null-is-not-zero.md',
            },
            {
              title: 'The engine registry is reconciled, and now checked',
              detail: 'The registry had drifted from the engines it lists; the reconciliation is now enforced rather than periodic.',
              ref: 'ADR-0076',
              href: 'https://github.com/harish00506/Rekhon/blob/main/docs/adr/0076-the-engine-registry-is-reconciled-and-now-checked.md',
            },
          ],
        },
        {
          id: 'open',
          label: 'Open findings',
          items: [
            {
              title: 'Orphaned receipt blobs',
              detail: 'Opened by ADR-0078 while closing the import-batch finding from ADR-0074.',
              ref: 'ADR-0078',
              href: 'https://github.com/harish00506/Rekhon/blob/main/docs/adr/0078-import-batches-exists-and-the-wipe-is-checked-not-trusted.md',
            },
          ],
        },
        {
          id: 'designed',
          label: 'Designed, not built',
          items: [
            {
              title: 'Account Aggregator integration',
              detail:
                'The design landed and one reserved source value shipped with it, because the enum had to be right before data existed. The integration itself is not built.',
              ref: 'ADR-0074, v0.13.5',
              href: 'https://github.com/harish00506/Rekhon/blob/main/docs/adr/0074-aa-is-designed-and-the-reserved-source-value-had-to-ship-now.md',
            },
          ],
        },
        {
          id: 'blocked',
          label: 'Blocked',
          items: [
            {
              title: 'iOS through Kotlin Multiplatform',
              detail:
                '“Android-free” turned out not to mean “KMP-portable”. Money is the blocker: the exact-paise type is the part that does not port, which makes this a rewrite of the one thing that must not change.',
              ref: 'ADR-0075, v0.13.6',
              href: 'https://github.com/harish00506/Rekhon/blob/main/docs/adr/0075-android-free-is-not-kmp-portable-and-money-is-the-blocker.md',
            },
          ],
        },
      ],
    },
    reflection: [
      'Account Aggregator is designed and one reserved value has shipped, but the integration itself is not built (ADR-0074).',
      'iOS through Kotlin Multiplatform is blocked rather than scheduled, and the blocker is Money: the exact-paise type is the part that does not port (ADR-0075).',
      'ADR-0078 closed the import-batch finding and opened one of its own, on orphaned receipt blobs.',
      'Publish the golden-file vectors for the wealth engines, so a reader can re-run the money maths without building the app.',
    ],
    star: {
      // The STAR labels stay as kickers; these become the page's h2s, because "Situation" is a
      // structure label and nobody searches for it.
      headings: {
        situation: 'Why a personal finance app should show its working',
        task: 'Building an offline finance app whose figures can be checked',
        action: 'Exact paise, on-device encryption and 60 Kotlin modules',
        result: 'Fourteen epics, 3,822 tests and a public repository',
      },
      situation:
        'Most finance apps hand you a number with no way to check it: a health score, a projection, a “you can afford this” — with no statement of what was measured or what it was measured against. A figure you cannot check is a verdict. The apps that do explain themselves generally want your bank credentials and a server round trip to do it, which is a steep price for arithmetic that a phone can do on its own.',
      task:
        'Build a finance app where every figure is checkable and nothing about the money leaves the device. That makes two things non-negotiable rather than nice to have: the numbers must be exact, and the rule behind each one must be addressable — a specific id at a specific version — so an answer stays reproducible months later.',
      action: {
        narrative:
          'The app is 60 Gradle modules on a one-way dependency rule (feature → domain → data/core), with the engines as pure Kotlin that cannot import Android — so the money maths is unit-testable without a device, and 355 test files holding 3,822 tests run on the JVM. Money is integer paise end to end: a custom Android Lint module flags any floating-point declaration with a monetary name and fails the build, because binary floating point cannot represent 0.10 and the error is too small to notice until a reconciliation disagrees. Room sits on SQLCipher under a key held in the Android Keystore. ML Kit reads receipts and, with explicit consent that is off by default and revocable, bank SMS is parsed into proposed entries — neither leaves the phone. Financial thresholds are versioned JSON rows in ai/rules rather than constants in code, and every insight cites the rule id and version that produced it. 77 ADRs record why each of these is the way it is. The wealth maths is where the determinism requirement bites hardest, and XIRR is the clearest case.',
        samples: [
          {
            filename: 'domain/engines/investment/.../Xirr.kt',
            language: 'Kotlin',
            code: `// XIRR is normally NPV(r) = Σ cf · (1+r)^(−d/365), solved by Newton-Raphson from a guess.
// Both halves are hostile to exactness: the fractional exponent has no exact decimal form,
// so an implementation reaches for Double; and Newton's answer depends on the starting guess.
//
// Substituting x = (1+r)^(1/365) and multiplying through by x^dMax clears every division:
//     F(x) = Σ cf_i · x^(dMax − d_i)
// — a polynomial with whole-number exponents, so BigDecimal.pow is all it needs.
private fun bisect(
    signAtLow: Int,
    values: List<Long>,
    exponents: List<Int>,
): BigDecimal {
    var low = X_LOW
    var high = X_HIGH
    // Fixed iteration count over a literal bracket, with no early exit: no guess to depend
    // on and no tolerance branch to drift, so the same flows give the same basis points on
    // every machine and every build. Slower than Newton, and it does not care.
    repeat(ITERATIONS) {
        val mid = low.add(high).divide(TWO, CONTEXT)
        if (polynomialAt(mid, values, exponents).signum() == signAtLow) {
            low = mid
        } else {
            high = mid
        }
    }
    return low.add(high).divide(TWO, CONTEXT)
}`,
          },
        ],
      },
      result: {
        narrative:
          'Fourteen epics are built and verified — foundation, onboarding and security, capture, categorisation and budgets, dashboard and export, wealth, goals, backup, the AI core engines, the advisor and chat, privacy hardening, release quality and expansion — at v0.13.9, with the most recent committed work dated 10 October 2026. Eleven account types roll up into a daily net-worth snapshot; credit cards carry their billing cycle and utilisation; loans amortise to the rupee; holdings carry dated lots and a money-weighted return. The source is public on purpose — the central claim is that nothing about your money leaves your device, and that is not something a store listing can prove.',
        metrics: [
          { value: '3,822', label: 'tests across 355 files' },
          { value: '11', label: 'account types in one net worth' },
          { value: '60', label: 'modules, one-way dependencies' },
        ],
      },
    },
  },
  {
    slug: 'cortexcraft-voice-agent',
    name: 'CortexCraft Voice Agent',
    featured: true,
    metaTitle: 'CortexCraft Voice Agent: Gemini Live Phone Agents',
    metaDescription:
      'Gemini Live phone agents over Twilio and Plivo: campaign dispatch, post-call extraction and webhooks. 589 of 626 commits on the SaaS platform.',
    categories: ['AI'],
    note: 'In production at CortexCraft.ai',
    blurb:
      'Production platform for building and running Gemini Live phone agents. It gives you a dashboard to configure them, Twilio and Plivo call handling, RAG document grounding, saved transcripts, and an external REST API so other products can drive calls.',
    highlights: [
      'Gemini Live agents on phone lines (Twilio + Plivo) and a browser test channel',
      'Per-agent RAG document upload, search and prompt generation',
      'External REST API, so other products (CRMs, dialers) run calls through it',
    ],
    tags: ['Python', 'FastAPI', 'Gemini Live', 'Twilio', 'Plivo', 'WebSocket', 'RAG', 'React', 'Docker'],
    links: {},
    details: {
      role: 'Software Developer, CortexCraft.ai',
      team: '5 contributors',
      timeline: 'May 2026 to present',
      commits: '589 of 626 (SaaS platform) + 67 of 75 (core engine)',
      responsibilities: [
        'Campaign runner and outbound call dispatch',
        'Gemini Live session handling in the core engine',
        'Post-call transcript extraction and customer webhooks',
        'Call-pipeline reliability: routing, socket reconnects, TLS',
      ],
    },
    diagram: {
      title: 'An outbound call, end to end',
      steps: [
        { label: 'Dashboard', does: 'A customer sets up a calling campaign: an agent and a list of contacts.', detail: 'frontend/app (Next.js)' },
        { label: 'Campaign API', does: 'The campaign is saved, then scheduled to run now or later.', detail: 'campaigns/routes.py' },
        { label: 'Worker tick', does: 'A timed job picks the next contacts to call, within the campaign’s limits.', detail: 'campaigns/runner_service.py' },
        { label: 'Gemini Live call', does: 'Gemini Live listens and speaks as the agent.', detail: 'core engine: gemini_live/client.py' },
        { label: 'Phone network', does: 'The call audio travels to and from the person’s phone.', detail: 'Twilio or Plivo' },
        { label: 'Post-call extraction', does: 'Gemini reads the transcript and pulls out the answers needed.', detail: 'calls/extraction_service.py' },
        { label: 'Customer webhook', does: 'Those answers are sent to the customer’s own system.', detail: 'webhooks/emit.py' },
      ],
      stores: ['PostgreSQL', 'Redis'],
    },
    reflection: [
      'Move agent document search from Postgres full-text to embeddings, so agents match meaning rather than exact words.',
      'Write an incident report for every production fix, not only the NAT hairpinning one.',
    ],
    star: {
      headings: {
        situation: 'Why every client wanted the same voice agent with a different script',
        task: 'Making an AI phone agent configuration rather than code',
        action: 'Gemini Live over Twilio and Plivo, with per-agent RAG grounding',
        result: 'One FastAPI platform behind several shipped products',
      },
      situation:
        'Every client wanted the same thing with a different script: an AI that answers or places phone calls, knows their documents, and hands a transcript back to whatever system they already run. Rebuilding that stack per client would have meant maintaining the same telephony and streaming bugs in several places at once.',
      task:
        'Build one platform where an agent is configuration rather than code: created from a dashboard or an API, grounded in uploaded documents, reachable over more than one telephony provider, and drivable by external systems.',
      action: {
        narrative:
          'I built a FastAPI + React platform where each agent is a JSON config plus a folder of RAG documents. A prompt generator turns that config into the full system prompt and the inbound/outbound greetings. Calls stream over a WebSocket to Gemini Live, with separate Twilio and Plivo handlers behind one interface and a browser channel for testing without burning call minutes; transcripts are written back into each agent’s conversation store. An external REST API exposes agent creation and call placement, so other products consume the platform instead of forking it. Most of the work was production reliability: fixing outbound-call routing, adding reconnect handling for Gemini 1006 socket drops, tightening goodbye detection so calls end cleanly, and tracing a Docker TLS failure to NAT hairpinning on a self-hosted domain.',
        samples: [
          {
            filename: 'voice-agent-core-engine/backend/src/gemini_live/client.py',
            language: 'Python',
            code: `# One Gemini Live session per phone call: audio in, audio out, text alongside.
while True:
    config = self._live_config(include_language_code=include_language_code)
    connected = False
    try:
        async with self.client.aio.live.connect(model=self.model, config=config) as session:
            connected = True
            await _maybe_call(session_open_callback)
            event_queue: asyncio.Queue = asyncio.Queue()
            tasks = [
                asyncio.create_task(self._send_audio_loop(session, audio_input_queue, event_queue)),
                asyncio.create_task(self._send_text_loop(session, text_input_queue, event_queue)),
                asyncio.create_task(self._receive_loop(session, event_queue, audio_output_callback, audio_interrupt_callback)),
            ]
            # ... stream events until the call ends, then cancel the tasks
    except Exception as exc:
        if not connected and include_language_code and _language_code_rejected(exc):
            # The 3.1 Live preview may refuse SpeechConfig.language_code:
            # retry once without it so the PSTN call still connects.
            include_language_code = False
            continue
        raise`,
          },
        ],
      },
      result: {
        narrative:
          'One platform now backs several shipped products instead of several codebases. The multi-tenant lead dialer, KisanVoice’s phone surveys and client-specific agents all run on it, so a fix to the call pipeline reaches every one of them at once.',
        metrics: [
          { value: 'Live', label: 'phone agents in client deployments' },
          { value: '1 API', label: 'drives every product' },
          { value: '132', label: 'pytest files gate each merge' },
        ],
      },
    },
  },
  {
    slug: 'leadcall-ai',
    name: 'LeadCall AI',
    featured: true,
    metaTitle: 'LeadCall AI: Multi-Tenant AI Calling SaaS',
    metaDescription:
      'Multi-tenant outbound-calling SaaS on a voice-agent platform, with Celery dial workers, pitch-document RAG and Excel lead import.',
    categories: ['AI', 'Full-Stack'],
    note: 'Built at CortexCraft.ai',
    blurb:
      'Multi-tenant outbound-calling SaaS built on the voice-agent platform. Upload a lead list and a pitch document, and Celery workers dial through the platform API, sync transcripts back and keep each tenant’s leads and credentials apart.',
    highlights: [
      'Celery dial and callback workers that call through the voice-agent platform API',
      'Pitch documents re-indexed for RAG so the script matches what the client sells',
      'Excel lead import, transcript sync and call-log export on Alembic-migrated PostgreSQL',
    ],
    tags: ['Python', 'FastAPI', 'Celery', 'Alembic', 'PostgreSQL', 'React', 'RAG', 'Docker Compose'],
    links: {},
    star: {
      headings: {
        situation: 'Why lead lists go uncalled, and it is not the conversation',
        task: 'A lead list and a pitch document should be enough to run a campaign',
        action: 'Celery dial and callback workers over an Alembic-migrated PostgreSQL',
        result: 'Multi-tenant outbound calling without the client touching telephony',
      },
      situation:
        'Small teams sit on lead lists they never call. The blocker is not the conversation. It is the operations around it: dialing at the right pace, knowing which calls actually finished, and keeping one client’s data away from another’s.',
      task:
        'Build a service where uploading a lead list and a pitch document is enough to run a calling campaign, with each tenant’s leads, credentials and call history kept separate.',
      action: {
        narrative:
          'LeadCall AI is FastAPI + PostgreSQL with Alembic migrations and a React dashboard. It does not run its own telephony: it dials through the CortexCraft voice-agent platform’s external API, and each tenant stores its own platform URL and an encrypted API key. Celery workers handle dialing and webhook callbacks, leads arrive by Excel import, and pitch documents are cleared and re-indexed for RAG so the agent’s script matches what the client sells. Transcripts sync back per call, and the call log exports for the client.',
      },
      result: {
        narrative:
          'A lead list and a pitch document become a running campaign with per-call transcripts and an exportable call log, without the client operating any telephony of their own.',
      },
    },
  },
  {
    slug: 'kisanvoice-ai',
    name: 'KisanVoice AI',
    featured: true,
    metaTitle: 'KisanVoice AI: Multilingual Voice Surveys',
    metaDescription:
      'WhatsApp voice surveys for farmers in 24 locales, 10 of them Indian, on FastAPI with Google speech-to-text, text-to-speech and Gemini answer matching.',
    categories: ['AI', 'Full-Stack'],
    note: 'Deployed, built at CortexCraft.ai',
    blurb:
      'WhatsApp survey platform that lets farmers answer by voice in their own language. A config-driven language registry covers 24 locales (10 Indian) over Google STT/TTS, with WhatsApp Flows for long option sets, phone-call surveys through the voice-agent platform, and a real-time admin dashboard.',
    highlights: [
      '24 locales from a config-driven registry, 10 of them Indian, with no redeploy to add one',
      'Migrated the platform off a Node backend and off Sarvam onto FastAPI + Google STT/TTS',
      '172 of the repo\u2019s 192 commits; Jenkins CI, Docker Compose deploys',
    ],
    tags: ['Python', 'FastAPI', 'React', 'MongoDB', 'WhatsApp Flows', 'Google STT/TTS', 'Plivo', 'Socket.io', 'Jenkins', 'Docker'],
    links: {}, // add { github: '...' } / { live: '...' } when ready
    details: {
      role: 'Lead author, CortexCraft.ai',
      team: '3 contributors',
      timeline: 'March to August 2026',
      commits: '172 of 192',
      responsibilities: [
        'FastAPI backend that replaced the Node.js one',
        'Google speech-to-text and text-to-speech services',
        'Config-driven language registry (24 locales)',
      ],
    },
    diagram: {
      title: 'A voice answer on WhatsApp, end to end',
      steps: [
        { label: 'WhatsApp webhook', detail: 'routes/whatsapp_routes.py' },
        { label: 'Session controller', detail: 'controllers/whatsapp/whatsapp_controller.py' },
        { label: 'Speech to text', detail: 'services/google_stt_service.py' },
        { label: 'Answer matching', detail: 'services/gemini_llm_service.py' },
        { label: 'Next question', detail: 'services/survey_engine.py' },
        { label: 'Text to speech', detail: 'services/tts_service.py' },
        { label: 'Reply on WhatsApp', detail: 'services/whatsapp_api_service.py' },
      ],
      stores: ['MongoDB'],
    },
    reflection: [
      'Delete the leftover Sarvam guard module, which nothing imports any more.',
      'Consolidate the duplicated WhatsApp route and controller modules into one of each.',
      'Stream WhatsApp survey answers to the dashboard live; today only phone-call events are pushed.',
    ],
    star: {
      headings: {
        situation: 'Why rural field surveys exclude the people they are meant to reach',
        task: 'Letting farmers answer a survey by voice, in their own language',
        action: 'WhatsApp voice notes through Google STT and TTS across 24 locales',
        result: 'A multilingual voice survey platform without the literacy barrier',
      },
      situation:
        'Field surveys of rural farmers are slow, expensive and exclude people who cannot read or fill in forms. Enumerators travel village to village, and language barriers across regions make consistent data collection hard.',
      task:
        'Build a platform that lets farmers answer surveys in their own language by voice over a channel they already use, WhatsApp, while giving administrators a real-time view of incoming responses and a way to verify audio quality.',
      action: {
        narrative:
          'I built the system on the WhatsApp Business API: inbound voice notes are transcribed, auto-translated, and run through conditional survey logic that picks the next question, with the reply synthesised back in the farmer\u2019s language. Long option sets go out as WhatsApp Flows with pagination rather than unusable text menus, and option matching survives imperfect speech through fuzzy and semantic fallback matching. A React dashboard with an audio QC workflow and Excel export receives live call events over Socket.io. Two migrations did the most for the platform: I replaced the Node backend with FastAPI so Python is the single backend, and moved STT/TTS from Sarvam to Google Cloud behind a config-driven language registry \u2014 adding a locale is now a config row, not a deploy. Phone surveys route through the CortexCraft voice-agent platform, and Jenkins drives the build.',
        samples: [
          {
            filename: 'backend-python/app/services/language_registry_service.py',
            language: 'Python',
            code: `# JSON defaults + MongoDB admin overrides, merged into one alias index.
# Adding a language is a config row, not a deploy.
for raw in config.get("languages") or []:
    code = str(raw.get("code") or "").strip().lower()
    if not code:
        continue
    merged = _apply_env_tts_overrides(raw)
    if code in override_by_code:
        merged = _deep_merge(merged, override_by_code[code])
        merged["code"] = code

    canonical = str(merged.get("canonicalName") or code).strip().lower()
    profiles_by_iso[code] = merged
    profiles_by_canonical[canonical] = merged

    for alias in (code, canonical, str(merged.get("locale") or "").lower()):
        if alias:
            alias_to_iso[alias] = code`
          },
        ],
      },
      result: {
        narrative:
          'A deployed multilingual survey platform that removes the literacy barrier. Farmers answer by voice in their own language and administrators verify responses as they arrive. 172 of the repository\u2019s 192 commits are mine, across a backend migration and an STT/TTS provider swap done without losing the running surveys.',
        metrics: [
          { value: '24', label: 'locales set up for voice surveys' },
          { value: '10', label: 'of them Indian' },
          { value: '1 row', label: 'of config to add another' },
        ],
      },
    },
  },
  {
    slug: 'stocksense-ai',
    name: 'StockSense AI',
    featured: false,
    metaTitle: 'StockSense AI: ML Demand Forecasting',
    metaDescription:
      'Item-level demand forecasting with LightGBM and Prophet, turned into safety stock, reorder points, EOQ and ABC classes behind a FastAPI service.',
    categories: ['ML', 'Full-Stack'],
    blurb:
      'ML-powered demand-forecasting and stock-optimisation platform: safety stock, reorder points, ABC classification and EOQ optimisation with interactive dashboards.',
    highlights: [
      'Time-series forecasting with LightGBM & Prophet models',
      'Safety stock, reorder points and EOQ / ABC optimisation',
      'FastAPI backend with React + Streamlit dashboards',
    ],
    tags: ['Python', 'FastAPI', 'LightGBM', 'Prophet', 'PostgreSQL', 'React', 'Streamlit', 'Docker'],
    links: { github: 'https://github.com/harish00506/Inventory_Prediction' },
    details: {
      team: 'Solo',
      timeline: 'February to April 2026',
      commits: '8 of 8 + 2 of 2 (two repositories)',
    },
    star: {
      headings: {
        situation: 'Overstocking ties up cash, and stockouts lose the sale',
        task: 'Turning a demand forecast into an actual stocking decision',
        action: 'LightGBM and Prophet forecasts, then safety stock, reorder points and EOQ',
        result: 'Sales history converted into an actionable inventory policy',
      },
      situation:
        'Retailers lose money at both ends of inventory: overstocking ties up cash, while stockouts lose sales. Manual reorder rules cannot keep up with seasonal, item-level demand.',
      task:
        'Forecast demand per item and turn those forecasts into concrete inventory decisions: how much safety stock to hold, when to reorder, and which items matter most.',
      action: {
        narrative:
          'I built a forecasting service with LightGBM and Prophet for item-level time-series prediction, then layered classic inventory science on top: safety stock, reorder points, EOQ and ABC classification. A FastAPI backend serves the models and a React + Streamlit dashboard lets users explore forecasts and optimisation output interactively. The stack is Dockerised for deployment.',
      },
      result: {
        narrative:
          'A decision-support platform that converts raw sales history into actionable stocking policy, surfaced through interactive dashboards.',
      },
    },
  },
  {
    slug: 'fingraph-ai',
    name: 'FinGraph AI',
    featured: true,
    metaTitle: 'FinGraph AI: Graph + Vector RAG Assistant',
    metaDescription:
      'Banking assistant that fuses pgvector semantic search with Neo4j relationships and answers with Groq, behind JWT and bcrypt authentication.',
    categories: ['AI', 'Full-Stack'],
    blurb:
      'Banking assistant over a Neo4j relationship graph. pgvector semantic search finds the relevant customers, loans and chats, Neo4j enriches every match with its relationships, and Groq writes the answer. JWT + bcrypt authentication guards the admin and audit APIs.',
    highlights: [
      'Hybrid retrieval: pgvector similarity search enriched with Neo4j relationships',
      'MiniLM embeddings from Hugging Face, answers generated with Groq',
      'JWT + bcrypt authentication, with ADMIN-only admin and audit routes',
    ],
    tags: ['Node.js', 'Express', 'React', 'Neo4j', 'Supabase pgvector', 'Hugging Face', 'Groq', 'JWT'],
    links: { github: 'https://github.com/harish00506/BankChat-AI' },
    details: {
      team: 'Solo',
      timeline: 'January 2026',
    },
    diagram: {
      title: 'A question, end to end',
      steps: [
        { label: 'Chat UI', does: 'Someone types a question about a customer or a loan.', detail: 'frontend/src/api/chat.api.js' },
        { label: 'Chat route', does: 'The server receives the question and hands it to the chat service.', detail: 'api/routes/chat.routes.js' },
        { label: 'Embed question', does: 'The question becomes a list of numbers that captures its meaning.', detail: 'services/embedding.service.js' },
        { label: 'Vector search', does: 'pgvector finds up to five customers, loans or chats closest in meaning.', detail: 'db/supabase/driver.js' },
        { label: 'Graph enrichment', does: 'Neo4j adds what each match is linked to, such as who holds a loan.', detail: 'services/vector.service.js' },
        { label: 'Customer profile', does: 'If the question is about one customer, their details and loans are added.', detail: 'services/chat.service.js' },
        { label: 'Groq answer', does: 'The model writes a reply from the data collected above.', detail: 'services/llm.service.js' },
      ],
      stores: ['Neo4j', 'Supabase pgvector'],
    },
    reflection: [
      'Put JWT middleware on /api/chat and take the role from the verified token, not the request body.',
      'Mount the audit writer, so every question is actually logged.',
    ],
    star: {
      headings: {
        situation: 'Banking questions are about relationships, which vector search misses',
        task: 'Retrieve by meaning, then ground every result in the graph',
        action: 'A Neo4j graph plus pgvector semantic search, answered by Groq',
        result: 'A banking assistant whose answers carry their relationships',
      },
      situation:
        'Banking questions are about relationships: which customer holds which loan, what they asked before, how their records connect. Plain vector search finds similar text but loses those links, so answers come back plausible and unanchored.',
      task:
        'Build an assistant that retrieves by meaning and then grounds each result in the graph of customers, loans and conversations.',
      action: {
        narrative:
          'I modelled users, loans and chats as a Neo4j graph and mirrored their text into Supabase pgvector with MiniLM embeddings from Hugging Face. A question is embedded, matched by similarity above a threshold, and every match is enriched with a Cypher query for its relationships (a loan’s borrower, a user’s loans and chats) before Groq writes the answer. Authentication is JWT with bcrypt-hashed passwords stored in Neo4j, and the admin and audit APIs require the ADMIN role.',
        samples: [
          {
            filename: 'backend/src/services/vector.service.js',
            language: 'JavaScript',
            code: `// Embed the question, find similar items in pgvector, then enrich each hit from Neo4j.
async function semanticSearch(query, contentType = null, limit = 5) {
  const queryEmbedding = await generateEmbedding(query);

  const vectorResults = await searchSimilar({
    queryEmbedding,
    contentType,
    limit,
    threshold: 0.3,
  });

  if (vectorResults.length === 0) {
    return [];
  }

  return enrichWithGraphData(vectorResults);
}`,
          },
        ],
      },
      result: {
        narrative:
          'A banking assistant whose answers carry the relationships behind them, not just the closest matching text.',
      },
    },
  },
  {
    slug: 'jiraflow-agent',
    name: 'JiraFlow Agent',
    featured: false,
    metaTitle: 'JiraFlow Agent: Jira Ticket to Pull Request',
    metaDescription:
      'An agent that turns a Jira ticket into a branch, a code change and a pull request, with human review as the merge gate.',
    categories: ['AI'],
    blurb:
      'Agent that picks up a Jira ticket, makes the change in the repository and opens a pull request against it. One branch per ticket, with human review still the merge gate.',
    highlights: [
      'Jira ticket → branch → code change → pull request',
      'One ai/scrum-<id> branch per ticket, traceable back to the issue',
      'The agent proposes and a human merges, so it never pushes to main',
    ],
    tags: ['Python', 'React', 'Vite', 'Jira API', 'GitHub API', 'LLM Agents'],
    links: { github: 'https://github.com/harish00506/jira_test_AI' },
    details: {
      team: 'Solo',
      timeline: 'January to February 2026',
    },
    star: {
      headings: {
        situation: 'Small tickets cost a context switch, not engineering time',
        task: 'Automating the path from a Jira ticket to a pull request',
        action: 'An LLM agent that branches per ticket and opens a pull request',
        result: 'Small tickets close as reviewable pull requests',
      },
      situation:
        'A large share of any backlog is small, unambiguous tickets: a copy fix, a colour change, a missing prop. Each one still costs a context switch: read the ticket, branch, edit, push, open a PR.',
      task:
        'Automate the mechanical path from ticket to pull request for changes small enough to describe completely, without letting an agent write to the main branch.',
      action: {
        narrative:
          'I built an agent that reads a Jira/SCRUM ticket, locates the files it describes, applies the change, and opens a pull request from a dedicated `ai/scrum-<id>` branch whose commit message cites the ticket. The repository history is the proof, because every change arrived as a reviewed PR from its own ticket branch. The design point is the boundary: the agent proposes and a human merges, so a wrong edit costs a rejected PR rather than a broken main branch.',
      },
      result: {
        narrative:
          'Small tickets close as reviewable pull requests without a context switch, and every automated change is traceable to the issue that asked for it.',
      },
    },
  },
  {
    slug: 'zentrax',
    name: 'Zentrax',
    featured: false,
    metaTitle: 'Zentrax: Local AI Desktop Assistant',
    metaDescription:
      'Privacy-first Windows desktop assistant with Whisper speech recognition, MediaPipe gesture control and a local LLM through Ollama.',
    categories: ['AI'],
    blurb:
      'FRIDAY-inspired Windows desktop assistant enabling voice commands and gesture-based control, with local LLM execution for privacy-focused automation.',
    highlights: [
      'Whisper STT + LLM intent recognition (Ollama)',
      'Gesture control via MediaPipe with fallback pipelines',
      'Real-time WebSocket monitoring dashboard',
    ],
    tags: ['Python', 'Whisper', 'MediaPipe', 'WebSocket', 'Ollama', 'Docker'],
    links: { github: 'https://github.com/harish00506/Zentrax' },
    details: {
      timeline: 'October 2025 to March 2026',
      commits: '12 of 16',
    },
    star: {
      headings: {
        situation: 'A cloud assistant that controls your machine is a privacy problem',
        task: 'A desktop assistant whose intelligence runs locally',
        action: 'A local LLM through Ollama, Whisper speech recognition and MediaPipe gestures',
        result: 'Voice and gesture desktop control that keeps data on the device',
      },
      situation:
        'Cloud voice assistants send everything you say to a server. For a personal desktop assistant that controls your machine, that is both a privacy and a latency problem.',
      task:
        'Build a privacy-first desktop assistant that runs its intelligence locally and supports both voice and gesture control.',
      action: {
        narrative:
          'I built a Windows assistant that runs an LLM locally through Ollama, uses Whisper for on-device STT and intent recognition, and adds hands-free gesture control via MediaPipe with fallback pipelines for reliability. A WebSocket dashboard provides real-time monitoring, and the components are containerised with Docker.',
      },
      result: {
        narrative:
          'A fully local voice-and-gesture assistant that keeps data on-device while automating desktop tasks.',
      },
    },
  },
  {
    slug: 'taskflow',
    name: 'TaskFlow',
    featured: false,
    metaTitle: 'TaskFlow: Spring Boot Productivity App',
    metaDescription:
      'Full-stack productivity app with Spring Boot REST APIs, a DTO-based architecture, PostgreSQL and a Vite + TypeScript front end.',
    categories: ['Full-Stack'],
    blurb:
      'Full-stack productivity app: Spring Boot REST APIs with a DTO-based architecture over PostgreSQL, and a Vite + TypeScript front end.',
    highlights: [
      'Clean REST APIs with DTO-based design',
      'PostgreSQL persistence behind Spring Boot',
      'Task prioritisation and tracking in a Vite + TypeScript UI',
    ],
    tags: ['Java', 'Spring Boot', 'Vite', 'TypeScript', 'PostgreSQL'],
    links: { github: 'https://github.com/harish00506/task_tracker' },
    details: {
      timeline: 'May to July 2025',
      commits: '8 of 9',
    },
    star: {
      headings: {
        situation: 'Task apps are easy to start and hard to keep maintainable',
        task: 'A clear contract between the API and the database',
        action: 'A DTO-based Spring Boot API over PostgreSQL with a Vite front end',
        result: 'A maintainable full-stack app with persistence split from the API',
      },
      situation:
        'Task apps are easy to start and hard to keep maintainable as the data and feature set grow.',
      task:
        'Build a productivity app with a clean, maintainable backend and a clear contract between the API and the database.',
      action: {
        narrative:
          'I designed a Spring Boot backend around DTOs, so the API contract stays separate from the persistence model, backed by PostgreSQL, with a Vite + TypeScript front end for prioritising and tracking tasks.',
      },
      result: {
        narrative:
          'A maintainable full-stack productivity app with a clean split between persistence and API contracts.',
      },
    },
  },
  {
    slug: 'grocerygo',
    name: 'GroceryGo',
    featured: false,
    metaTitle: 'GroceryGo: Jetpack Compose Grocery App',
    metaDescription:
      'Android grocery-list app in Kotlin with Jetpack Compose, MVVM, and Firebase Authentication and Realtime Database.',
    categories: ['Mobile'],
    blurb:
      'Android grocery-list app built with Kotlin and Jetpack Compose, with Firebase Authentication and Realtime Database behind an MVVM architecture.',
    highlights: [
      'Jetpack Compose UI with ViewModel-held screen state (MVVM)',
      'Firebase Authentication and Realtime Database',
      'Final project of my Internshala Android development training',
    ],
    tags: ['Kotlin', 'Jetpack Compose', 'Firebase'],
    links: { github: 'https://github.com/harish00506/grossory-app' },
    details: {
      team: 'Solo',
      timeline: 'June to July 2025',
      commits: '4 of 4',
    },
    star: {
      headings: {
        situation: 'A shared grocery list falls apart across two phones',
        task: 'An Android grocery list with sign-in and data kept in the cloud',
        action: 'Jetpack Compose with MVVM, Firebase Auth and Realtime Database',
        result: 'A working Compose and Firebase app, and where I learned MVVM',
      },
      situation:
        'Grocery lists live in chat threads and scraps of paper, and they fall apart as soon as two people shop for the same household.',
      task:
        'Build a modern Android app for managing grocery lists, with sign-in and data kept in the cloud.',
      action: {
        narrative:
          'I built the app in Kotlin with Jetpack Compose for a declarative UI and an MVVM structure, with ViewModels holding screen state. Firebase Authentication handles sign-in and the Realtime Database stores the lists.',
      },
      result: {
        narrative:
          'A working Compose + Firebase grocery app, and the project where I learned MVVM on Android.',
      },
    },
  },
]

// Projects shown on the Home page (in `projects` order).
export const featuredProjects = projects.filter((p) => p.featured)

// What a project's figures may be: something the work does or has, with a number. Commit counts belong in
// `details`, and a technology name is not a result; a project with neither simply shows no figures.

// The /works page: its intro, and the two groups. Hiring advice agrees on three to six strong projects,
// so the featured ones lead at full size and the rest follow as shorter cards.
export const worksPage = {
  title: 'Work',
  intro:
    'Voice agents, retrieval systems and the backends behind them, plus an Android app. Each case study covers the problem, how it was built, and what shipped. Where the code is public, the card links to it.',
  groups: [
    { id: 'main', title: 'Main projects', layout: 'full', includes: (p) => Boolean(p.featured) },
    { id: 'smaller', title: 'Smaller and earlier projects', layout: 'compact', includes: (p) => !p.featured },
  ],
}

// The figures under the home page's headline. Each names a metric a case study already states, so the
// number has one definition; a slug or index that stops matching fails the build.
export const homeProof = [
  { slug: 'cortexcraft-voice-agent', metric: 0 },
  { slug: 'kisanvoice-ai', metric: 0 },
  { slug: 'rekhon', metric: 0 },
].map(({ slug, metric }) => {
  const project = projects.find((p) => p.slug === slug)
  return { slug, name: project.name, ...project.star.result.metrics[metric] }
})

// Look up a single project by its URL slug (used by the detail page + prerender).
export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug)
}

// The pages one project spans, in reading order, as [{ to, label }]: the case study first, then
// whichever of appPage / docsPage / designPage it has. Empty for a project with only a case study.
// Why: Rekhon is four pages, and a Laws of UX audit (Mental Model) found none of them showed the
// other three or which one you were on. ProjectSubNav renders this list on all four, so the set and
// its labels have one definition.
export function projectPages(project) {
  const extra = [
    [project.appPage, 'What the app does'],
    [project.docsPage, 'The documents'],
    [project.designPage, 'Design proposals'],
  ].filter(([to]) => to)
  if (!extra.length) return []
  return [{ to: `/works/${project.slug}`, label: 'Case study' }, ...extra.map(([to, label]) => ({ to, label }))]
}

// The colour world a page belongs to: a project's `world` on any of that project's pages, else null.
// Why: one rule, so the prerendered HTML, the page transition and the share cards agree on the colour.
// Input: pathname - string, with or without a trailing slash. Output: string or null.
export function worldFor(pathname) {
  const page = pathname.replace(/\/+$/, '') || '/'
  return projects.find((p) => p.world && projectPages(p).some(({ to }) => to === page))?.world ?? null
}

export const education = {
  degree: 'B.E. in Information Science & Engineering',
  school: 'Vivekananda Institute of Technology, Bangalore',
  achievements: [
    'Built and deployed AI-powered and full-stack applications, tested with users.',
    'Strong experience in backend optimisation, debugging and scalable system design.',
    'Practise a disciplined delivery workflow: feature branches, conventional commits, and automated tests in CI as the merge gate.',
  ],
}
