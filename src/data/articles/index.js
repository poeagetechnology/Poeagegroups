// Article metadata only (safe to import on listing pages). Bodies are loaded per article.
export const categories = ['Corporate News', 'Technology', 'Robotics', 'Artificial Intelligence', 'Construction', 'Infrastructure', 'Business Consulting', 'E-Commerce', 'Enterprise IT', 'Digital Marketing', 'CRM', 'Industry Insights']

export const articles = [
  {
    slug: 'e-commerce-rules-january-2027-seller-checklist',
    title: 'India’s e-commerce rules change on 1 January 2027: a seller’s checklist',
    seoTitle: 'E-Commerce Rules 2027 in India: Seller Checklist',
    description: 'The amended Consumer Protection (E-Commerce) Rules start on 1 January 2027. What marketplace sellers must disclose, how discounts change, and what to fix first.',
    category: 'E-Commerce', brands: ['hub', 'web-services'], keyword: 'e-commerce rules 2027 India', intent: 'Informational: sellers checking new duties',
    published: '2026-12-28', updated: '2026-12-28', minutes: 4,
  },
  {
    slug: 'contract-staffing-labour-code-employer-guide',
    title: 'Contract staffing under the new labour code: what employers should check',
    seoTitle: 'Contract Labour Rules: OSH Code Guide for Employers',
    description: 'How India’s OSH Code changes contract staffing: the 50-worker threshold, the core-activity rule, wage liability and questions to ask a staffing contractor.',
    category: 'Business Consulting', brands: ['nexus', 'builders'], keyword: 'contract labour OSH Code threshold', intent: 'Informational: employers planning contract staffing',
    published: '2026-12-28', updated: '2026-12-28', minutes: 5,
  },
  {
    slug: 'is-your-process-ready-for-robotics',
    title: 'Is your process ready for a robot? Six questions to answer first',
    seoTitle: 'Is Your Process Ready for Robotic Automation?',
    description: 'Six practical questions that show whether a factory task suits a robot, a simpler fixture or no automation yet, with a worked payback example.',
    category: 'Robotics', brands: ['technology', 'it-solutions'], keyword: 'robotic automation feasibility', intent: 'Commercial research: manufacturers considering automation',
    published: '2026-12-28', updated: '2026-12-28', minutes: 5,
  },
  {
    slug: 'compare-house-construction-quotations',
    title: 'How to compare house construction quotations line by line',
    seoTitle: 'How to Compare House Construction Quotations',
    description: 'Two quotations for the same house can describe different buildings. How to compare scope, specification, measurement and payment stages before you sign.',
    category: 'Construction', brands: ['builders'], keyword: 'compare construction quotations', intent: 'Commercial research: owners choosing a builder',
    published: '2026-12-28', updated: '2026-12-28', minutes: 5,
  },
  {
    slug: 'crm-pipeline-stages-small-sales-team',
    title: 'Setting up CRM pipeline stages a small team will actually use',
    seoTitle: 'CRM Pipeline Stages for a Small Sales Team',
    description: 'Most small teams need five CRM stages, each with an exit test. A practical setup, the four fields worth making compulsory and a weekly review routine.',
    category: 'CRM', brands: ['crm', 'digital-marketing'], keyword: 'CRM pipeline stages', intent: 'Informational: teams adopting a CRM',
    published: '2026-12-28', updated: '2026-12-28', minutes: 4,
  },
  {
    slug: 'seo-aeo-geo-what-is-different',
    title: 'SEO, AEO and GEO: what is really different, and what is not',
    seoTitle: 'SEO vs AEO vs GEO: What Is Really Different?',
    description: 'Three acronyms, mostly one job. What Google says about AI search, which tactics are not needed, and where a business should put its effort in 2027.',
    category: 'Digital Marketing', brands: ['digital-marketing', 'web-services'], keyword: 'SEO vs AEO vs GEO', intent: 'Informational: owners evaluating AI search advice',
    published: '2026-12-28', updated: '2026-12-28', minutes: 4,
  },
]
export const articleBySlug = Object.fromEntries(articles.map((a) => [a.slug, a]))
export const articlePath = (a) => `/insights/${a.slug}/`
