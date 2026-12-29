import { routes } from './constants'
import { sectionLinks } from './landing-config'

/**
 * Single source of truth for every user-visible string on the landing page.
 *
 * How this file is organised
 * --------------------------
 *  1. SHORT LABELS - nav items, buttons, eyebrows, section headings, card
 *     titles, plan names, tags, FAQ questions. These are the strings that make
 *     the layout recognisable as this design.
 *  2. LONG COPY (`longCopy`) - every body paragraph, quote, feature line and
 *     FAQ answer, grouped in one object so the whole lot can be swapped in one
 *     pass. Each entry fills the same slot as the reference: same length, same
 *     line count.
 *  3. DATA - numbers, names, prices, roles, logo wordmarks. Same shape, edit in
 *     place.
 *
 * A "\n" inside a string is a hard line break, exactly where the design breaks
 * that line. Remove or move it if your words wrap differently.
 *
 * Replace the words here; no component needs to be touched.
 */

/* ------------------------------------------------------------------ */
/* 1. SHORT LABELS                                                     */
/* ------------------------------------------------------------------ */

export const brand = {
  name: 'workspace.ai',
  newsletterPlaceholder: 'you@example.com',
}

export const nav = {
  wordmark: 'workspace.ai',
  links: sectionLinks(['Product', 'How it works', 'Use cases', 'FAQ', 'Pricing']),
  signIn: 'Sign in',
  cta: 'Get Started',
}

export const hero = {
  eyebrow: 'Your personal workspace',
  title: ['Everything that matters.', 'In one place.'],
  primary: 'Get Started',
  secondary: 'See how it works',
  message: {
    subject: 'Campus Fellowship applications are open',
    body: 'Submit your application by Friday to be considered.',
    action: 'Apply for the campus fellowship',
  },
}

export const categoryStrip = {
  caption: 'Everything you need to keep track of',
  labels: [
    'Internships', 'Hackathons', 'Deadlines', 'Applications',
    'Events', 'Follow-ups', 'Scholarships', 'Announcements',
  ],
} as const

export const difference = {
  eyebrow: 'the difference',
  title: ['Your information is scattered.', 'Your workspace shouldn’t be.'],
  columns: [
    {
      title: 'Scattered information',
      tone: 'bad' as const,
      items: [
        'Important emails slip by',
        'Saved opportunities get lost',
        'New dates get buried in replies',
      ],
    },
    {
      title: 'Manual tracking',
      tone: 'bad' as const,
      items: [
        'You copy dates into a list',
        'You reread emails for next steps',
        'You plan your day across apps',
      ],
    },
    {
      title: 'With workspace.ai',
      tone: 'good' as const,
      items: [
        'Keep messages and notes together',
        'Link each action to its original item',
        'See upcoming deadlines in one timeline',
      ],
    },
  ],
}

export const features = {
  eyebrow: 'features',
  title: ['Everything you need', 'to stay on top of things.'],
  cards: [
    { title: 'Smart Capture', tone: 'ink' as const, shape: 'blob' as const },
    { title: 'Action Assessment', tone: 'green' as const, shape: 'scatter' as const },
    { title: 'Commitments', tone: 'amber' as const, shape: 'plus' as const },
    { title: 'Unified Timeline', tone: 'lavender' as const, shape: 'corners' as const },
  ],
}

export const useCases = {
  eyebrow: 'use cases',
  title: ['Built around the way', 'you work.'],
  entries: [
    { number: '001', title: 'For students', tone: 'lavender' as const, shape: 'corners' as const },
    { number: '002', title: 'For professionals', tone: 'green' as const, shape: 'scatter' as const },
    { number: '003', title: 'For freelancers', tone: 'amber' as const, shape: 'plus' as const },
  ],
}

