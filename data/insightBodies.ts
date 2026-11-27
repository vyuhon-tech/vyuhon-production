// data/insightBodies.ts
// Full HTML body for each article, keyed by slug.
// Editorial rules: every factual claim is attributed in-text and listed in the
// article's `sources` (data/insights.ts). No invented statistics or client stories.

export const INSIGHT_BODIES: Record<string, string> = {
  /* ------------------------------------------------------------------ */
  'why-enterprise-ai-projects-fail': `
<p class="body-lg">Almost every large organisation now uses AI somewhere. Very few can point to it on the income statement. The gap between those two facts is not a technology problem — the models are good enough for most of what enterprises ask of them. It is an operating problem: how initiatives are chosen, funded, built into work and owned once they ship.</p>

<h2>Adoption is broad. Impact is rare.</h2>
<p>McKinsey's 2025 global survey of nearly 2,000 respondents found that AI use is now widespread, with 23% of respondents saying their organisation is already scaling agentic AI somewhere in the enterprise and a further 39% experimenting with agents. Yet only around 6% qualify as what McKinsey calls "AI high performers" — organisations that attribute more than 5% of EBIT to AI and report significant value from it.</p>
<p>Other research points the same way. MIT's Project NANDA, in its 2025 report <em>The GenAI Divide</em>, estimated that about 95% of organisations studied were getting no measurable profit-and-loss impact from generative AI despite tens of billions of dollars in spending. Its methodology — interviews, a survey and an analysis of public deployments — has been debated, and the headline figure is better read as directional than precise. But the diagnosis is useful: the authors attribute the divide to a "learning gap" — tools that don't retain context, adapt to workflows or improve with use — rather than to model quality.</p>
<p>Analysts saw it coming. In mid-2024 Gartner predicted that at least 30% of generative AI projects would be abandoned after proof of concept by the end of 2025, citing poor data quality, inadequate risk controls, escalating costs and unclear business value. None of those causes is about the algorithm.</p>
<blockquote>The question that decides whether an AI initiative pays off is not "does the model work?" It is "whose work changes, and who is accountable for the number moving?"</blockquote>

<h2>Pattern 1: Pilots designed to impress rather than to ship</h2>
<p>A familiar sequence: a small team builds a pilot in weeks, the demo lands well with leadership, and a broader programme is approved. Six to twelve months later nothing is in production. The pilot ran on a clean data extract, skipped security review, had no integration with the systems people actually use, and its original sponsors have moved on.</p>
<p>Pilots fail to transfer because they test the wrong thing. They prove that a model <em>can</em> do a task; they rarely prove that an organisation <em>will</em> run it. Before any build starts, every initiative should have four things written down:</p>
<ul>
  <li><strong>A named business owner</strong> — not a sponsor, but the person whose metric moves and who will run the system after go-live.</li>
  <li><strong>A baseline and a target</strong> — cycle time, cost per case, error rate or revenue per account, measured today.</li>
  <li><strong>A path to production</strong> — the systems it must integrate with, the security and privacy reviews it must pass, and who funds operating costs.</li>
  <li><strong>Kill criteria</strong> — the evidence that would cause you to stop at the next stage gate.</li>
</ul>

<h2>Pattern 2: Automating the old workflow instead of redesigning it</h2>
<p>The most consistent difference between high performers and everyone else in McKinsey's data is not model choice or spend. It is workflow redesign: 55% of high performers report fundamentally redesigning individual workflows around AI, compared with about 20% of other organisations.</p>
<p>Dropping an assistant into an unchanged process usually produces local time savings that evaporate in queues, hand-offs and approvals elsewhere. Redesign asks harder questions: Which decisions can now be made earlier, or by a different role? Which reviews exist only because information used to be hard to gather? What should a person now spend the recovered time on? If the answer to the last question is "the same work, faster", expect modest returns.</p>

<h2>Pattern 3: Discovering the state of your data mid-build</h2>
<p>Data problems are the most expensive kind to find late. They cascade into rework, retraining, missed dates and — worst — lost stakeholder confidence. Gartner lists poor data quality first among the reasons projects are abandoned, and it rarely shows up in a business case because nobody budgets for problems they haven't looked for.</p>
<p>A short, structured readiness assessment before scoping is complete pays for itself. It should answer five questions for each data source the use case depends on:</p>
<ol>
  <li><strong>Coverage</strong> — does the data include the edge cases and exceptions that make the task hard, or only the easy majority?</li>
  <li><strong>Quality and labels</strong> — how often are key fields wrong, missing or inconsistently coded?</li>
  <li><strong>Lineage and freshness</strong> — where does it come from, and how stale is it by the time it is used?</li>
  <li><strong>Access and governance</strong> — who can approve its use for this purpose, and under which privacy obligations?</li>
  <li><strong>Feedback</strong> — once the system is live, how will corrections flow back so it improves?</li>
</ol>
<p>The last question is the one most teams skip, and it is exactly the "learning gap" the MIT report describes.</p>

<h2>Pattern 4: Treating adoption as a launch event</h2>
<p>Systems that are technically sound still fail when the people expected to use them don't trust them, don't have time to learn them or are measured in ways that punish using them carefully. McKinsey's high performers are more likely to have defined processes for when model outputs need human validation — a sign that they have thought about how humans and AI share the work, not just how the model performs.</p>
<p>Adoption needs its own plan and budget: workflow-embedded training rather than generic courses, incentives that reward verification rather than raw throughput, champions inside the teams, and usage metrics that distinguish genuine reliance from rubber-stamping. We cover the design side of this in <a href="/insights/ux-of-ai-designing-trust">Designing for calibrated trust</a>.</p>

<h2>Pattern 5: Business cases executives can't fund</h2>
<p>Many AI proposals stall because they are written for technologists. A fundable case is written in the language of the P&amp;L and the risk register:</p>
<ul>
  <li><strong>Start with the decision or process</strong>, its current cost and its constraint — not the technology.</li>
  <li><strong>Quantify value with ranges</strong>, and state the assumptions that drive them.</li>
  <li><strong>Make risks measurable</strong>: "we will not expand beyond the pilot group until accuracy on our evaluation set exceeds the agreed threshold" is a commitment a board can hold you to; "the model may hallucinate" is not.</li>
  <li><strong>Ask for staged funding</strong> tied to evidence at each gate, including the full cost of running the system, not only building it.</li>
</ul>

<h2>A checklist before you commit budget</h2>
<ul>
  <li>Is there a named owner whose metric moves, with a measured baseline?</li>
  <li>Have you mapped the workflow as it will be, not just as it is?</li>
  <li>Has the data been assessed for coverage, quality, access and feedback?</li>
  <li>Is there an evaluation set that defines "good enough" before build begins?</li>
  <li>Are adoption, training and incentives funded alongside engineering?</li>
  <li>Are operating costs, monitoring and model updates in the budget?</li>
</ul>

<h2>The bottom line</h2>
<p>The organisations getting real value from AI are not the ones with the most pilots. They are the ones that pick fewer problems, redesign the work around them, fix their data first and treat adoption as part of the build. That discipline is less exciting than a demo. It is also what separates the 6% from everyone else.</p>
`,

  /* ------------------------------------------------------------------ */
  'agents-in-production': `
<p class="body-lg">AI agents — systems that plan, call tools and take actions with some autonomy — are the most hyped and least deployed idea in enterprise technology right now. The capability is real and improving quickly. The gap between an impressive demo and a system you would trust with a customer, a ledger or a production database is where most of the work lives.</p>

<h2>The capability–deployment gap</h2>
<p>On benchmarks, progress has been striking. Stanford's 2026 AI Index reports agent success on OSWorld — a benchmark of real computer-use tasks — rising from roughly 12% to about 66%, while agents still fail around a third of the time on structured benchmarks. In the enterprise, the same report finds that agent deployment remains in single digits across nearly all business functions, even though most organisations now use AI in some form.</p>
<p>McKinsey's 2025 survey shows the same shape: 23% of organisations say they are scaling agentic AI somewhere, but in any individual function the share is far smaller. And Gartner has predicted that more than 40% of agentic AI projects will be cancelled by the end of 2027 because of escalating costs, unclear business value or inadequate risk controls — warning, too, of widespread "agent washing", where existing chatbots and automation are rebranded as agents.</p>
<p>The lesson is not that agents don't work. It is that reliability, cost and control — not raw capability — decide whether they reach production.</p>

<h2>Start with workflows, earn autonomy</h2>
<p>A useful distinction, popularised in Anthropic's guidance on building effective agents, separates <strong>workflows</strong> — where LLMs and tools are orchestrated through predefined code paths — from <strong>agents</strong>, where the model dynamically directs its own process and tool use. Workflows are predictable and testable. Agents are flexible but harder to bound. Most production value today comes from the former, with model judgement inserted at specific points.</p>
<p>Think of it as a ladder, and climb only as far as the problem requires:</p>
<ol>
  <li><strong>Single call with retrieval</strong> — summarise, classify or draft using relevant context. Most "AI features" belong here.</li>
  <li><strong>Prompt chains</strong> — fixed sequences of steps, each checked before the next.</li>
  <li><strong>Routing</strong> — classify the request, then send it to a specialised path or model.</li>
  <li><strong>Orchestrator and workers</strong> — a model breaks a task into sub-tasks for other calls, within a bounded scope.</li>
  <li><strong>Autonomous loops</strong> — the model plans, acts, observes and iterates until done. Powerful, expensive and the hardest to make reliable.</li>
</ol>
<p>Every rung adds latency, cost and new failure modes. If a lower rung meets the success criteria, it is the better engineering choice.</p>

<h2>Where agents earn their keep</h2>
<p>Agentic approaches pay off when most of these conditions hold:</p>
<ul>
  <li>The task has <strong>clear success criteria</strong> that can be checked automatically — tests pass, the form validates, the reconciliation balances.</li>
  <li>The path to completion <strong>varies too much</strong> to hard-code, but the set of tools needed is small and well defined.</li>
  <li>Actions are <strong>reversible or reviewable</strong> before they take effect.</li>
  <li>Volume is high enough that partial automation still matters, and <strong>latency tolerance</strong> is measured in minutes, not milliseconds.</li>
</ul>
<p>Software engineering, IT operations, research and data gathering, and back-office case handling often fit. Open-ended customer-facing autonomy with irreversible actions rarely does — yet.</p>

<h2>Engineering for reliability</h2>
<p><strong>Design tools like APIs for a new colleague.</strong> Agents fail most often at the tool boundary: ambiguous parameters, unhelpful errors, tools that do too much. Give each tool one job, explicit inputs and outputs, and error messages that tell the model what to do next. Open standards such as the Model Context Protocol (MCP) make it easier to expose systems consistently, but they don't remove the need for careful tool design.</p>
<p><strong>Evaluate trajectories, not just answers.</strong> A correct final output reached through an unsafe or wasteful path is a latent incident. Log every step, and build evaluation sets that check the route as well as the destination: did it call the right tools, in a sensible order, within budget?</p>
<p><strong>Set budgets.</strong> Cap steps, tokens, time and spend per task. Loops that never terminate are a cost problem before they are a quality problem.</p>
<p><strong>Plan the fallback.</strong> Decide in advance what happens when the agent is uncertain or stuck: escalate to a person with full context, not a blank ticket.</p>

<h2>Security: assume the agent will read something hostile</h2>
<p>The OWASP Top 10 for LLM Applications (2025) ranks <strong>prompt injection</strong> first and lists <strong>excessive agency</strong> — too much functionality, permission or autonomy — among the most serious risks. Agents combine both: they read untrusted content (emails, web pages, documents) and they can act. Practical controls:</p>
<ul>
  <li><strong>Least privilege</strong> for every tool and credential; agents should never hold broader access than the person they act for.</li>
  <li><strong>Separate untrusted content</strong> from instructions, and never let retrieved text grant new permissions.</li>
  <li><strong>Human approval</strong> for irreversible, financial or externally visible actions.</li>
  <li><strong>Complete audit trails</strong> of prompts, tool calls and outcomes, retained like any other system log.</li>
</ul>

<h2>Humans in the loop — by design, not by accident</h2>
<p>McKinsey's high performers are more likely to have defined processes for when model outputs need human validation. For agents, make this explicit with tiers: actions the agent may take alone, actions it may take with notification, and actions that require approval. Review the tiers as evidence accumulates; autonomy should be earned per action type, not granted wholesale.</p>

<h2>Before you go to production</h2>
<ul>
  <li>Is this the lowest rung of the ladder that meets the success criteria?</li>
  <li>Are tools narrowly scoped, least-privileged and well documented?</li>
  <li>Do you have trajectory-level evaluations and per-task budgets?</li>
  <li>Are approval tiers defined for every action type?</li>
  <li>Can you trace any outcome back through every step that produced it?</li>
  <li>Does someone own the agent's performance after launch?</li>
</ul>
<p>Agents will take on more work every quarter. The organisations that benefit will be those that treat autonomy as something a system earns through evidence — not a feature switched on at launch.</p>
`,

  /* ------------------------------------------------------------------ */
  'eu-ai-act-after-digital-omnibus': `
<p class="body-lg">In July 2026 the EU amended its AI Act through the "Digital Omnibus on AI", pushing back the date when the heaviest obligations for high-risk systems apply. Some teams have read this as permission to stop preparing. That would be a mistake. The deadlines moved; the requirements did not — and several obligations are already in force.</p>
<p><em>This article is a practical overview for product and technology leaders, not legal advice. Confirm how the Act applies to your systems with qualified counsel.</em></p>

<h2>What changed — and what didn't</h2>
<p>Regulation (EU) 2026/1744 was published in the Official Journal on 24 July 2026 and entered into force shortly after. Its headline effect is to defer the application dates for high-risk AI systems:</p>
<table>
  <thead><tr><th>Obligation</th><th>Applies from</th></tr></thead>
  <tbody>
    <tr><td>Prohibited AI practices and AI literacy duties</td><td>2 February 2025 (unchanged)</td></tr>
    <tr><td>General-purpose AI model obligations, governance and penalties</td><td>2 August 2025 (unchanged)</td></tr>
    <tr><td>Transparency duties (Article 50) — e.g. disclosing AI interaction and marking synthetic content</td><td>2 August 2026 (not postponed; limited transition for some systems already on the market)</td></tr>
    <tr><td>High-risk systems listed in Annex III (stand-alone use cases)</td><td><strong>2 December 2027</strong> (previously 2 August 2026)</td></tr>
    <tr><td>High-risk AI in products covered by EU product law (Annex I)</td><td><strong>2 August 2028</strong> (previously 2 August 2027)</td></tr>
  </tbody>
</table>
<p>Law-firm analyses of the final text, including Freshfields and Gibson Dunn, stress the same point: this is a deferral, not a repeal. Providers of high-risk systems will still need risk management, data governance, technical documentation, logging, human oversight, accuracy and robustness controls, and conformity assessment. Commentators also note further amendments — including additional prohibited practices — so check the consolidated text rather than relying on summaries.</p>

<h2>Are you in scope? Probably, if you sell into Europe</h2>
<p>The Act applies to providers that place AI systems on the EU market, to deployers using them in the EU, and to providers and deployers outside the EU where the system's output is used in the EU. A product team in Bengaluru, Singapore or New York serving European customers should assume it is covered and work out which role it plays.</p>
<ul>
  <li><strong>Providers</strong> develop a system (or have it developed) and place it on the market under their name. They carry most obligations.</li>
  <li><strong>Deployers</strong> use a system in a professional capacity. They must follow instructions for use, ensure human oversight, monitor operation and, in some cases, assess impacts on fundamental rights.</li>
</ul>
<p>Companies that substantially modify or rebrand a third-party system can become providers themselves — a common surprise for teams building on foundation models.</p>

<h2>Classify every system you build or buy</h2>
<p>The Act sorts AI into four broad tiers: prohibited practices; high-risk systems; systems with transparency obligations; and everything else, which faces no new specific duties. Annex III high-risk areas include biometrics, critical infrastructure, education, employment and worker management, access to essential services such as credit scoring and insurance pricing, law enforcement, migration and the administration of justice.</p>
<p>Not every system in those areas is high-risk. Article 6(3) carves out systems that perform narrow procedural tasks or only improve the result of a completed human activity — but providers must document that assessment, and the exemption does not apply to systems that profile individuals.</p>

<h2>A roadmap for 2026–2028</h2>
<p><strong>Now.</strong> Build an AI inventory covering every system you provide or deploy, with its purpose, data, users and markets. Confirm nothing touches a prohibited practice. Put AI literacy training in place for staff who build and operate AI. Implement transparency duties: tell people when they are interacting with AI, and mark synthetic content where required.</p>
<p><strong>Through 2027.</strong> For anything likely to be high-risk, stand up a quality management system and a risk management process that runs across the lifecycle. Document training, validation and test data, and how you examined it for bias. Write technical documentation as you build, not after. Design logging and human oversight into the product, and plan the conformity assessment route.</p>
<p><strong>Ongoing.</strong> Run post-market monitoring, report serious incidents within the required timelines, and re-assess whenever a system is substantially modified.</p>

<h2>Treat compliance as product quality</h2>
<p>Most of what the Act requires of high-risk systems is what a mature engineering organisation should do anyway: know what data trained the model, measure its performance on representative cases, log its decisions, let a person intervene and keep records that let you explain outcomes. Teams that build these into their delivery process — evaluation suites in CI, model and data documentation generated alongside code, monitoring dashboards that double as audit evidence — will find the 2027 deadline a formality. Teams that leave it to a compliance project in late 2027 will find it expensive.</p>
<p>Penalties remain significant: up to €35 million or 7% of worldwide annual turnover for prohibited practices, with lower tiers for other breaches. The extra time is best spent turning compliance into a capability, not a scramble.</p>
`,

  /* ------------------------------------------------------------------ */
  'india-dpdp-rules-product-teams': `
<p class="body-lg">India's Digital Personal Data Protection Act was passed in 2023, but it only became operational when the government notified the DPDP Rules in November 2025. The Rules give organisations a phased runway — and for most of the obligations that matter to product and engineering teams, that runway ends in May 2027. For any company building digital products or AI systems that touch personal data of people in India, the work starts now.</p>
<p><em>This article is a practical overview, not legal advice. Confirm the obligations that apply to your organisation with qualified counsel.</em></p>

<h2>The timeline</h2>
<table>
  <thead><tr><th>Phase</th><th>What applies</th><th>When</th></tr></thead>
  <tbody>
    <tr><td>On notification</td><td>Establishment of the Data Protection Board and related provisions</td><td>November 2025</td></tr>
    <tr><td>After 12 months</td><td>Registration and obligations of Consent Managers</td><td>November 2026</td></tr>
    <tr><td>After 18 months</td><td>Notices and consent, security safeguards, breach intimation, data principal rights, retention and erasure, children's data, Significant Data Fiduciary duties</td><td>May 2027</td></tr>
  </tbody>
</table>
<p>The dates above follow the government's announcement; confirm the exact commencement dates against the official notification, and watch for any amendments.</p>

<h2>Consent and notice: the end of the dark-pattern flow</h2>
<p>Under the Act, consent must be free, specific, informed, unconditional and unambiguous, given through a clear affirmative action. The Rules add that the notice must be understandable on its own, presented in clear and plain language, and set out an itemised description of the personal data being collected and the specific purposes for which it will be used — with a link to withdraw consent as easily as it was given.</p>
<p>For product teams, that rules out pre-ticked boxes, bundled consent hidden in terms of service, and flows that make refusal harder than acceptance. It also means purpose has to be tracked in the data model: if data collected for order fulfilment is later used to train a recommendation model, that is a new purpose that needs its own basis.</p>

<h2>Breach reporting with no materiality threshold</h2>
<p>When a personal data breach occurs, the Rules require the organisation to inform the Data Protection Board and each affected person without delay, and to send the Board a detailed report — covering facts, likely consequences, mitigation and remedial measures — within 72 hours of becoming aware of it. Unlike some other regimes, there is no threshold below which a breach need not be reported.</p>
<p>That has engineering consequences. You need detection, logging and forensic capability good enough to reconstruct what happened within three days, and communication templates ready before an incident. The Rules also require reasonable security safeguards — including encryption or equivalent measures, access controls, and logs retained so that unauthorised access can be detected and investigated.</p>

<h2>What changes for AI teams in particular</h2>
<ul>
  <li><strong>Training data needs a lawful basis and a purpose record.</strong> Know which datasets contain personal data, under which consent or legitimate use they were collected, and whether model training falls within that purpose.</li>
  <li><strong>Erasure must reach derived data.</strong> When a person withdraws consent or the purpose is fulfilled, personal data must be erased unless retention is required by law. Plan how that applies to feature stores, embeddings and vector indexes, not just primary tables.</li>
  <li><strong>Children's data is a hard line.</strong> Processing the data of anyone under 18 requires verifiable parental consent, and the Act prohibits tracking, behavioural monitoring and targeted advertising directed at children.</li>
  <li><strong>Publicly available data is not a blank cheque.</strong> The Act excludes personal data made publicly available by the person themselves, but that exemption is narrower than many scraping practices assume.</li>
</ul>

<h2>Significant Data Fiduciaries carry more</h2>
<p>Organisations the government designates as Significant Data Fiduciaries — based on factors such as the volume and sensitivity of data processed and risk to people's rights — must appoint a Data Protection Officer based in India, conduct periodic Data Protection Impact Assessments and audits, and exercise due diligence that algorithmic software they deploy does not pose a risk to the rights of data principals. Large consumer platforms, fintechs and health-tech firms should plan on the assumption they may be designated.</p>

<h2>The cost of getting it wrong</h2>
<p>The Act's schedule of penalties is steep: up to ₹250 crore for failing to take reasonable security safeguards to prevent a breach, and up to ₹200 crore for failing to notify the Board and affected people of a breach.</p>

<h2>A six-step plan for the next six months</h2>
<ol>
  <li><strong>Inventory personal data</strong> across products, analytics, data platforms and AI pipelines — including embeddings and logs.</li>
  <li><strong>Map each dataset to a purpose and a lawful basis</strong>; flag any AI training use that sits outside its original purpose.</li>
  <li><strong>Redesign consent and notice flows</strong> to the Rules' standard, with purpose captured in the data model and withdrawal as easy as consent.</li>
  <li><strong>Build the breach muscle</strong>: detection, log retention, a 72-hour reporting runbook and rehearsals.</li>
  <li><strong>Engineer erasure end to end</strong>, including derived data and backups within defined windows.</li>
  <li><strong>Assign ownership</strong>: a privacy lead with authority, a grievance mechanism for users, and product teams accountable for the flows they own.</li>
</ol>
<p>The organisations that treat DPDP as a product-design question rather than a legal checklist will come out with cleaner data, simpler consent and AI systems they can defend. That is worth more than compliance alone.</p>
`,

  /* ------------------------------------------------------------------ */
  'ai-coding-agents-software-delivery': `
<p class="body-lg">AI coding tools have gone from novelty to default in two years. Most engineering leaders now face a harder question than whether to adopt them: why the productivity gains people feel are so difficult to see in delivery metrics — and what to change so they show up.</p>

<h2>Everyone uses it. Fewer trust it.</h2>
<p>Google's DORA research programme found in its 2025 report on AI-assisted software development that around 90% of technology professionals now use AI at work. Stack Overflow's 2025 Developer Survey tells a more uneasy story: more developers said they actively distrust the accuracy of AI tools (46%) than trust it (33%), with only a small minority reporting high trust.</p>
<p>That combination — near-universal use, limited trust — is the backdrop for every productivity claim you will hear.</p>

<h2>The perception gap</h2>
<p>The most rigorous early evidence came from METR, an independent research organisation. In a randomised controlled trial published in July 2025, 16 experienced open-source developers worked on 246 real issues in repositories they knew well. When allowed to use early-2025 AI tools, they took 19% longer — while estimating afterwards that AI had made them about 20% faster.</p>
<p>The result was specific to its setting: expert developers, large mature codebases, high quality standards. And it has aged. In February 2026 METR reported that its follow-up data suggested developers were likely being sped up by then, but that changes in who was willing to participate — some developers no longer wanted to work without AI at all — made the estimates unreliable, and it redesigned the experiment. The honest summary is that the size of the effect depends heavily on the task, the codebase and the developer, and that self-reported speed-ups are not a measurement.</p>

<h2>What delivery data shows</h2>
<p>DORA's framing is the most useful one for leaders: AI is an <strong>amplifier</strong>. It magnifies the strengths of high-performing teams and the dysfunctions of struggling ones. In its 2025 data, AI adoption was associated with higher software delivery throughput — a reversal from 2024 — but it continued to be associated with <em>lower</em> delivery stability. Teams with strong foundations, including a high-quality internal platform, were better placed to turn AI use into organisational performance. DORA's findings are associations, not proof of cause, but the direction is consistent with what many teams report: more code, faster, with more rework.</p>

<h2>The bottleneck moves</h2>
<p>When generating code becomes cheap, the constraint shifts to everything around it: understanding the problem, reviewing changes, testing, integrating and operating what was built. A team that doubles the rate at which pull requests are opened without changing review capacity, test coverage or release practices should expect queues, larger batches and more incidents — exactly the stability pattern DORA observes.</p>
<blockquote>The question is no longer "how fast can we write code?" It is "how fast can we safely verify and ship it?"</blockquote>

<h2>Where coding agents create value today</h2>
<ul>
  <li><strong>Well-specified, verifiable work</strong>: tests, migrations, dependency upgrades, boilerplate and repetitive refactors where success can be checked automatically.</li>
  <li><strong>Exploration</strong>: getting oriented in an unfamiliar codebase, explaining legacy modules, sketching alternatives.</li>
  <li><strong>Prototypes</strong>: throwaway code that answers a product question quickly.</li>
  <li><strong>Documentation and review assistance</strong>: summarising changes, flagging likely issues for a human reviewer.</li>
</ul>
<p>They add least — and risk most — on ambiguous requirements, architecture decisions, security-sensitive code and changes that cut across many systems, where the expensive part is judgement rather than typing.</p>

<h2>An operating model that makes the gains real</h2>
<ol>
  <li><strong>Specify before generating.</strong> Acceptance criteria and tests first; agents are far more reliable against an executable definition of done.</li>
  <li><strong>Keep changes small.</strong> Small pull requests are easier to review and safer to release, whoever wrote them.</li>
  <li><strong>Invest in the verification path.</strong> Fast CI, strong test coverage, security and dependency scanning, and preview environments are what let teams absorb more change.</li>
  <li><strong>Budget review time explicitly.</strong> If review is unfunded, quality is the variable that absorbs the extra volume.</li>
  <li><strong>Keep ownership human.</strong> Every change has an accountable engineer who understands it, whatever produced the first draft.</li>
</ol>

<h2>Measure outcomes, not activity</h2>
<p>Lines of code, suggestion-acceptance rates and self-reported time savings are easy to collect and nearly useless for decisions. Track delivery outcomes — lead time for changes, deployment frequency, change failure rate, time to restore service and rework — before and after rollout, and compare teams or repositories where you can. Count the full cost: tool licences and tokens, plus the review and rework the new volume creates.</p>
<p>The teams that win with AI coding tools are not the ones generating the most code. They are the ones that rebuilt their delivery system to verify and ship it safely.</p>
`,

  /* ------------------------------------------------------------------ */
  'ai-unit-economics-inference': `
<p class="body-lg">The price of AI capability is falling faster than almost any technology cost in memory. Yet many teams find their AI bills rising. Both are true at once, and understanding why is now a core skill for anyone who prices, budgets or architects an AI product.</p>

<h2>Two curves moving in opposite directions</h2>
<p>Stanford's 2025 AI Index measured the cost of querying a model that matches GPT-3.5's performance on a standard knowledge benchmark. It fell from about $20 per million tokens in November 2022 to $0.07 by October 2024 — a drop of more than 280-fold in roughly 18 months, driven largely by increasingly capable small models. Across tasks, the report found inference prices falling by anywhere from 9 to 900 times per year.</p>
<p>But that is the price of a <em>fixed</em> level of capability. The frontier stays expensive, and usage patterns are changing what each task consumes. Reasoning models think at length before answering. Agents call models repeatedly in a loop. Retrieval stuffs long documents into context. A feature that used one call two years ago may now use dozens. Unit prices fall; units per task rise.</p>

<h2>The metric that matters: cost per successful outcome</h2>
<p>Cost per token is a supplier's metric. The product metric is the fully loaded cost of a <em>successful</em> outcome — a resolved ticket, a correctly processed invoice, an accepted draft:</p>
<blockquote>Cost per successful outcome = (model calls × tokens × price, plus retries, tools and infrastructure, plus human review time) ÷ outcomes that met the quality bar</blockquote>
<p>This framing changes decisions. A cheaper model that fails more often can cost more per outcome once retries and human corrections are counted. A more expensive model that resolves the task in one pass may be the economical choice. Without an evaluation set that measures success, you cannot compute the denominator — which is one more reason evaluation comes before optimisation.</p>

<h2>Five architectural levers</h2>
<p><strong>1. Route and cascade.</strong> Not every request needs the most capable model. Classify requests and send easy ones to small, fast models, escalating only when needed. Research has shown how much this can matter: the FrugalGPT study reported matching the performance of the best individual model on its benchmarks with cost reductions of up to 98%, by cascading through cheaper models first.</p>
<p><strong>2. Cache aggressively.</strong> Major providers now discount repeated prompt prefixes heavily. Structure prompts so stable content — instructions, policies, reference documents — comes first and is reused across calls. Cache final answers too, where the same question recurs.</p>
<p><strong>3. Be disciplined with context.</strong> Long contexts are convenient and costly, and more is not always better: research on long-context use found models make more reliable use of information at the start and end of the context than in the middle. Retrieve what is relevant instead of sending everything.</p>
<p><strong>4. Batch what isn't urgent.</strong> Overnight classification, enrichment and evaluation jobs rarely need real-time responses; providers' batch interfaces are typically priced well below interactive calls.</p>
<p><strong>5. Right-size the model.</strong> For narrow, high-volume tasks, a smaller model — prompted well, fine-tuned or distilled from a larger one — can match quality at a fraction of the cost and latency.</p>

<h2>Pricing AI features without eroding margin</h2>
<p>AI changes software gross margins: every use carries a variable cost that traditional SaaS features do not. Before launch, model the cost distribution of your heaviest users, not the average one. Consider usage-based or tiered pricing for the most expensive capabilities, set sensible limits, and design graceful degradation — a cheaper path when a budget is reached — rather than hard failures.</p>

<h2>Build for model churn</h2>
<p>When prices and capabilities move this fast, the model you launch with will not be the one you run in a year. Put an abstraction layer between your product and providers, keep prompts and configurations versioned, and maintain an evaluation suite that can tell you within hours whether a cheaper or newer model is safe to adopt. Teams that can swap models confidently capture each price drop; teams that can't are locked into last year's economics.</p>

<h2>A quarterly review ritual</h2>
<ul>
  <li>Re-measure cost per successful outcome for each AI feature.</li>
  <li>Re-run your evaluation suite against newer and cheaper models.</li>
  <li>Revisit features you shelved as too expensive — some will now be viable.</li>
  <li>Check that pricing still covers the cost profile of your heaviest users.</li>
</ul>
<p>In a market where the price of capability keeps collapsing, the durable advantage is not access to a particular model. It is the measurement and architecture that let you take advantage of every price drop as it happens.</p>
`,

  /* ------------------------------------------------------------------ */
  'building-rag-systems': `
<p class="body-lg">Retrieval-augmented generation — grounding a language model's answers in your own documents and data — is the default architecture for enterprise AI assistants. It is also where many of them quietly underperform. In almost every case, the problem is not the language model. It is the retrieval.</p>

<h2>Why retrieval is the hard problem</h2>
<p>The original RAG research combined a retriever with a generator so that answers could draw on knowledge outside the model's parameters. The principle still holds: a model can only reason over the context it is given. If the passage containing the answer never reaches it, the best prompt in the world will not rescue the response — and a fluent, confident wrong answer is often worse than none.</p>
<p>Most underperforming systems share the same weaknesses: fixed-size chunks that split the information needed to answer a question, embedding search that misses exact terms like product codes and policy numbers, and no way to tell whether a failure came from retrieval or generation.</p>

<h2>Chunk for meaning, and keep the context</h2>
<p>Split documents along their natural structure — sections, clauses, table rows — rather than every few hundred tokens. A chunk should be able to stand on its own. Where it cannot, add the context it lost: the document title, the section it came from, the entity it refers to.</p>
<p>Anthropic's work on "contextual retrieval" quantified the value of that last step. Prepending a short, generated description of each chunk's place in its document before embedding and indexing it reduced the rate of failed retrievals by 35%; combining contextual embeddings with contextual keyword search reduced it by 49%, and adding a re-ranking step improved results further.</p>

<h2>Use hybrid search</h2>
<p>Dense vector search captures meaning; keyword search (such as BM25) captures exact terms. Enterprise questions need both — "what is the refund policy for order type B2?" depends on the literal string "B2" as much as on the concept of a refund. Run both, merge the results, and let a re-ranker decide.</p>

<h2>Rewrite queries before searching</h2>
<p>Users ask short, ambiguous, conversational questions that look nothing like the documents that answer them. Rewrite the query into a standalone form using conversation history, expand abbreviations and synonyms, and for complex questions, decompose them into sub-queries that can each be retrieved separately.</p>

<h2>Re-rank, then assemble the context carefully</h2>
<p>Retrieve broadly — tens of candidates — then use a cross-encoder or re-ranking model to select the handful that are genuinely relevant. Placement matters too. The "Lost in the Middle" study found that language models use information at the beginning and end of long contexts more reliably than information in the middle. Put the strongest evidence first, keep the context focused, and resist the temptation to send everything just because the context window allows it.</p>

<h2>Ground answers and show sources</h2>
<p>Instruct the model to answer only from the provided context, to say when the context is insufficient, and to cite the passages it used. Citations do double duty: they let users verify answers, and they make failures visible to the team improving the system.</p>

<h2>Respect permissions and freshness</h2>
<p>In the enterprise, retrieval must enforce the same access controls as the source systems — filter by the user's permissions at query time, not after generation. Build incremental indexing so updated policies replace old ones promptly, and record which version of a document an answer came from.</p>

<h2>Evaluate retrieval and generation separately</h2>
<p>When an answer is wrong, you need to know which half failed. Measure retrieval with questions whose supporting passages you know — did the right chunk appear in the top results? — and measure generation for faithfulness to the retrieved context and relevance to the question. Frameworks such as RAGAS formalise metrics like faithfulness, answer relevance and context precision and recall. Build your test set from real user questions, including the awkward ones, and re-run it on every change to chunking, embeddings, prompts or models.</p>

<h2>Know when not to use RAG</h2>
<p>RAG is for unstructured knowledge. Questions about numbers in a database — "what were Q3 sales in the north region?" — are better answered by letting the model call a well-defined query tool against the source of truth than by retrieving text that mentions sales. Many strong assistants combine both: retrieval for documents, tools for data.</p>
`,

  /* ------------------------------------------------------------------ */
  'product-manager-guide-ai-features': `
<p class="body-lg">Traditional product requirements assume deterministic software: given this input, the system does that. AI features break the assumption. The same input can produce different outputs, quality varies across cases, and behaviour can shift when a model is updated. Product leaders who ship AI well replace the specification with something more useful — an evaluation.</p>

<h2>Redefine "done"</h2>
<p>For an AI feature, "done" is not "the demo worked". It is a measured level of quality on a representative set of cases, agreed before the build starts: for example, "drafts are accepted without major edits in at least the target share of cases in our evaluation set, with no unsafe outputs". That definition gives engineering a target, gives stakeholders an honest picture, and gives you a gate for each stage of rollout.</p>

<h2>Build the evaluation set before the feature</h2>
<p>Start with real examples — anonymised tickets, documents, queries — not invented ones. A first set of one to two hundred cases is enough to learn a great deal. Include:</p>
<ul>
  <li>the common cases that make up most volume;</li>
  <li>the hard cases experts argue about;</li>
  <li>the edge cases and adversarial inputs that could cause harm;</li>
  <li>for each, the expected behaviour — including when the right answer is "I don't know" or a hand-off to a person.</li>
</ul>
<p>Writing expected behaviour forces the product decisions that are otherwise deferred until launch: what tone, how much detail, when to refuse, when to escalate.</p>

<h2>Combine automated checks, model judges and human review</h2>
<p>Cheap deterministic checks — format, length, required fields, banned content — should run on every change. For qualities that are hard to check with code, an LLM can act as a judge: research on MT-Bench found that strong models used as judges agreed with human preferences at rates comparable to agreement between humans. But judges have biases of their own, so calibrate them against human-labelled examples and re-check periodically. And keep a regular human review of real production traces; practitioners consistently find it is where the most important failure modes are discovered.</p>

<h2>Measure in layers</h2>
<ol>
  <li><strong>Quality</strong> — accuracy, faithfulness to sources, helpfulness on your evaluation set.</li>
  <li><strong>Safety and policy</strong> — harmful, biased or non-compliant outputs, and refusal behaviour.</li>
  <li><strong>Experience</strong> — latency, cost per interaction, and how often users edit, retry or abandon.</li>
  <li><strong>Business outcome</strong> — the metric the feature exists to move.</li>
</ol>
<p>A feature can score well on the first layer and fail on the fourth. Track all four from the first release.</p>

<h2>Design for being wrong</h2>
<p>Because AI features will sometimes be wrong, the experience must make errors cheap. Guidance such as Google's People + AI Guidebook and Microsoft's Guidelines for Human-AI Interaction converge on the same principles: set expectations about what the system can and can't do, show where answers come from, make correction effortless, and fail gracefully. A drafting feature that users can edit inline is far more forgiving than one that acts on their behalf.</p>

<h2>Roll out in stages, with gates</h2>
<p>Ship to internal users, then a small cohort, then wider — moving to each stage only when the evaluation and production metrics meet the agreed bar. Keep the evaluation suite in continuous integration so prompt changes, retrieval tweaks and model upgrades are tested before they reach users.</p>

<h2>Plan for drift and change</h2>
<p>Model providers update models, user behaviour shifts and your data changes. Monitor quality signals in production, sample traces for review every week, and add each newly discovered failure to the evaluation set so it can never silently return. Over time the evaluation set becomes the most valuable asset the team owns — the precise, executable definition of what your product is supposed to do.</p>
`,

  /* ------------------------------------------------------------------ */
  'ux-of-ai-designing-trust': `
<p class="body-lg">Enterprise AI fails in two opposite ways. People ignore it, double-checking everything until it saves no time at all. Or they trust it too much, accepting confident answers that are wrong. Both are design failures. The goal is not maximum trust — it is calibrated trust: relying on AI where it is strong and checking it where it is weak.</p>

<h2>The jagged frontier</h2>
<p>The clearest evidence for why calibration matters comes from a field experiment run by researchers from Harvard Business School and other institutions with 758 consultants at Boston Consulting Group. On tasks inside GPT-4's capability frontier, consultants using the model completed 12.2% more tasks, finished them 25.1% faster and produced substantially higher-quality work. On a task deliberately chosen to fall outside that frontier, consultants using AI were 19 percentage points less likely to reach the correct answer than those working without it.</p>
<p>The authors called this a "jagged technological frontier": tasks that look similarly difficult to a person can sit on opposite sides of what the AI can do reliably. Users cannot see the frontier, so they over-rely where they should be careful. That is a design problem.</p>

<h2>Overtrust and undertrust are both costly</h2>
<p>Decades of human-factors research on automation describe complacency and automation bias — the tendency to accept automated recommendations without sufficient scrutiny, especially when people are busy. Undertrust is the mirror image: users who were burned once verify everything, and the system delivers no value. Good design moves both groups toward the middle.</p>

<h2>Design principles for calibrated trust</h2>
<p>Microsoft's research-based Guidelines for Human-AI Interaction and Google's People + AI Guidebook offer well-tested starting points. In enterprise settings, five principles matter most:</p>
<ol>
  <li><strong>Make capabilities and limits clear.</strong> Tell people what the system is good at and where it struggles — in the interface, at the moment it matters, not in onboarding documents.</li>
  <li><strong>Show the evidence.</strong> Cite sources, highlight the passages or fields an answer relied on, and make them one click away. Verification should take seconds, not minutes.</li>
  <li><strong>Express uncertainty usefully.</strong> A raw confidence score means little to most people. "Two of the three source documents disagree on this date" is actionable.</li>
  <li><strong>Make correction effortless.</strong> Inline editing, quick accept-or-reject, and an easy way to say "this is wrong and here's why" — with those corrections feeding the team's evaluation set.</li>
  <li><strong>Scale autonomy with stakes.</strong> Suggest for low-stakes actions, require confirmation for consequential ones, and keep a clear path to a human.</li>
</ol>

<h2>Adoption is organisational design, too</h2>
<p>The best interface fails if the surrounding system punishes careful use. If analysts are measured purely on cases per hour, verification looks like lost productivity and rubber-stamping looks like success. Align incentives with outcomes — accuracy, customer resolution, rework avoided — not raw throughput.</p>
<p>Training should happen inside the workflow, on real examples, and should teach people specifically where the system is weak. Champions inside each team, who have used the tool on their own work, are more persuasive than any central announcement. And roles may need to change: when AI drafts and people review, the review skill becomes the job.</p>

<h2>Measure the quality of reliance, not just usage</h2>
<p>Usage counts tell you whether people open the tool. They don't tell you whether reliance is healthy. Track signals that do:</p>
<ul>
  <li><strong>Override and edit rates</strong> — near zero can signal rubber-stamping; very high signals undertrust or poor quality.</li>
  <li><strong>Verification behaviour</strong> — whether people open sources on high-stakes answers.</li>
  <li><strong>Error escape rate</strong> — AI-assisted mistakes that reached customers or downstream systems.</li>
  <li><strong>Time to resolution and rework</strong> — the outcomes the tool exists to improve.</li>
</ul>
<p>Trust in AI is not built with reassurance. It is built by systems that are honest about their limits, easy to check and easy to correct — inside organisations that reward people for using them well.</p>
`,

  /* ------------------------------------------------------------------ */
  'post-quantum-cryptography-deadlines': `
<p class="body-lg">For years, post-quantum cryptography was a research topic with no date attached. That changed on 27 October 2026, when the US National Institute of Standards and Technology finalised its roadmap for retiring the public-key algorithms that protect almost every digital system today. RSA and elliptic-curve cryptography now have an expiry date — and migrating away from them is a multi-year programme most organisations have not yet started.</p>

<h2>What NIST decided</h2>
<p>NIST published its first three post-quantum standards in August 2024: FIPS 203 (ML-KEM) for key establishment, and FIPS 204 (ML-DSA) and FIPS 205 (SLH-DSA) for digital signatures. Its final report <em>IR 8547, Transition to Post-Quantum Cryptography Standards</em>, sets out how the old algorithms will be phased out: quantum-vulnerable public-key algorithms are to be <strong>deprecated after 2030</strong> and <strong>disallowed under NIST standards after 2035</strong>, with high-risk systems expected to move much earlier.</p>
<p>The US federal timeline is tighter still. NIST notes that a 2026 executive order requires federal high-value assets and high-impact systems to migrate key establishment by 2030 and digital signatures by 2031. Other governments are converging on similar dates: the UK's National Cyber Security Centre has set 2028 for discovery and planning, 2031 for high-priority migrations and 2035 for completion, and the EU's coordinated roadmap asks member states to start by the end of 2026 and finish high-risk use cases by 2030.</p>

<h2>Why 2035 is closer than it looks</h2>
<p>No one knows when a quantum computer capable of breaking RSA or elliptic-curve cryptography will exist. Two features of the problem make waiting for certainty a poor strategy.</p>
<ul>
  <li><strong>"Harvest now, decrypt later."</strong> Adversaries can capture encrypted traffic today and decrypt it once the capability arrives. Any data that must stay confidential beyond the early 2030s — health records, financial data, intellectual property, government communications — is already exposed in principle.</li>
  <li><strong>Migration is slow.</strong> Cryptography is embedded in protocols, libraries, hardware security modules, certificates, firmware and third-party products. Past transitions, such as retiring SHA-1, took most organisations many years.</li>
</ul>

<h2>Where the work actually is</h2>
<p>The hard part is not choosing algorithms — NIST has done that. It is finding every place cryptography is used and changing it without breaking anything:</p>
<ul>
  <li><strong>Transport</strong>: TLS on public endpoints, internal service-to-service traffic, VPNs and SSH.</li>
  <li><strong>Identity</strong>: certificate authorities, code signing, document signing, single sign-on tokens and hardware keys.</li>
  <li><strong>Data at rest</strong>: key-wrapping schemes and key-management systems that rely on public-key cryptography.</li>
  <li><strong>Products you buy</strong>: cloud services, network appliances, payment terminals, IoT and operational technology with long replacement cycles.</li>
</ul>
<p>Post-quantum keys and signatures are also larger than their predecessors, which can affect handshake sizes, bandwidth, constrained devices and anything that stores or transmits certificates. Hybrid schemes that combine a classical and a post-quantum algorithm are a common transitional approach while confidence and interoperability build.</p>

<h2>A five-step programme</h2>
<ol>
  <li><strong>Build a cryptographic inventory.</strong> Catalogue algorithms, key sizes, libraries, certificates and protocols across applications, infrastructure and suppliers — a "cryptographic bill of materials". Most organisations discover far more usage than they expected.</li>
  <li><strong>Prioritise by data lifetime and exposure.</strong> Systems carrying long-lived confidential data and internet-facing key exchange come first, because they are exposed to harvest-now-decrypt-later today.</li>
  <li><strong>Design for crypto-agility.</strong> Centralise cryptographic choices in well-maintained libraries and configuration rather than hard-coding them, so algorithms can change again without rewriting applications.</li>
  <li><strong>Put post-quantum readiness into procurement.</strong> Ask vendors for their PQC roadmaps and support for FIPS 203 and 204, and make it a contractual requirement for long-lived systems.</li>
  <li><strong>Pilot, measure, then scale.</strong> Start with hybrid key exchange on selected endpoints, measure performance and compatibility, and expand in waves aligned to normal refresh cycles.</li>
</ol>

<h2>What to do this quarter</h2>
<p>Assign an owner for cryptographic migration, start the inventory with your most sensitive data flows, and add post-quantum questions to vendor reviews. None of this requires a quantum computer to exist — only the recognition that the deadline for the world's most widely used cryptography is now written down.</p>
`,

  /* ------------------------------------------------------------------ */
  'ai-power-constraint': `
<p class="body-lg">For most of the past decade, the binding constraint on enterprise technology was talent or budget. For AI, it is increasingly electricity. The International Energy Agency's latest outlook, published in November 2026, expects data-centre power use to roughly double by 2030 — and warns that grids, equipment and supply chains may not keep up. That has consequences well beyond the energy sector.</p>

<h2>What the IEA is saying</h2>
<p>In its 2025 special report <em>Energy and AI</em>, the IEA projected that global data-centre electricity consumption would more than double to around 945 TWh by 2030, with AI the most important driver. In the United States, data centres were expected to account for nearly half of all growth in electricity demand to 2030; globally, around one-tenth.</p>
<p>The IEA's World Energy Outlook 2026, released in November, raised the stakes. As reported at launch, it sees data-centre use reaching about 1,000 TWh a year by 2030 under current policies — roughly double today — with AI infrastructure responsible for most of the increase. It also cautions that buildout could be slowed by grid constraints, shortages of power equipment and chips, and local opposition.</p>
<blockquote>The question for business leaders is no longer only "which model?" It is "where, at what cost, and with what reliability can we run it?"</blockquote>

<h2>Why this matters to companies that will never build a data centre</h2>
<ul>
  <li><strong>Capacity and price.</strong> When power is scarce in a region, capacity for AI workloads becomes harder to secure and more expensive. Expect constraints to show up as waitlists, regional availability limits and pricing that reflects energy costs.</li>
  <li><strong>Location and latency trade-offs.</strong> The cheapest, most available capacity may not be where your users or data residency rules are. Architecture decisions about where inference runs are becoming commercial decisions too.</li>
  <li><strong>Sustainability commitments.</strong> AI workloads add to the emissions organisations report from purchased cloud services. Where new demand is met by fossil generation, AI growth can collide with climate targets.</li>
  <li><strong>Resilience.</strong> Concentrating critical AI workloads in a single constrained region is an operational risk, not just a cost question.</li>
</ul>

<h2>Efficiency is now strategy</h2>
<p>The good news is that the most effective responses are also good engineering. Every unit of compute avoided is power, cost and emissions saved.</p>
<ol>
  <li><strong>Right-size models.</strong> Use the smallest model that meets the quality bar for each task, and route only hard requests to large models. (We cover the economics in <a href="/insights/ai-unit-economics-inference">Designing for falling inference costs</a>.)</li>
  <li><strong>Cut wasted tokens.</strong> Cache repeated work, keep contexts focused and cap agent loops — consumption, not just price per token, drives energy use.</li>
  <li><strong>Shift flexible work.</strong> Batch jobs, evaluations and model training can often run when and where power is cheaper and cleaner.</li>
  <li><strong>Measure it.</strong> Ask providers for energy and carbon data per workload or region, and track it alongside cost per outcome.</li>
</ol>

<h2>Questions to put to your cloud and AI providers</h2>
<ul>
  <li>In which regions can you guarantee capacity for our AI workloads over the next two to three years?</li>
  <li>How is the electricity for those regions sourced, and what emissions data can you provide per workload?</li>
  <li>How would energy-driven price changes flow through to our contracts?</li>
  <li>What options exist to run flexible workloads in lower-carbon regions or time windows?</li>
</ul>

<h2>The takeaway</h2>
<p>AI capability is getting cheaper per unit, but the physical infrastructure behind it is becoming a genuine constraint. Organisations that treat efficiency, location and energy as first-class design inputs — rather than as a sustainability footnote — will secure capacity more reliably, pay less for it and keep their climate commitments credible.</p>
`,

  /* ------------------------------------------------------------------ */
  'ai-search-b2b-discovery': `
<p class="body-lg">For two decades, being found by business buyers meant ranking on Google and converting the click. That model is fraying. Buyers increasingly ask AI assistants for recommendations and read synthesised answers instead of visiting websites. For B2B companies, the question is shifting from "do we rank?" to "are we in the answer — and is the answer right?"</p>

<h2>The evidence</h2>
<p>In April 2026 G2 published research based on a March survey of 1,076 B2B software buyers. It found that 51% now start their research with an AI chatbot more often than with Google, up from 29% a year earlier, and that 69% said an AI chatbot had led them to choose a different vendor from the one they initially planned.</p>
<p>On the search side, a Pew Research Center study of real Google usage in 2025 found that people who saw an AI summary clicked a traditional search result in 8% of visits, compared with 15% when no summary appeared — and clicked links inside the summary itself in just 1%. Google has disputed aspects of that methodology, but the direction matches what many publishers and marketers report.</p>
<p>Analysts anticipated the shift. In 2024 Gartner predicted that traditional search engine volume would fall 25% by 2026 as people turned to AI chatbots and virtual agents. The picture is not one-way, though: a later Gartner consumer survey found only about a third of consumers believe generative AI chatbots are as effective as search engines for learning new information. Buyers are adding AI to their research, not abandoning search — which means you need to show up well in both.</p>

<h2>What changes for B2B growth teams</h2>
<ul>
  <li><strong>The shortlist forms before the website visit.</strong> If a buyer's first conversation is with an AI assistant, your positioning is filtered through what the model has learned and retrieved about you.</li>
  <li><strong>Clicks become a weaker signal.</strong> Fewer visits do not necessarily mean less influence — but they make attribution harder and traffic-based targets less meaningful.</li>
  <li><strong>Third-party presence matters more.</strong> Assistants draw on reviews, comparisons, documentation, community discussion and analyst coverage, not just your own pages.</li>
</ul>

<h2>A practical playbook</h2>
<ol>
  <li><strong>Audit how assistants describe you.</strong> Ask the major assistants the questions your buyers ask — "best options for X", "Y vs Z", "is Y suitable for regulated industries?" — and record whether you appear, how you are described and which sources are cited. Repeat monthly; the answers change.</li>
  <li><strong>Publish answerable, specific content.</strong> Clear statements of what you do, for whom, with what constraints and at what price point are easier for both people and models to use than vague positioning. Original research, implementation detail and honest comparisons tend to be cited; generic thought leadership rarely is.</li>
  <li><strong>Get the fundamentals right.</strong> Google's guidance for site owners says there are no special requirements or markup needed to appear in its AI features beyond being indexed and eligible for a snippet — optimising for AI search is still good SEO. Fast, crawlable pages, clear headings and current documentation help people and machines alike.</li>
  <li><strong>Strengthen the sources assistants trust.</strong> Encourage genuine reviews, keep listings and partner directories accurate, contribute to industry publications and maintain public documentation.</li>
  <li><strong>Correct the record.</strong> When assistants repeat outdated or wrong information, fix it at the source — your pages, your listings, the third-party articles being cited.</li>
  <li><strong>Measure differently.</strong> Track share of voice in AI answers for your priority questions, branded search and direct traffic, and ask new prospects how they found you. Treat vendor claims of dramatic "AI search conversion" lifts with caution until you can measure your own.</li>
</ol>

<h2>What not to do</h2>
<p>Resist tactics that try to game models with keyword-stuffed pages or mass-produced content. They erode trust with human readers, can be penalised by search systems and rarely survive the next model update. The durable strategy is the old one, applied to a new interface: be the clearest, most credible and most useful source on the problems your customers need to solve.</p>
`,

  /* ------------------------------------------------------------------ */
  'ai-model-lifecycle-risk': `
<p class="body-lg">On 30 November 2026, two changes land on the same day. Anthropic retires Claude Sonnet 4.5 from its API — requests to retired models fail — and OpenAI shuts down its Agent Builder, along with related evaluation and stored-prompt features. Neither is unusual. Both are reminders that every AI feature you ship depends on components with a published end-of-life, set by someone else.</p>

<h2>Model retirement is routine — and accelerating</h2>
<p>AI providers deprecate models as new generations arrive, typically with a notice period measured in months. Anthropic's documentation, for example, lists Sonnet 4.5 as deprecated on 30 September 2026 with retirement on 30 November, and recommends migrating to a newer model; it also notes that partner-operated platforms such as Amazon Bedrock and Google Cloud set their own schedules, so the same model can retire on different dates depending on where you call it. OpenAI's deprecations page lists Agent Builder's shutdown and points developers to its Agents SDK or Workspace Agents.</p>
<p>A replacement model is rarely a drop-in swap. Output style, formatting, refusal behaviour, tool-calling conventions and supported parameters can all change. Prompts tuned for one model can quietly degrade on the next.</p>

<h2>Three kinds of lifecycle risk</h2>
<ul>
  <li><strong>Model retirement</strong> — the specific model version you depend on stops working on a fixed date.</li>
  <li><strong>Behaviour drift</strong> — aliases that point to "the latest" model change underneath you, shifting quality without a code change.</li>
  <li><strong>Platform retirement</strong> — hosted builders, evaluation tools or stored-prompt features are withdrawn, taking configuration and history with them if it lived only on the vendor's platform.</li>
</ul>

<h2>Build for change from day one</h2>
<ol>
  <li><strong>Pin versions deliberately.</strong> Use dated model identifiers in production so upgrades are decisions, not surprises; use aliases only where drift is acceptable.</li>
  <li><strong>Own your prompts, workflows and evaluations.</strong> Keep them in version control in your own systems. Hosted builders are useful for prototyping, but the definitions your product depends on should be portable.</li>
  <li><strong>Maintain an evaluation suite.</strong> A representative set of real cases with expected behaviour lets you test a replacement model in hours and quantify what changed. Without it, migration is guesswork. (See <a href="/insights/product-manager-guide-ai-features">Evals are the new spec</a>.)</li>
  <li><strong>Abstract the provider.</strong> A thin internal layer between your product and model APIs makes it practical to switch models — or providers — when retirement, pricing or quality demands it.</li>
  <li><strong>Track every dependency.</strong> Keep an inventory of models, versions, platforms and regions in use, with owners and published retirement dates, and subscribe to provider deprecation notices.</li>
</ol>

<h2>A migration playbook</h2>
<ul>
  <li><strong>On notice:</strong> identify every system using the affected model or feature, including scheduled jobs and internal tools that are easy to forget.</li>
  <li><strong>Evaluate:</strong> run your evaluation suite on the recommended replacement and at least one alternative; review differences in format, tone, refusals and tool use.</li>
  <li><strong>Adapt:</strong> adjust prompts and parsing, then re-run the evaluations until results meet the bar.</li>
  <li><strong>Roll out gradually:</strong> shadow or canary traffic first, with monitoring on quality signals and error rates.</li>
  <li><strong>Finish early:</strong> aim to complete weeks before the retirement date, not on it.</li>
</ul>

<h2>Governance, not just engineering</h2>
<p>For regulated workloads, a model change can be a material change to a system that has been assessed, documented or approved. Build model updates into change management, keep records of which version produced which outputs, and make sure risk and compliance teams know the lifecycle calendar. Treated this way, a vendor's deprecation notice becomes a scheduled upgrade — not an outage.</p>
`,
};
