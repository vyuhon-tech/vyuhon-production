// data/insights.ts
// Editorial metadata for Vyuhon Insights. Article bodies live in data/insightBodies.ts.
// Every statistic in an article must trace to an entry in its `sources`.

import { INSIGHT_BODIES } from './insightBodies';

export interface InsightSource {
  title: string;
  publisher: string;
  year: string;
  url: string;
}

export interface InsightImage {
  src: string;
  alt: string;
  /** photographer name, credited on the article page */
  credit: string;
  /** photographer's Unsplash profile */
  creditUrl: string;
  /** the photo's Unsplash page */
  photoUrl: string;
}

export interface Insight {
  slug: string;
  cat: string;
  catClass: string;
  accentColor: string;
  /** publication month, e.g. "November 2026" */
  date: string;
  /** set when an existing piece was substantially revised */
  updated?: string;
  /** reading time, derived from the body's word count */
  rt: string;
  title: string;
  excerpt: string;
  featured?: boolean;
  author: string;
  takeaways: string[];
  sources: InsightSource[];
  image?: InsightImage;
}

const WPM = 230;
const AUTHOR = 'Vyuhon Editorial';

function readTime(html: string | undefined) {
  if (!html) return '1 min';
  const words = html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / WPM))} min`;
}

const unsplash = (src: string, alt: string, credit: string, handle: string, photoId: string): InsightImage => ({
  src: `/images/insights/${src}.jpg`,
  alt,
  credit,
  creditUrl: `https://unsplash.com/@${handle}`,
  photoUrl: `https://unsplash.com/photos/${photoId}`,
});

/* Shared sources ------------------------------------------------------ */
const MCKINSEY_2025: InsightSource = { title: 'The state of AI in 2025: Agents, innovation, and transformation', publisher: 'McKinsey & Company (QuantumBlack)', year: '2025', url: 'https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai' };
const GARTNER_AGENTS: InsightSource = { title: 'Gartner Predicts Over 40% of Agentic AI Projects Will Be Canceled by End of 2027', publisher: 'Gartner', year: '2025', url: 'https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027' };
const AI_INDEX_2026: InsightSource = { title: 'Artificial Intelligence Index Report 2026', publisher: 'Stanford Institute for Human-Centered AI', year: '2026', url: 'https://hai.stanford.edu/assets/files/ai_index_report_2026.pdf' };
const AI_INDEX_2025: InsightSource = { title: 'The 2025 AI Index Report', publisher: 'Stanford Institute for Human-Centered AI', year: '2025', url: 'https://hai.stanford.edu/ai-index/2025-ai-index-report' };
const PAIR: InsightSource = { title: 'People + AI Guidebook', publisher: 'Google PAIR', year: '2021', url: 'https://pair.withgoogle.com/guidebook/' };
const HAX: InsightSource = { title: 'Guidelines for Human-AI Interaction (CHI 2019)', publisher: 'Microsoft Research', year: '2019', url: 'https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/' };
const LOST_MIDDLE: InsightSource = { title: 'Lost in the Middle: How Language Models Use Long Contexts', publisher: 'Liu et al., Transactions of the ACL', year: '2023', url: 'https://arxiv.org/abs/2307.03172' };