export const howItWorks = {
  eyebrow: 'how it works',
  captions: [
    'Keep the original email within reach',
    'Spot the action and its deadline',
    'Link the task to the original message',
    'See what you have completed',
  ],
  title: ['From a fellowship email', 'to a submitted application.'],
  steps: [
    { title: 'Capture', source: 'Campus Office', subject: hero.message.subject, detail: hero.message.body, status: 'Saved to workspace' },
    { title: 'Assess', source: 'Action assessment', subject: hero.message.action, detail: 'The email asks you to submit an application by Friday.', status: 'Action needed' },
    { title: 'Commit', source: 'Commitments', subject: hero.message.action, detail: 'Linked to the Campus Office email', status: 'Due Friday' },
    { title: 'Review', source: 'Timeline', subject: 'Campus Fellowship application', detail: 'Friday · Application submitted', status: 'Completed' },
  ],
}

export const results = {
  eyebrow: 'unified timeline',
  title: 'What needs your attention?',
  left: {
    title: 'Plan your next move',
    kicker: 'Sort by deadline or priority.',
    cta: 'Get Started',
  },
  panel: {
    title: 'Timeline',
    subtitle: 'Example workspace',
    rows: [
      { group: 'Overdue', title: 'Send the revised proposal', kind: 'Commitment', date: 'Yesterday' },
      { group: 'Upcoming', title: 'Campus Fellowship applications close', kind: 'Opportunity', date: 'Friday' },
      { group: 'Completed', title: hero.message.action, kind: 'Commitment', date: 'Today' },
      { group: 'Undated', title: 'Draft meeting notes', kind: 'Commitment', date: 'No date' },
    ],
  },
}

export const examples = {
  eyebrow: 'examples',
  title: ['A closer look at everyday tasks'],
  items: [
    {
      title: 'Apply for a fellowship', badge: 'Student', tags: ['Opportunity', 'Application'],
      tone: 'lavender' as const, shape: 'blob' as const, source: 'Campus Office', subject: hero.message.subject,
      action: hero.message.action, date: 'Due Friday',
    },
    {
      title: 'Follow up after a meeting', badge: 'Professional', tags: ['Meeting notes', 'Follow-up'],
      tone: 'lavender' as const, shape: 'corners' as const, source: 'Project kickoff', subject: 'Share the rollout plan with the team.',
      action: 'Send the rollout plan', date: 'Due Monday',
    },
    {
      title: 'Deliver a client revision', badge: 'Freelancer', tags: ['Client feedback', 'Revision'],
      tone: 'green' as const, shape: 'scatter' as const, source: 'Client email', subject: 'Can you include a second design option?',
      action: 'Send the revised proposal', date: 'Due Thursday',
    },
  ],
}

export const toolsStrip = {
  caption: 'Works with your favorite tools',
  tools: ['Notion', 'Slack', 'Framer', 'Google Docs', 'Zapier', 'WordPress'],
}

export const testimonials = {
  eyebrow: 'testimonials',
  title: ['Loved by teams that', 'create content every day'],
  items: [
    { rating: '4,9', name: 'Emma Rodriguez', role: 'Content Strategist' },
    { rating: '5,0', name: 'Sarah Chen', role: 'Marketing Manager' },
    { rating: '5,0', name: 'David Miller', role: 'Startup Founder' },
  ],
}

export const pricing = {
  eyebrow: 'pricing',
  title: ['Choose the plan', 'that grows with you'],
  toggle: ['Monthly', 'Annual'],
  plans: [
    {
      name: 'Starter',
      tagline: 'For individuals and freelancers',
      price: '$12',
      cta: 'Get Started',
      featured: false,
      tone: 'lavender' as const,
      shape: 'corners' as const,
      features: ['AI writing assistant', 'Essential content templates', 'Rewrite and improve text', 'Standard support'],
    },
    {
      name: 'Pro',
      tagline: 'For creators and professionals',
      price: '$29',
      cta: 'Get Started',
      featured: true,
      badge: 'Popular',
      tone: 'green' as const,
      shape: 'scatter' as const,
      features: ['Advanced AI generation', 'Brand voice controls', 'Full template library', 'Priority content tools'],
    },
    {
      name: 'Team',
      tagline: 'For agencies and growing teams',
      price: '$79',
      cta: 'Get Started',
      featured: false,
      tone: 'amber' as const,
      shape: 'plus' as const,
      features: ['Shared workspace', 'Team collaboration tools', 'Unlimited team projects', 'Priority support'],
    },
  ],
}

