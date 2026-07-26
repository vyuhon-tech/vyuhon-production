// data/services.ts
export interface SubCapability {
  title: string;
  desc: string;
}

export interface Service {
  num: string;
  title: string;
  desc: string;
  chips: string[];
  color: string;
  accentColor: string;
  iconPath: string;
  barColor: string;
  summaryParagraph: string;
  subCapabilities: SubCapability[];
  keyTakeaway: string;
}

export const SERVICES: Service[] = [
  { 
    num: "01", 
    title: "Strategy & Advisory", 
    desc: "AI roadmapping, digital transformation, and technology consulting that turns ambition into an executable plan.", 
    chips: ["AI Roadmapping", "Digital Transformation", "AI Governance"], 
    color: "var(--purple)", 
    accentColor: "#9775FF",
    barColor: "var(--purple)",
    iconPath: "M3 12l3-3 4 4 6-6 5 5",
    summaryParagraph: "We partner with leadership teams to align business ambition with realistic technical execution. Rather than pushing generic tools, we analyze high-ROI opportunities and establish clear governance frameworks before writing a single line of code.",
    subCapabilities: [
      { title: "AI Roadmapping", desc: "Prioritised use-case identification and financial ROI modeling for executive alignment." },
      { title: "Digital Transformation", desc: "Holistic modernization strategies covering legacy migration, team upskilling, and process design." },
      { title: "AI Governance & Security", desc: "Risk frameworks, ethical guidelines, and compliance standards built for enterprise safety." },
      { title: "Technology Architecture", desc: "Future-proof cloud and software architecture blueprints designed for modular growth." }
    ],
    keyTakeaway: "We start with your core business outcomes — ensuring every AI initiative drives measurable executive value rather than technical hype."
  },
  { 
    num: "02", 
    title: "Product & Innovation", 
    desc: "Discovery, roadmaps, and MVPs — full product lifecycle management from first concept to market launch.", 
    chips: ["Product Discovery", "Roadmaps", "MVP Development"], 
    color: "var(--teal)", 
    accentColor: "#29DCA4",
    barColor: "var(--teal)",
    iconPath: "M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8",
    summaryParagraph: "We transform ambiguous concepts into high-performing digital products. Through rapid discovery sprints, user testing, and lean MVP builds, we compress launch timelines from years down to weeks.",
    subCapabilities: [
      { title: "Product Discovery", desc: "Deep user research, stakeholder mapping, and technical feasibility scoping." },
      { title: "Execution Roadmaps", desc: "Agile milestone planning balancing immediate speed-to-market with long-term product vision." },
      { title: "MVP Engineering", desc: "Lean development sprints designed to get production-grade software into real users' hands fast." },
      { title: "Rapid Prototyping", desc: "Interactive clickable prototypes to validate product mechanics prior to full engineering." }
    ],
    keyTakeaway: "From napkin sketch to market launch — we eliminate handoff friction to ship validated, user-loved products fast."
  },
  { 
    num: "03", 
    title: "Experience Design", 
    desc: "UX research, UI design, design systems and branding — making complex systems feel effortless to use.", 
    chips: ["UX Research", "UI Design", "Design Systems"], 
    color: "var(--blue)", 
    accentColor: "#3B75FD",
    barColor: "var(--blue)",
    iconPath: "M3 4h18v14H3zM8 21h8M12 18v3",
    summaryParagraph: "Enterprise software doesn't have to be clunky. We combine deep user research with world-class visual design to make complex data tools, dashboards, and workflows feel intuitive and delightful.",
    subCapabilities: [
      { title: "UX Workflow Research", desc: "Mapping complex user journeys to streamline cognitive load and operational friction." },
      { title: "UI Design & Craft", desc: "Modern, high-contrast visual interface systems tailored for enterprise SaaS and web apps." },
      { title: "Scalable Design Systems", desc: "Comprehensive tokenized UI component libraries that bridge design and developer handoffs." },
      { title: "Micro-Interactions & Motion", desc: "Polished micro-animations that make software feel responsive, alive, and effortless." }
    ],
    keyTakeaway: "We turn dense enterprise systems into human-centered software that drives user adoption and eliminates training overhead."
  },
  { 
    num: "04", 
    title: "AI & Data", 
    desc: "AI agents, GenAI, LLM integration, automation and analytics — end-to-end AI and data engineering at scale.", 
    chips: ["AI Agents", "GenAI", "LLM Integration"], 
    color: "var(--amber)", 
    accentColor: "#E8A33D",
    barColor: "var(--amber)",
    iconPath: "M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6l8-4z",
    summaryParagraph: "AI is woven natively into strategy, data pipelines, and application logic. We engineer autonomous agents, fine-tune LLMs, and build real-time RAG systems backed by resilient data architectures.",
    subCapabilities: [
      { title: "Autonomous AI Agents", desc: "Multi-step intelligent agents capable of executing complex business workflows independently." },
      { title: "GenAI & LLM Orchestration", desc: "Custom LLM integrations with enterprise guardrails, prompt engineering, and vector search." },
      { title: "RAG & Vector Pipelines", desc: "Retrieval-Augmented Generation connecting models to proprietary enterprise knowledge bases." },
      { title: "Data Platform Engineering", desc: "Real-time ETL/ELT data pipelines built for high throughput and reliable ML training." }
    ],
    keyTakeaway: "AI is embedded directly into your core business operations — delivering continuous intelligence, not just static chatbots."
  },
  { 
    num: "05", 
    title: "Engineering", 
    desc: "Full-stack, mobile, cloud, DevOps and QA — code built to ship on time, perform under load, and stay maintainable.", 
    chips: ["Full-Stack", "Mobile", "Cloud & DevOps"], 
    color: "var(--purple)", 
    accentColor: "#8B5CF6",
    barColor: "var(--purple)",
    iconPath: "M16 18l6-6-6-6M8 6l-6 6 6 6",
    summaryParagraph: "Our full-stack engineers build resilient, modular software engineered for high concurrency and long-term maintainability. We establish automated CI/CD and cloud infra from day one.",
    subCapabilities: [
      { title: "Full-Stack Development", desc: "Modern React, Next.js, Node, and TypeScript architectures built for speed and type safety." },
      { title: "Mobile Engineering", desc: "High-performance iOS and Android applications with native responsiveness and offline sync." },
      { title: "Cloud Infra & DevOps", desc: "Automated CI/CD deployment pipelines, Docker containerization, and AWS/GCP cloud orchestration." },
      { title: "QA & Security Auditing", desc: "Automated unit, integration, and security testing ensuring zero-downtime releases." }
    ],
    keyTakeaway: "Clean, production-ready code designed to scale smoothly under heavy enterprise loads without accumulating tech debt."
  },
  { 
    num: "06", 
    title: "Enterprise Implementation", 
    desc: "End-to-end implementation of any enterprise solution — deployment, integration, migration, and adoption.", 
    chips: ["Implementation & Deployment", "Integration & Migration", "Adoption & Change"], 
    color: "#DC2626", 
    accentColor: "#DC2626",
    barColor: "#DC2626",
    iconPath: "M4 3h16v18H4zM8 8h8M8 12h8M8 16h5",
    summaryParagraph: "Deploying enterprise software requires far more than technical installation. We manage platform integrations, legacy data migrations, and structured team onboarding to ensure adoption sticks.",
    subCapabilities: [
      { title: "Turnkey Implementation", desc: "End-to-end platform deployment configured precisely to your organization's compliance rules." },
      { title: "API & Legacy Integration", desc: "Secure API bridges connecting modern software with legacy ERP, CRM, and internal databases." },
      { title: "Zero-Loss Data Migration", desc: "Seamless cloud and database transfers executed with automated verification checks." },
      { title: "Change Management & Training", desc: "Structured employee onboarding, interactive docs, and feedback loops for 100% team buy-in." }
    ],
    keyTakeaway: "Software implemented with the integration rigor and change management that guarantees long-term team adoption."
  },
  { 
    num: "07", 
    title: "Managed Services", 
    desc: "Ongoing support, monitoring, enhancements and optimisation — we stay after launch so what we build keeps improving.", 
    chips: ["Support", "Monitoring", "Optimisation"], 
    color: "var(--teal)", 
    accentColor: "#10B981",
    barColor: "var(--teal)",
    iconPath: "M12 8v4l3 3M12 3a9 9 0 100 18A9 9 0 0012 3z",
    summaryParagraph: "Launch day is just the beginning. We provide continuous 24/7 telemetry, model fine-tuning, cloud cost optimization, and proactive feature enhancements so your systems keep compounding in value.",
    subCapabilities: [
      { title: "24/7 SLA Engineering Support", desc: "Dedicated standby engineers ensuring rapid incident resolution and continuous uptime." },
      { title: "Observability & Telemetry", desc: "Real-time system monitoring tracking API latencies, error rates, and AI model health." },
      { title: "Performance & Cost Tuning", desc: "Ongoing cloud compute optimization to minimize infrastructure spend while boosting speed." },
      { title: "Continuous Feature Upgrades", desc: "Iterative feature enhancements and security patches based on live user usage analytics." }
    ],
    keyTakeaway: "We stay after go-live — taking total operational accountability so your software continually improves."
  }
];

export const JOURNEY_STEPS = ["Understand","Discover","Strategize","Design","Build","Implement","Adopt","Optimize","Scale"];

export const PILLARS = [
  { num:"01", title:"Strategy & Advisory", sub:"AI, Digital Transformation, Consulting" },
  { num:"02", title:"Product & Innovation", sub:"Discovery, Roadmaps, MVPs" },
  { num:"03", title:"Experience Design", sub:"UX Research, UI/UX, Design Systems" },
  { num:"04", title:"AI & Data", sub:"Agents, GenAI, Automation, LLMs" },
  { num:"05", title:"Engineering", sub:"Full-Stack, Mobile, Cloud, DevOps" },
  { num:"06", title:"Enterprise Implementation", sub:"Deployment, Integration, Migration, Adoption" },
  { num:"07", title:"Managed Services", sub:"Support, Monitoring, Optimisation" },
];