const RAW: Omit<Insight, 'rt' | 'author'>[] = [
  {
    slug: 'why-enterprise-ai-projects-fail',
    cat: 'Strategy', catClass: 'purple', accentColor: 'var(--purple)',
    date: 'June 2025', updated: 'November 2026', featured: true,
    title: 'Why Most Enterprise AI Still Fails to Pay Off — and What the Top 6% Do Differently',
    excerpt: 'AI use is now near-universal, yet only a small minority of organisations can see it in their earnings. The research points to five operating failures — none of them about the model — and a clear set of habits that separate the leaders.',
    takeaways: [
      'Adoption is broad but impact is rare: in McKinsey’s 2025 survey only about 6% of organisations attribute more than 5% of EBIT to AI.',
      'The biggest differentiator is workflow redesign — 55% of AI high performers have fundamentally redesigned workflows, versus about 20% of others.',
      'Fund outcomes, not pilots: every initiative needs a named owner, a measured baseline, a production path and kill criteria before build begins.',
      'Data readiness and adoption are part of the build, not phases after it.',
    ],
    sources: [
      MCKINSEY_2025,
      { title: 'MIT report finds most AI business investments fail, reveals “GenAI Divide” (coverage of The GenAI Divide: State of AI in Business 2025, MIT Project NANDA)', publisher: 'Virtualization Review', year: '2025', url: 'https://virtualizationreview.com/articles/2025/08/19/mit-report-finds-most-ai-business-investments-fail-reveals-genai-divide.aspx' },
      { title: 'Gartner Predicts 30% of Generative AI Projects Will Be Abandoned After Proof of Concept By End of 2025', publisher: 'Gartner', year: '2024', url: 'https://www.gartner.com/en/newsroom/press-releases/2024-07-29-gartner-predicts-30-percent-of-generative-ai-projects-will-be-abandoned-after-proof-of-concept-by-end-of-2025' },
    ],
    image: unsplash('why-enterprise-ai-projects-fail', 'A team gathered around a whiteboard during a planning meeting', 'Vitaly Gariev', 'silverkblack', 'rgKX4o2xSqI'),
  },
  {
    slug: 'ai-model-lifecycle-risk',
    cat: 'Engineering', catClass: 'red', accentColor: '#DC2626',
    date: 'November 2026',
    title: 'Your AI Vendor Will Retire the Model You Depend On: Building for Model and Platform Churn',
    excerpt: 'On 30 November 2026 Anthropic retires Claude Sonnet 4.5 from its API and OpenAI shuts down Agent Builder. Neither is unusual — every AI feature depends on components with an end-of-life set by someone else. How to make deprecations a scheduled upgrade, not an outage.',
    takeaways: [
      'Model and platform retirements are routine: Claude Sonnet 4.5 (API) and OpenAI’s Agent Builder both reach end-of-life on 30 November 2026.',
      'Replacement models are rarely drop-in — formatting, refusals and tool-calling can change — and partner clouds may retire the same model on different dates.',
      'Pin model versions, keep prompts, workflows and evaluations in your own version control, and abstract the provider behind a thin internal layer.',
      'An evaluation suite turns a migration from guesswork into a measured upgrade; for regulated workloads, treat model changes as formal change management.',
    ],
    sources: [
      { title: 'Model deprecations', publisher: 'Anthropic (Claude Platform Docs)', year: '2026', url: 'https://platform.claude.com/docs/en/about-claude/model-deprecations' },
      { title: 'Deprecations', publisher: 'OpenAI API documentation', year: '2026', url: 'https://platform.openai.com/docs/deprecations' },
      { title: 'Partner model deprecations', publisher: 'Google Cloud documentation', year: '2026', url: 'https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/deprecations/partner-models' },
    ],
    image: unsplash('ai-model-lifecycle-risk', 'A close-up of a computer chip on a printed circuit board', 'Bermix Studio', 'bermixstudio', 'tTurhPw9bwQ'),
  },
  {
    slug: 'post-quantum-cryptography-deadlines',
    cat: 'Security', catClass: 'purple', accentColor: 'var(--purple)',
    date: 'November 2026',
    title: 'RSA Now Has an Expiry Date: What NIST’s Post-Quantum Deadline Means for Every Organisation',
    excerpt: 'NIST finalised its roadmap in October 2026: quantum-vulnerable public-key cryptography is deprecated after 2030 and disallowed after 2035. Why the deadline is closer than it looks, where the migration work really is, and a five-step programme to start this quarter.',
    takeaways: [
      'NIST’s final IR 8547 (27 October 2026) deprecates quantum-vulnerable public-key algorithms such as RSA and elliptic-curve cryptography after 2030 and disallows them after 2035.',
      'Governments are converging: the UK NCSC targets 2028 for discovery, 2031 for priority migrations and 2035 for completion; the EU roadmap asks for plans by end-2026 and high-risk migration by 2030.',
      '“Harvest now, decrypt later” means long-lived confidential data is exposed today, before any quantum computer exists.',
      'Start with a cryptographic inventory, prioritise by data lifetime and exposure, build crypto-agility and make PQC support a procurement requirement.',
    ],
    sources: [
      { title: 'NIST IR 8547: Transition to Post-Quantum Cryptography Standards (final)', publisher: 'NIST Computer Security Resource Center', year: '2026', url: 'https://csrc.nist.gov/pubs/ir/8547/final' },
      { title: 'NIST Report Provides Guidelines for Transition to Post-Quantum Cryptography Standards', publisher: 'NIST', year: '2026', url: 'https://www.nist.gov/news-events/news/2026/10/nist-report-provides-guidelines-transition-post-quantum-cryptography' },
      { title: 'FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard', publisher: 'NIST', year: '2024', url: 'https://csrc.nist.gov/pubs/fips/203/final' },
      { title: 'Timelines for migration to post-quantum cryptography', publisher: 'UK National Cyber Security Centre', year: '2025', url: 'https://www.ncsc.gov.uk/guidance/pqc-migration-timelines' },
      { title: 'Post-Quantum Cryptography (EU coordinated implementation roadmap)', publisher: 'European Commission', year: '2026', url: 'https://digital-strategy.ec.europa.eu/en/policies/post-quantum-cryptography' },
    ],
    image: unsplash('post-quantum-cryptography-deadlines', 'A red padlock resting on a black computer keyboard', 'FlyD', 'flyd2069', 'mT7lXZPjk7U'),
  },
  {
    slug: 'ai-power-constraint',
    cat: 'Strategy', catClass: 'purple', accentColor: 'var(--purple)',
    date: 'November 2026',
    title: 'Power Is the New Constraint on AI: What the IEA’s Outlook Means for Your AI Strategy',
    excerpt: 'The IEA now expects data-centre electricity use to roughly double by 2030, with AI driving most of the growth — and warns grids and supply chains may not keep up. What that means for capacity, cost, location and climate commitments, and why efficiency has become strategy.',
    takeaways: [
      'The IEA’s 2025 Energy and AI report projected data-centre electricity use more than doubling to around 945 TWh by 2030; its November 2026 outlook puts it at about 1,000 TWh under current policies.',
      'Grid constraints, equipment and chip shortages could slow buildout — showing up for buyers as capacity limits, regional availability and energy-linked pricing.',
      'Efficiency is now strategy: right-size models, cut wasted tokens, shift flexible workloads and measure energy alongside cost per outcome.',
      'Ask providers where capacity is guaranteed, how power is sourced and how energy costs flow into contracts.',
    ],
    sources: [
      { title: 'Energy and AI — Executive summary', publisher: 'International Energy Agency', year: '2025', url: 'https://www.iea.org/reports/energy-and-ai/executive-summary' },
      { title: 'World Energy Outlook 2026', publisher: 'International Energy Agency', year: '2026', url: 'https://www.iea.org/files/1027b259-ce5a-4f0d-8d03-3ba0338eaa18/WorldEnergyOutlook2026.pdf' },
      { title: 'IEA: Grid investment critical as data center electricity demand soars', publisher: 'CNBC', year: '2026', url: 'https://www.cnbc.com/2026/11/19/data-center-electricity-demand-iea.html' },
    ],
    image: unsplash('ai-power-constraint', 'Steel electricity transmission towers against the sky', 'Matthew Henry', 'matthewhenry', 'yETqkLnhsUI'),
  },
  {
    slug: 'ai-search-b2b-discovery',
    cat: 'Growth', catClass: 'amber', accentColor: '#B45309',
    date: 'November 2026',
    title: 'Half of B2B Buyers Now Start With an AI Chatbot. Is Your Company in the Answer?',
    excerpt: 'Business buyers increasingly ask AI assistants for recommendations and read synthesised answers instead of clicking through. What the research shows about the shift, what it changes for B2B growth teams, and a six-step playbook that doesn’t rely on gaming the models.',
    takeaways: [
      'G2’s 2026 research found 51% of B2B software buyers now start research with an AI chatbot more often than with Google — up from 29% a year earlier.',
      'Pew found Google users clicked a traditional result in 8% of visits when an AI summary appeared, versus 15% without one.',
      'Buyers are adding AI to their research rather than abandoning search: show up well in both.',
      'Audit how assistants describe you, publish specific answerable content, strengthen trusted third-party sources and measure share of voice in AI answers.',
    ],
    sources: [
      { title: 'In the Answer Economy, Don’t Win the Click — Win the Answer (G2 2026 AI Search Insight Report)', publisher: 'G2', year: '2026', url: 'https://company.g2.com/news/g2-research-the-answer-economy' },
      { title: 'Google users are less likely to click on links when an AI summary appears in the results', publisher: 'Pew Research Center', year: '2025', url: 'https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/' },
      { title: 'Gartner Predicts Search Engine Volume Will Drop 25% by 2026, Due to AI Chatbots and Other Virtual Agents', publisher: 'Gartner', year: '2024', url: 'https://www.gartner.com/en/newsroom/press-releases/2024-02-19-gartner-predicts-search-engine-volume-will-drop-25-percent-by-2026-due-to-ai-chatbots-and-other-virtual-agents' },
      { title: 'Gartner Survey Finds Only One-Third of Consumers Say GenAI Rivals Search Engines', publisher: 'Gartner', year: '2025', url: 'https://www.gartner.com/en/newsroom/press-releases/gartner-survey-finds-only-one-third-of-consumers-say-genai-rivals-search-engines-marketers-must-optimize-for-both-ai-driven-and-traditional-search' },
      { title: 'AI features and your website', publisher: 'Google Search Central', year: '2026', url: 'https://developers.google.com/search/docs/appearance/ai-features' },
    ],
    image: unsplash('ai-search-b2b-discovery', 'A person holding a smartphone', 'Jonas Leupe', 'jonasleupe', 'wK-elt11pF0'),
  },
  {
    slug: 'agents-in-production',
    cat: 'AI & Data', catClass: 'teal', accentColor: 'var(--teal)',
    date: 'November 2026',
    title: 'AI Agents in Production: What Separates Systems That Work From Impressive Demos',
    excerpt: 'Agent benchmarks have leapt forward, yet enterprise deployment remains in single digits across most functions. Reliability, cost and control — not raw capability — decide which agents reach production. Here is how to build the ones that do.',
    takeaways: [
      'Stanford’s 2026 AI Index shows agent benchmark success rising sharply, while enterprise agent deployment remains in single digits across nearly all functions.',
      'Gartner expects over 40% of agentic AI projects to be cancelled by the end of 2027 — for cost, unclear value or weak risk controls, not model capability.',
      'Climb the autonomy ladder only as far as the problem requires: most production value comes from constrained workflows with model judgement at specific points.',
      'Design for failure: narrowly scoped tools, least privilege, trajectory-level evaluation, per-task budgets and human approval for irreversible actions.',
    ],
    sources: [
      AI_INDEX_2026,
      MCKINSEY_2025,
      GARTNER_AGENTS,
      { title: 'Building effective agents', publisher: 'Anthropic', year: '2024', url: 'https://www.anthropic.com/engineering/building-effective-agents' },
      { title: 'OWASP Top 10 for LLM Applications 2025', publisher: 'OWASP GenAI Security Project', year: '2025', url: 'https://genai.owasp.org/llm-top-10/' },
      { title: 'Model Context Protocol specification', publisher: 'Model Context Protocol', year: '2025', url: 'https://modelcontextprotocol.io' },
    ],
    image: unsplash('agents-in-production', 'A white industrial robotic arm on display', 'ZHENYU LUO', 'mrnuclear', 'kE0JmtbvXxM'),
  },
  {
    slug: 'eu-ai-act-after-digital-omnibus',
    cat: 'Regulation', catClass: 'blue', accentColor: 'var(--blue)',
    date: 'November 2026',
    title: 'The EU AI Act After the Digital Omnibus: A Practical Compliance Map for Global Product Teams',
    excerpt: 'The Digital Omnibus pushed the EU AI Act’s high-risk deadlines to December 2027 and August 2028. The requirements did not change — and several obligations are already in force. A practical map of what applies when, and how to build compliance into the product lifecycle.',
    takeaways: [
      'Regulation (EU) 2026/1744 delays high-risk obligations: Annex III systems now apply from 2 December 2027, and AI in regulated products (Annex I) from 2 August 2028.',
      'It is a deferral, not a repeal — risk management, data governance, documentation, human oversight and conformity assessment still apply.',
      'Prohibited practices (since February 2025), general-purpose AI obligations (since August 2025) and Article 50 transparency duties are already live.',
      'Companies outside the EU are in scope when their AI systems or outputs are used in the EU.',
    ],
    sources: [
      { title: 'Regulation (EU) 2026/1744 amending Regulation (EU) 2024/1689 (Digital Omnibus on AI)', publisher: 'Official Journal of the European Union (EUR-Lex)', year: '2026', url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=OJ%3AL_202601744' },
      { title: 'Regulation (EU) 2024/1689 — the Artificial Intelligence Act', publisher: 'Official Journal of the European Union (EUR-Lex)', year: '2024', url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj' },
      { title: 'EU AI Act unpacked #34: The final Digital Omnibus on AI', publisher: 'Freshfields', year: '2026', url: 'https://www.freshfields.com/en/our-thinking/blogs/technology-quotient/eu-ai-act-unpacked-34-the-final-digital-omnibus-on-ai-key-amendments-to-the-a-102nber' },
      { title: 'EU AI Act Omnibus Agreement — Postponed High-Risk Deadlines and Other Key Changes', publisher: 'Gibson Dunn', year: '2026', url: 'https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/' },
    ],
    image: unsplash('eu-ai-act-after-digital-omnibus', 'The European Union flag on a modern building facade', 'Natalie Dunn', 'nataliesphotography', 'jXoIwvg9HM8'),
  },
  {
    slug: 'india-dpdp-rules-product-teams',
    cat: 'Regulation', catClass: 'blue', accentColor: 'var(--blue)',
    date: 'November 2026',
    title: 'India’s DPDP Rules Are Here: What Product and AI Teams Must Change Before May 2027',
    excerpt: 'The Digital Personal Data Protection Rules turn India’s 2023 privacy law into concrete obligations — most of them due in May 2027. What changes for consent flows, breach response, AI training data and erasure, with a six-step plan to start now.',
    takeaways: [
      'The DPDP Rules, notified in November 2025, phase in over 18 months: consent managers from November 2026, and most obligations from May 2027.',
      'Consent must be free, specific, informed, unconditional and unambiguous, with an itemised, plain-language notice — dark-pattern consent flows will not survive.',
      'Breaches must be reported to the Data Protection Board and affected people without delay, with a detailed report within 72 hours — with no materiality threshold.',
      'Penalties reach ₹250 crore for failing to take reasonable security safeguards. AI teams should start with a data inventory and purpose map now.',
    ],
    sources: [
      { title: 'DPDP Rules, 2025 Notified: A Citizen-Centric Framework for Privacy Protection', publisher: 'Press Information Bureau, Government of India', year: '2025', url: 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf' },
      { title: 'Data breach reporting timeline of DPDP Rules 2025 explained', publisher: 'MediaNama', year: '2025', url: 'https://www.medianama.com/2025/11/223-data-breach-reporting-timeline-of-dpdp-rules-2025-explained/' },
      { title: 'Digital Personal Data Protection Rules, 2025', publisher: 'Wikipedia (overview and references)', year: '2026', url: 'https://en.wikipedia.org/wiki/Digital_Personal_Data_Protection_Rules,_2025' },
    ],
    image: unsplash('india-dpdp-rules-product-teams', 'The Bengaluru skyline with tall buildings', 'Mahadev Ittina', 'ittina', 'sEDewKyq6YM'),
  },
  {
    slug: 'ai-coding-agents-software-delivery',
    cat: 'Engineering', catClass: 'red', accentColor: '#DC2626',
    date: 'November 2026',
    title: 'AI Coding Agents and the Real Economics of Software Delivery',
    excerpt: 'Nearly every developer now uses AI, yet the gains people feel are hard to find in delivery metrics. What the best evidence — from METR’s randomised trials to Google’s DORA research — says, and the operating model that turns faster code into faster, safer delivery.',
    takeaways: [
      'Google’s DORA research finds around 90% of technology professionals use AI at work — but more developers distrust AI output accuracy (46%) than trust it (33%).',
      'In METR’s 2025 randomised trial, experienced developers were 19% slower with early-2025 tools while believing they were faster; METR’s 2026 update suggests gains are now likely but hard to measure.',
      'DORA describes AI as an amplifier: higher throughput, but a continuing negative association with delivery stability unless foundations are strong.',
      'Invest in specification, tests, review capacity and small changes — and measure delivery outcomes, not lines of code or acceptance rates.',
    ],
    sources: [
      { title: 'Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity', publisher: 'METR', year: '2025', url: 'https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/' },
      { title: 'We are Changing our Developer Productivity Experiment Design', publisher: 'METR', year: '2026', url: 'https://metr.org/blog/2026-02-24-uplift-update/' },
      { title: '2025 State of AI-assisted Software Development (DORA Report)', publisher: 'Google Cloud / DORA', year: '2025', url: 'https://dora.dev/dora-report-2025/' },
      { title: 'Developers remain willing but reluctant to use AI: the 2025 Developer Survey results', publisher: 'Stack Overflow', year: '2025', url: 'https://stackoverflow.blog/2025/07/29/developers-remain-willing-but-reluctant-to-use-ai-the-2025-developer-survey-results-are-here' },
    ],
    image: unsplash('ai-coding-agents-software-delivery', 'A computer screen displaying lines of code in a dark editor', 'Harshit Katiyar', 'harshitkatiyar', '5sLNGV2EFRM'),
  },
  {
    slug: 'ai-unit-economics-inference',
    cat: 'Strategy', catClass: 'purple', accentColor: 'var(--purple)',
    date: 'October 2026',
    title: 'Designing for Falling Inference Costs: The New Unit Economics of AI Products',
    excerpt: 'The price of a fixed level of AI capability has fallen more than 280-fold in about 18 months — yet many AI bills keep rising. Why both are true, the metric that actually matters, and five architectural levers that protect margins as models change.',
    takeaways: [
      'Stanford’s 2025 AI Index measured a more than 280-fold fall in the cost of GPT-3.5-level capability between late 2022 and late 2024.',
      'Frontier models, long contexts, reasoning and agent loops push consumption up — so total spend can rise even as unit prices fall.',
      'Manage to cost per successful outcome, not cost per token — it requires an evaluation set to define “successful”.',
      'Routing, caching, context discipline, batching and right-sized models are the main levers; build to swap models safely.',
    ],
    sources: [
      AI_INDEX_2025,
      { title: 'FrugalGPT: How to Use Large Language Models While Reducing Cost and Improving Performance', publisher: 'Chen, Zaharia & Zou (arXiv)', year: '2023', url: 'https://arxiv.org/abs/2305.05176' },
      LOST_MIDDLE,
    ],
    image: unsplash('ai-unit-economics-inference', 'Rows of server racks in a data centre', 'imgix', 'imgix', 'klWUhr-wPJ8'),
  },
  {
    slug: 'building-rag-systems',
    cat: 'AI & Data', catClass: 'teal', accentColor: 'var(--teal)',
    date: 'May 2025', updated: 'November 2026',
    title: 'Building RAG Systems That Actually Answer Correctly',
    excerpt: 'Most retrieval-augmented generation failures are retrieval failures, not generation failures. The architecture decisions — chunking, hybrid search, re-ranking, context assembly and evaluation — that separate assistants that get it right from those that confidently get it wrong.',
    takeaways: [
      'If the right passage never reaches the model, no prompt can fix the answer — invest in retrieval first.',
      'Contextualised chunks and hybrid search compound: Anthropic reported a 49% reduction in failed retrievals from contextual embeddings plus contextual keyword search.',
      'Put the strongest evidence first; models use the start and end of long contexts more reliably than the middle.',
      'Evaluate retrieval and generation separately, on real user questions, and enforce source-system permissions at query time.',
    ],
    sources: [
      { title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks', publisher: 'Lewis et al., NeurIPS', year: '2020', url: 'https://arxiv.org/abs/2005.11401' },
      { title: 'Introducing Contextual Retrieval', publisher: 'Anthropic', year: '2024', url: 'https://www.anthropic.com/engineering/contextual-retrieval' },
      LOST_MIDDLE,
      { title: 'RAGAS: Automated Evaluation of Retrieval Augmented Generation', publisher: 'Es et al. (arXiv)', year: '2023', url: 'https://arxiv.org/abs/2309.15217' },
    ],
    image: unsplash('building-rag-systems', 'A long row of books on library shelves', 'Zetong Li', 'zetong', 'xYyJAC0IdyI'),
  },
  {
    slug: 'product-manager-guide-ai-features',
    cat: 'Product', catClass: 'blue', accentColor: 'var(--blue)',
    date: 'April 2025', updated: 'November 2026',
    title: 'Evals Are the New Spec: A Product Leader’s Guide to Shipping AI Features',
    excerpt: 'AI features are probabilistic, drift over time and fail in ways users can’t predict. Product leaders who ship them well replace the traditional specification with an evaluation — and design the experience for being wrong.',
    takeaways: [
      'Define “done” as a measured quality bar on representative cases, agreed before the build — not a passing demo.',
      'Build the evaluation set first: real examples, hard cases, edge cases and the expected behaviour for each.',
      'Combine deterministic checks, calibrated model judges and regular human review of real traces.',
      'Measure quality, safety, experience and business outcome — and design the experience to make errors cheap.',
    ],
    sources: [
      { title: 'Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena', publisher: 'Zheng et al., NeurIPS Datasets and Benchmarks', year: '2023', url: 'https://arxiv.org/abs/2306.05685' },
      PAIR,
      HAX,
    ],
    image: unsplash('product-manager-guide-ai-features', 'Colourful sticky notes pinned to a planning board', 'Patrick Perkins', 'patrickperkins', 'ETRPjvb0KM0'),
  },
  {
    slug: 'ux-of-ai-designing-trust',
    cat: 'Experience Design', catClass: 'blue', accentColor: 'var(--blue)',
    date: 'August 2024', updated: 'November 2026',
    title: 'Designing for Calibrated Trust: Why People Use — or Quietly Ignore — Enterprise AI',
    excerpt: 'Enterprise AI fails in two opposite ways: people ignore it, or they trust it too much. The goal is calibrated trust. What the research shows, the design principles that work, and the organisational changes that make adoption stick.',
    takeaways: [
      'Aim for calibrated trust — relying on AI where it is strong and checking it where it is weak — not maximum trust.',
      'In a field experiment with 758 BCG consultants, GPT-4 lifted speed and quality inside its capability frontier, but users were 19 percentage points less likely to be correct on a task outside it.',
      'Show evidence, express uncertainty in actionable terms, make correction effortless and scale autonomy with the stakes.',
      'Adoption is organisational design too: align incentives, train inside the workflow and measure the quality of reliance, not just usage.',
    ],
    sources: [
      { title: 'Navigating the Jagged Technological Frontier: Field Experimental Evidence of the Effects of AI on Knowledge Worker Productivity and Quality', publisher: 'Dell’Acqua et al., Harvard Business School Working Paper', year: '2023', url: 'https://papers.ssrn.com/abstract=4573321' },
      { title: 'Complacency and Bias in Human Use of Automation: An Attentional Integration', publisher: 'Parasuraman & Manzey, Human Factors', year: '2010', url: 'https://journals.sagepub.com/doi/10.1177/0018720810376055' },
      HAX,
      PAIR,
    ],
    image: unsplash('ux-of-ai-designing-trust', 'A person wearing headphones working on a laptop by a window', 'Julio Lopez', 'juliolopez', 'f1x6BURlxmc'),
  },
];

export const INSIGHTS: Insight[] = RAW.map(i => ({ ...i, author: AUTHOR, rt: readTime(INSIGHT_BODIES[i.slug]) }));

/** Retired articles and where their content now lives (used for redirects). */
export const RETIRED_INSIGHTS: Record<string, string> = {
  'operational-costs-case-study': '/insights',
  'pilot-to-production-scaling': '/insights/why-enterprise-ai-projects-fail',
  'ai-ready-organisation': '/insights/why-enterprise-ai-projects-fail',
  'ai-strategy-executives-fund': '/insights/why-enterprise-ai-projects-fail',
  'hidden-cost-bad-data': '/insights/why-enterprise-ai-projects-fail',
  'llm-integration-patterns': '/insights/agents-in-production',
  'designing-enterprise-ai-adoption': '/insights/ux-of-ai-designing-trust',
  'ai-change-management': '/insights/ux-of-ai-designing-trust',
};

export function getInsightBySlug(slug: string): Insight | undefined {
  return INSIGHTS.find(i => i.slug === slug);
}

export function getAllSlugs(): { slug: string }[] {
  return INSIGHTS.map(i => ({ slug: i.slug }));
}