export const faq = {
  eyebrow: 'faq',
  title: ['Frequently asked questions'],
  items: [
    { q: 'What is ' + brand.name + '?' },
    { q: 'Can I add items without syncing Gmail?' },
    { q: 'When does Gmail sync?' },
    { q: 'How does workspace.ai use my email?' },
    { q: 'What is a commitment?' },
    { q: 'Why can an application appear twice?' },
  ],
}

export const cta = {
  eyebrow: 'get started',
  title: ['What will you', 'keep track of first?'],
  primary: nav.cta,
  secondary: hero.secondary,
  terminal: [
    'Campus Fellowship',
    '> Email saved',
    '> Application due Friday',
    '+ Commitment linked',
    '> Application submitted',
    '+ Commitment complete',
  ],
}

/** Scattered pixel glyphs, positioned as fractions of the section box.
 *  Values are taken from the reference at 1350. */
const glyphs = [
  { x: 0.373, y: 0.015, tone: 'amber' as const, shape: 'plus' as const, size: 40 },
  { x: 0.176, y: 0.155, tone: 'green' as const, shape: 'scatter' as const, size: 40 },
  { x: 0.805, y: 0.155, tone: 'lavender' as const, shape: 'corners' as const, size: 40 },
  { x: 0.105, y: 0.567, tone: 'lavender' as const, shape: 'corners' as const, size: 40 },
  { x: 0.876, y: 0.57, tone: 'green' as const, shape: 'scatter' as const, size: 40 },
]

export const ctaGlyphs = glyphs

export const heroGlyphs = [
  { x: 0.1756, y: 0.1246, tone: 'ink' as const, shape: 'scatter' as const, size: 40 },
  { x: 0.3807, y: 0.0711, tone: 'ink' as const, shape: 'blob' as const, size: 40 },
  { x: 0.8052, y: 0.1246, tone: 'ink' as const, shape: 'corners' as const, size: 40 },
  { x: 0.1037, y: 0.435, tone: 'ink' as const, shape: 'plus' as const, size: 40 },
  { x: 0.8815, y: 0.435, tone: 'ink' as const, shape: 'scatter' as const, size: 40 },
]

export const footer = {
  accountLabel: 'your workspace',
  newsletterLabel: 'newsletter',
  newsletterTitle: 'Stay connected',
  newsletterCta: 'Join',
  columns: [
    { label: 'product', links: sectionLinks(['Product', 'Use cases', 'Examples', 'Pricing']) },
    { label: 'resources', links: sectionLinks(['How it works', 'FAQ']) },
    { label: 'workspace', links: [
      { label: 'Overview', href: routes.overview },
      { label: 'Inbox', href: routes.info },
      { label: 'Commitments', href: routes.commitments },
      { label: 'Opportunities', href: routes.opportunities },
      { label: 'Timeline', href: routes.timeline },
    ] },
  ],
  copyright: '\u00a9 ' + new Date().getFullYear() + ' ' + brand.name,
  backToTop: 'Back to top',
}

/* ------------------------------------------------------------------ */
/* 2. LONG COPY                                                        */
/*    Every paragraph below fills the same slot as the reference.      */
/*    Same length, same line count - replace the lot in one pass.      */
/* ------------------------------------------------------------------ */

