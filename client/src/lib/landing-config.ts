/** Toggle sections here. Newsletter is nested in the footer. */
export const landingSections = {
  hero: true,
  marquee: true,
  problem: true,
  features: true,
  useCases: true,
  howItWorks: true,
  timeline: true,
  examples: true,
  integrations: false,
  testimonials: false,
  pricing: false,
  faq: true,
  finalCta: true,
  newsletter: false,
  footer: true,
} as const

const targets = {
  Product: ['features', '#features'],
  'How it works': ['howItWorks', '#how-it-works'],
  'Use cases': ['useCases', '#use-cases'],
  Examples: ['examples', '#examples'],
  Pricing: ['pricing', '#pricing'],
  FAQ: ['faq', '#faq'],
} as const satisfies Record<string, readonly [keyof typeof landingSections, string]>

export function sectionLinks(labels: readonly (keyof typeof targets)[]) {
  return labels.flatMap(label => {
    const [section, href] = targets[label]
    return landingSections[section] ? [{ label, href }] : []
  })
}
