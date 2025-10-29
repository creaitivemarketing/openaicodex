const trainingPackages = [
  {
    id: 'starter',
    name: 'Starter Launchpad',
    level: 'Beginner',
    price: 1499,
    durationWeeks: 4,
    description:
      'Foundational gen-AI literacy for owners and teams beginning their automation journey.',
    outcomes: [
      'Team onboarding to prompt design and safe use guidelines',
      'Template library for day-to-day marketing and operations',
      'Roadmap for identifying high-impact automation candidates'
    ]
  },
  {
    id: 'growth',
    name: 'Growth Accelerator',
    level: 'Intermediate',
    price: 3299,
    durationWeeks: 6,
    description:
      'Hands-on build weeks delivering tailored no-code automations and assistants for SMB workflows.',
    outcomes: [
      'Custom AI assistant for knowledge retrieval and client communication',
      'Automation blueprints that integrate with existing SaaS tools',
      'Team workshops on evaluating and iterating LLM use-cases'
    ]
  },
  {
    id: 'scale',
    name: 'Scale Command Center',
    level: 'Advanced',
    price: 6299,
    durationWeeks: 8,
    description:
      'Enterprise-grade governance, multi-agent orchestration, and analytics to scale creative production.',
    outcomes: [
      'Multi-agent pipelines for research, ideation, and SEO-ready content',
      'Observability dashboards with human-in-the-loop guardrails',
      'Executive enablement on AI roadmap and ROI measurement'
    ]
  }
];

const serviceCatalog = [
  {
    id: 'assistants',
    name: 'Custom AI Assistants',
    summary:
      'Design, prompt, and deploy domain-specialist assistants for support, sales, and operations teams.',
    capabilities: [
      'Tone-of-voice aligned copywriting assistants',
      'Onboarding concierges for customer success',
      'Internal knowledge retrieval copilots'
    ]
  },
  {
    id: 'automation',
    name: 'Workflow Automations',
    summary:
      'No-code and low-code automations connecting CRMs, CMS, and data sources to AI models.',
    capabilities: [
      'Lead enrichment and routing automations',
      'Meeting intelligence summaries and follow-ups',
      'Asynchronous content scheduling and publishing'
    ]
  },
  {
    id: 'research',
    name: 'Insight & Research Agents',
    summary:
      'Autonomous research, trend-tracking, and competitive analysis pipelines with human approval loops.',
    capabilities: [
      'Market intelligence digests',
      'Competitive feature tracking',
      'Voice-of-customer clustering'
    ]
  },
  {
    id: 'seo',
    name: 'LLM SEO Programs',
    summary:
      'Semantic search optimization and long-form authority content tuned for AI-first discovery.',
    capabilities: [
      'Programmatic content briefs',
      'Content clustering and internal linking strategies',
      'Answer engine optimization and monitoring'
    ]
  }
];

const automationPlaybooks = [
  {
    id: 'content-engine',
    title: 'Content Engine Orchestration',
    headline: 'Co-create SEO-rich multimedia assets in hours, not weeks.',
    steps: [
      'Ideation agent drafts topics seeded by live search gaps',
      'Research agent compiles citations and fact-checks',
      'Content agent produces on-brand long-form articles and social snippets',
      'Editorial workflow routes drafts for review and publication'
    ]
  },
  {
    id: 'revenue-pilot',
    title: 'Revenue Operations Pilot',
    headline: 'Automate lead routing, follow-ups, and proposals with human oversight.',
    steps: [
      'Data sync automation enriches inbound leads',
      'Qualification assistant scores and segments prospects',
      'Proposal generator drafts custom decks with dynamic pricing',
      'Analytics board reports conversion lift and handoff quality'
    ]
  }
];

const faqs = [
  {
    question: 'How quickly can my team start seeing value?',
    answer:
      'Beginner packages deliver guided quick wins in under four weeks, while advanced programs layer in analytics and governance over eight weeks.'
  },
  {
    question: 'What platforms do you support for no-code LLMs?',
    answer:
      'We configure popular orchestration platforms, including Zapier, Make, n8n, Airtable Automations, and vector-enabled CMS extensions.'
  },
  {
    question: 'Do you offer ongoing support?',
    answer:
      'Yes. Retainer options include prompt maintenance, agent monitoring, and quarterly roadmap reviews to keep initiatives aligned with new model capabilities.'
  }
];

module.exports = { trainingPackages, serviceCatalog, automationPlaybooks, faqs };