export const longCopy = {
  hero:
    'From internship applications to important follow-ups, keep track of your information and commitments in one organized workspace.',

  difference:
    'An opportunity lands in your inbox. The deadline changes in a reply. Your next step is in a note.',

  features: {
    subtitle: 'From the first message to the day you finish the work.',
    cards: [
      'Sync recent Gmail messages when you choose, or add an item by hand.',
      'See whether an item needs action and what led to that suggestion.',
      'Turn an item into a task and track its progress until you finish.',
      'See deadlines, events and commitments together, sorted by date or priority.',
    ],
    kickers: [
      'Edit any imported item.',
      'You decide what to do next.',
      'Keep the original item in reach.',
      'Check overdue work first.',
    ],
  },

  useCases: {
    subtitle: 'See how a message becomes a concrete next step.',
    entries: [
      'Save a fellowship announcement alongside internships, scholarships and hackathons. Link a task to the fellowship so you can track your application and see when it’s due.',
      'After a meeting, save the email with your next steps. Turn the request for a revised proposal into a commitment, set a deadline and mark it complete once you send the revision.',
      'Keep a client’s feedback with the project details. Track the revised draft and the final delivery as separate commitments, each with its own deadline.',
    ],
  },

  howItWorks: {
    subtitle: 'See how one email becomes a commitment you can track.',
    steps: [
      'Save the fellowship email to your workspace so you can find it again.',
      'See what the email asks you to do and spot the Friday deadline.',
      'Create a commitment due Friday, linked to the original email.',
      'Check your timeline and mark the commitment complete after you apply.',
    ],
  },

  results: {
    subtitle: 'See deadlines, events and commitments together in one place.',
    leftBody: 'You submitted your application today. The fellowship stays open until Friday. Your timeline shows both, so you can tell what you finished and what is still open.',
  },

  examples: {
    subtitle: 'See how an email or a note becomes a commitment with a due date.',
    items: [
      'Save the announcement and link your application to it. When you are ready to apply, the original instructions are right there.',
      'Add a note from the kickoff meeting and set a Monday deadline to send the plan you promised.',
      'Keep the client feedback with the proposal deadline so you can check the request before sending the revision.',
    ],
  },

  testimonials: {
    subtitle: 'From marketers and founders to agencies and growing teams — it helps\npeople create better content faster, without sacrificing quality or consistency.',
    quotes: [
      'We tested several tools, but this one felt the most practical. It is fast,\nintuitive, and fits naturally into the way our small team already works.',
      'It cut our content creation time in half. What used to take hours now takes\nminutes, and the quality stays consistently high.',
      'The biggest win for us is consistency. Every email, post, and product update\nsounds like it comes from the same brand voice.',
    ],
  },

  pricing: {
    subtitle: 'Whether you’re creating content solo or collaborating with a team,\nthere’s a plan designed for your workflow.',
  },

  faq: {
    subtitle: 'How to save information, sync Gmail and track your commitments.',
    answers: [
      'workspace.ai is a personal workspace for emails, notes, opportunities and deadlines. Link an action to the item it came from and track it on your timeline.',
      'Yes. After signing in with Google, open Inbox and choose New Item. You can add information, an opportunity, an event or an announcement by hand.',
      'Choose Sync Gmail in Inbox to check recent messages. The sync can add new items, update existing ones and create commitments. Run it again when you want to check for new mail.',
      'Google sign-in requests read-only Gmail access. During sync, workspace.ai may send email details such as the subject and message snippet to an AI model through OpenRouter to classify the email or match it to an existing item.',
      'A commitment is an action you plan to take. For example, a fellowship announcement is an item. Applying by Friday is a commitment you can link to it and mark complete.',
      'The timeline tracks the opportunity and your commitment separately. After you apply, your commitment can appear in Completed while the application deadline stays in Upcoming.',
    ],
  },

  cta: 'Save an email or add a note, then give your next step a deadline.',

  footer: {
    blurb: 'Keep your information, commitments and deadlines together in one personal workspace.',
  },
}
