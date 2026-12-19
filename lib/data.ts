export const profile = {
  name: 'Ore Ajibade',
  role: 'Business & Data Analytics',
  location: 'Atlanta, GA',
  email: 'danorete@gmail.com',
  phone: '(470) 269-3298',
  phoneHref: 'tel:+14702693298',
  github: 'https://github.com/danorete',
  linkedin: 'https://www.linkedin.com/in/ore-ajibade',
  status:
    'Seeking Summer 2027 internships and Fall 2027 full-time opportunities in Data Analytics, Business Intelligence, and Applied AI.',
  headline: 'Turning Data into Business Decisions Through Analytics and AI',
  subtitle:
    'B.B.A. in Computer Information Systems (Digital Innovation and Analytics) at Georgia State University · Incoming Finance Intern @ KaMin · Former AI Intern @ BalanX Bio · 1st Place Team, Microsoft AI Agent-A-Thon.',
}

export const heroStats = [
  { label: '1st Place Team @ Microsoft Agent-A-Thon', metric: '1st', icon: 'trophy' },
  { label: 'Invoice Line Items Cleaned', metric: '1M+', icon: 'database' },
  { label: 'Handshake AI Tasks, Top 0.2% by Volume', metric: '2,973', icon: 'graph' },
  { label: 'Microsoft Certified: Azure Fundamentals', metric: 'AZ-900', icon: 'badge' },
] as const

export const heroFacts = [
  {
    label: 'Education',
    value:
      'B.B.A. in Computer Information Systems (Digital Innovation and Analytics), Georgia State University',
    detail: 'Expected May 2027',
  },
  {
    label: 'Founder',
    value: 'Link, a networking companion for students',
    detail: 'Nov 2026 to Present · Live demo · 816 automated tests',
  },
  {
    label: 'Next',
    value: 'Incoming Finance Intern, KaMin (Financial Planning & Analysis)',
    detail: 'Jan 2027 – Apr 2027',
  },
  {
    label: 'Now',
    value: 'AI Trainer, Handshake AI · Student Ambassador, GSU Career Services',
    detail: 'Handshake Jul 2026 – Present · Career Services Aug 2026 – Present',
  },
  {
    label: 'Recent',
    value: 'AI Intern, BalanX Bio',
    detail: 'Aug 2026 – Oct 2026 · Remote',
  },
  {
    label: 'Recognition',
    value: '1st Place Team, Microsoft x NSBE Agent-A-Thon',
    detail: '60-minute live sprint',
  },
] as const

export type Experience = {
  company: string
  role: string
  period: string
  location: string
  points: string[]
  tags: string[]
}

export const experiences: Experience[] = [
  {
    company: 'KaMin',
    role: 'Incoming Finance Intern',
    period: 'Jan 2027 – Apr 2027',
    location: 'Atlanta, GA',
    points: [
      'Accepted an internship with the Financial Planning & Analysis team, scheduled for January 4 through April 2, 2027.',
    ],
    tags: ['FP&A', 'Incoming'],
  },
  {
    company: 'Handshake AI',
    role: 'AI Trainer',
    period: 'Jul 2026 – Present',
    location: 'Remote',
    points: [
      'Completed 2,973 response ranking tasks over 301 hours, placing in the top 0.2 percent of fellows by task volume according to the Handshake AI 2026 year-end recap.',
      'Evaluated competing AI responses across business and creative writing, technical explanations, academic research and everyday recommendations, writing rationales on reasoning, evidence and organization.',
      'Scored outputs against rubrics, verified model generated code for correctness, and fact checked claims against reliable sources, flagging unsupported statements.',
    ],
    tags: ['Model evaluation', 'Preference ranking', 'Code review', 'Fact checking', 'Prompt writing'],
  },
  {
    company: 'Georgia State University Career Services',
    role: 'Student Ambassador',
    period: 'Aug 2026 – Present',
    location: 'Atlanta, GA',
    points: [
      'Support 50 to 100 students weekly and schedule 10 to 15 appointments daily, handling check-ins, phone calls and email inquiries during front-desk rotations.',
      'Promote career events through classroom visits and flyers, reaching more than 50 students during Résumé Days, and give preliminary résumé guidance when advisors are occupied.',
      'Rebuilt a seven-sheet Excel workbook for employer relations, adding filterable tables, automatic numbering and dropdown status tracking.',
      'Organized $23,500 in event expenses, flagged a missing $500 expense, and built an Excel summary that revealed a $1,231 budget overage across four categories.',
    ],
    tags: ['Excel', 'Budget reporting', 'Event promotion', 'Front desk'],
  },
  {
    company: 'BalanX Bio',
    role: 'AI Intern',
    period: 'Aug 2026 – Oct 2026',
    location: 'Remote',
    points: [
      'Contributed to an AI health digital twin proof of concept for an early-stage wearable team (graph-based RAG over a Neo4j knowledge graph), building the baseline statistics layer and the demo dashboard.',
      "Built anomaly detection on a three-tier z-score scale from each user's own sample standard deviation, and cut false-positive trend alerts by gating least-squares slopes behind a two-standard-error threshold.",
      'Shipped 108 automated tests covering statistics, the data contract, and end-to-end rendering, with computation isolated in a service layer so a mock-to-live API switch changes one function.',
      'Built a GitHub knowledge base with Claude Code from 15+ documents, including a 60-page architecture specification, with a 100+ term glossary, and explained the baseline logic to nontechnical stakeholders.',
    ],
    tags: ['Python', 'pandas', 'NumPy', 'Streamlit', 'Altair', 'Claude Code'],
  },
  {
    company: 'World of Coca-Cola',
    role: 'Retail Sales Associate',
    period: 'May 2025 – Jun 2026',
    location: 'Atlanta, GA',
    points: [
      'Regularly ranked among the top 10 associates for surprise pack upselling, keeping an upsell rate of at least 30% across weeks of roughly 100 to 700 transactions.',
      'Asked visitors about their interests, budgets and gift recipients before recommending beverages, merchandise and souvenir packs, and was regularly called to the register when the team\'s upselling rate fell.',
      'Reduced stockouts by 25% through handheld inventory scans and ordering based on demand and expiration dates.',
      'Built merchandise displays in high-traffic areas during a year when store revenue grew 10%, and mentored new associates on sales techniques, earning a "Be the Role Model" Kudos award.',
    ],
    tags: ['Upselling', 'Consultative selling', 'Inventory management'],
  },
  {
    company: 'Association for Information Systems',
    role: 'Student Ambassador',
    period: 'Aug 2024 – May 2026',
    location: 'Atlanta, GA',
    points: [
      'Secured faculty permission to speak in CIS classes and promoted panels and workshops as a way to meet mentors and build professional networks.',
      'Recommended more frequent Instagram posts after comparing outreach across campus clubs, and advised the social media team on what each post should feature.',
      'Charted attendance and analyzed post-event feedback, then presented the findings to AIS leadership to guide event timing, topics and promotion.',
    ],
    tags: ['Classroom outreach', 'Event analytics', 'Social media strategy'],
  },
  {
    company: 'eXcelerate Computer Training School',
    role: 'Data Analytics Trainee',
    period: 'Aug 2024 – Nov 2024',
    location: 'Marietta, GA',
    points: [
      'Analyzed date-based trends in Snowflake with DATEDIFF, DATEADD, and calculated fields, and corrected data-type mismatches that had returned silently wrong results.',
      'Built and populated tables with CREATE and INSERT, and passed the qualification assessment at 80% or higher (certificate issued July 12, 2025).',
      'Extended the training through independent study of multi table joins, aggregates and CAST, then applied them to the MaternalGrid PostgreSQL migration and verification queries.',
    ],
    tags: ['SQL', 'Snowflake', 'DDL / DML'],
  },
]

export type Project = {
  title: string
  blurb: string
  tags: string[]
  highlights: { metric: string; label: string }[]
  award?: string
  liveUrl?: string
  /** Replaces the default "Live demo" link text. */
  liveLabel?: string
  repoUrl?: string
  detailHref?: string
  thumbnail?: string
  thumbnailAlt?: string
  /** portrait: true for a tall phone recording (9:16). */
  video?: { mp4: string; poster: string; caption: string; portrait?: boolean }
  youtube?: { id: string; title: string; poster: string }
  /** What I personally did, when a team or tools did part of the work. */
  role?: string
  /** How an outcome will be measured, for work not yet measured. */
  measure?: string
  /** What was built, in one line. */
  architecture?: string
  /** How it was checked, including stated limits. */
  validated?: string
  /** Shown instead of a code link when the repo is private. */
  repoNote?: string
  /** An extra public link that verifies the claim. */
  proofUrl?: { href: string; label: string }
}

export const projects: Project[] = [
  {
    title: 'AI-Powered RFM Customer Segmentation Dashboard',
    blurb:
      'Segmented 5,878 customers from 1,067,371 Online Retail II invoice line items into 10 RFM groups, with a memo to protect the 2,530 Champions and Loyal Customers behind 84.7% of revenue and win back the 683 Can\'t Lose Them and At Risk customers behind £1.66M in past spend. A Streamlit dashboard serves the segment table, and a Claude API summary drafts plain language actions per segment.',
    tags: ['Python', 'pandas', 'Altair', 'Streamlit', 'Claude API'],
    liveUrl: 'https://ore-rfm-dashboard.streamlit.app/',
    repoUrl: 'https://github.com/Danorete/AI-RFM-Dashboard',
    thumbnail: '/projects/rfm-dashboard/card.jpg',
    thumbnailAlt:
      'Customer Segment AI Insights dashboard with an RFM segment table and a bar chart of customers per segment',
    architecture:
      'A pandas pipeline cleans 1,067,371 invoice line items to 779,425 purchase records and 5,878 customers, and a scoring script writes one results file. The Streamlit app only reads that file, so scoring stays independently testable, and the Claude summary sees segment counts only.',
    validated:
      'Segments sum to all 5,878 customers and £17,374,804.27 in revenue. Version 2 moved 3,033 customers (51.6%) into new groups after I found 415 recent buyers labeled At Risk; that is a relabeling, not a measured accuracy gain. The win back offers still need a 60 day holdout test before any lift is claimed.',
    highlights: [
      { metric: '5,878', label: 'Customers Segmented' },
      { metric: '77.2%', label: 'Revenue from Top 20%' },
      { metric: '1.07M', label: 'Invoice Line Items Cleaned' },
    ],
  },
  {
    title: 'What My Short Plays Say About How I Listen',
    blurb:
      'A Tableau Public dashboard built from a year of my own Spotify history (Nov 2025 to Nov 2026), cleaned and validated in Python. 54% of my daytime plays (10 AM to 6 PM) lasted under 30 seconds, compared with 26% overnight (midnight to 5 AM). A play under 30 seconds is my proxy for a skip, not a recorded skip, and sleep listening may explain part of the overnight gap.',
    tags: ['Tableau', 'Python', 'pandas', 'Data Validation', 'Data Storytelling'],
    liveUrl:
      'https://public.tableau.com/views/Book1_17941744917780/Dashboard1?:language=en-US&:display_count=n',
    repoUrl: 'https://github.com/Danorete/spotify-listening-bi',
    architecture:
      'A Python pipeline turns the raw Spotify export into aggregated tables, which feed a two-page Tableau Public dashboard.',
    validated:
      '0 duplicates, 0 nulls, and 9 of 9 export files combined. Play counts matched Spotify Wrapped for nine of the top ten tracks within two plays. The 32-day December gap is flagged, not filled, and UTC is converted to Eastern.',
    highlights: [
      { metric: '87,748', label: 'Plays Analyzed' },
      { metric: '54%', label: 'Daytime Plays Under 30s (Skip Proxy)' },
      { metric: '26%', label: 'Overnight Plays Under 30s (Skip Proxy)' },
    ],
    // FOLLOW-UP (open since Dec 19, 2026): the thumbnail and walkthrough video are hidden because
    // they show the retired 47 percent skip-rate figure. The original files stay in
    // public/projects/spotify-listening-bi/ (overview.png, skips-demo.mp4, skips-demo-poster.jpg).
    // To finish: 1) update the live Tableau Public dashboard (liveUrl above) so it leads with 54%
    // daytime vs 26% overnight plays under 30 seconds, labeled as a skip proxy, with no 47% figure;
    // 2) re-export the overview image and the walkthrough video from it; 3) restore the thumbnail,
    // thumbnailAlt and video fields here, with alt text and caption that call short plays a skip proxy.
  },
  {
    title: 'Link: A Networking Companion for Students',
    blurb:
      'I founded Link to help students follow through after meeting a recruiter, alumnus or mentor. It helps them choose who to contact, suggests what to say, and reminds them of the promises they made after a career fair. Link is a working prototype, not yet a business: a public practice demo with fictional data, a private version testers sign in to by invitation, and a proposed pilot for a university career center. No pilot has been approved and there are no customers yet. Link never sends messages for you and never touches LinkedIn, and the student decides what is saved.',
    tags: [
      'Python',
      'FastAPI',
      'SQLite',
      'JavaScript',
      'Claude API',
      'Google OAuth',
      'Playwright',
      'GitHub Actions',
      'Railway',
    ],
    liveUrl: 'https://link-demo-v2-production.up.railway.app/',
    liveLabel: 'Live demo (fictional data, no sign in)',
    detailHref: '/projects/link',
    repoNote: 'Private repository, available on request',
    role:
      'I set the product direction, made and logged 67 product decisions, and directed AI coding agents (Claude Code and Codex) that wrote the code and tests, then reviewed the results.',
    architecture:
      'A FastAPI and SQLite app with a plain JavaScript front end. Testers sign in with Google by invitation, and each account gets its own database. Calendar access is read only, and the Gmail connection reads only names, addresses and dates, never a subject line or message. AI is optional, stops at a $16 monthly budget, and never sees private notes when drafting a message.',
    validated:
      '816 automated tests pass in GitHub Actions on Linux and macOS, along with a browser sign in check and security audits of dependencies and workflows. Checks on the hosted app with real Google accounts confirmed that uninvited accounts are refused, one account cannot see another\'s data, deleting an account works, and saved data survives a restart.',
    measure:
      'The proposed pilot is one career event. Each student makes one follow up plan, and the outcome is the share who report a follow up within 7 days. Counselors see counts only, never a student\'s notes. Reminders have to work first, or the pilot would measure memory instead of Link. Nothing has been measured yet.',
    highlights: [
      { metric: '816', label: 'Automated Tests' },
      { metric: '64%', label: 'Fewer Onboarding Words' },
      { metric: '7 days', label: 'Proposed Follow Up Window' },
    ],
    video: {
      mp4: '/projects/link/demo.mp4',
      poster: '/projects/link/demo-poster.jpg',
      caption:
        'A 30 second walkthrough of the practice demo with fictional contacts: save who you met, pick a date, see who is due, then copy a draft and send it yourself.',
      portrait: true,
    },
    thumbnail: '/projects/link/home.jpg',
    thumbnailAlt:
      'Link practice demo Home screen with a reminder to thank a fictional contact and a two week follow up calendar',
  },
  {
    title: 'The Piedmont Ledger',
    award: 'Honorable Mention',
    blurb:
      'A team investigation of a simulated ticketing-system breach, with a tested alert and a six-week plan',
    tags: ['Python (log analysis)', 'JavaScript', 'HTML / CSS', 'GSAP', 'Cybersecurity'],
    architecture:
      "Per-client baseline alerts, with a simple night-time rule as the comparison, and a fix that limits each API key to its own client's events.",
    validated:
      '54/54 malicious requests flagged with 0 false alarms, against 106 alerts (52 of them false) from the night-time rule. The key limit would have blocked all 525 fake festival tickets.',
    highlights: [
      { metric: '54/54', label: 'Attacks Caught' },
      { metric: '0', label: 'False Alarms' },
      { metric: '630', label: 'Unsupported Tickets Traced' },
    ],
    detailHref: '/projects/piedmont-ledger',
    thumbnailAlt:
      'Timeline slide with labelled callout boxes marking the three nights of unauthorized visits',
  },
  {
    title: 'Microsoft AI Hackathon Winner (Agent-A-Thon)',
    award: '1st Place',
    blurb:
      'My team won 1st place against collegiate and industry professional teams in a 60-minute live build at the Microsoft x NSBE National Convention in Baltimore (Mar 2026), presenting a working AI convention companion to Microsoft judges. The prize included a Microsoft Surface Pro 12-inch.',
    role:
      'I handled outreach, gathered mentor feedback during the sprint and pitched the prototype, and directed prompt design questions to the teammate who built the agent logic.',
    tags: ['Microsoft Copilot Studio', 'AI Agents', 'Outlook connector', 'NSBE'],
    architecture:
      'A Copilot Studio convention companion built by the team: an ATS resume reviewer that grades resume lines on a 1 to 100 scale, a Career Prep module with field-specific guidance, interview practice, and an Outlook connector that syncs event schedules to attendee calendars.',
    validated:
      'Demoed a working app to Microsoft judges and placed 1st.',
    proofUrl: { href: 'https://www.linkedin.com/posts/ore-ajibade_nsbe-microsoftcopilotstudio-aiagents-activity-7441836903118811136-feb-', label: 'LinkedIn post' },
    highlights: [
      { metric: '1st', label: 'Place Winner' },
      { metric: '60 min', label: 'Live Sprint' },
      { metric: '1–100', label: 'Resume Line Grading' },
    ],
    thumbnail: '/projects/agent-a-thon/winners-group.jpg',
    thumbnailAlt:
      'Group photo from the Microsoft x NSBE Agent-A-Thon, with attendees holding prize tote bags on stage',
  },
  {
    title: 'Money Agent: A Budgeting App with an AI Advisor',
    blurb:
      'A personal budgeting and debt payoff app that runs on my own Mac. It syncs my bank accounts through Plaid, keeps transfers, refunds and retirement accounts out of spending, and plans around fixed paydays plus gig income. A Claude advisor answers from my own numbers, but it only suggests. It never moves money, and nothing saves until I click.',
    tags: ['Python', 'Streamlit', 'SQLite', 'Plaid API', 'Claude API', 'pytest'],
    role:
      'An agent-led learning project: Claude Code wrote most of the code while I set the rules, configured the Plaid connections and reviewed the results.',
    architecture:
      'A local Streamlit and SQLite app where Plaid sync and CSV imports feed one ledger without double counting. Fixed paydays plus a conservative weekly gig floor, after a set aside for tax and gas, drive a 14 day cash forecast, and Claude reaches the data only through 11 read only tools.',
    validated:
      '241 automated tests run on made up bank exports and emails with a fake Plaid and a fake Claude, never my real data. One test checks that no tool sends Claude an account number or a transaction description. The video uses synthetic numbers only.',
    repoNote: 'Private repository',
    highlights: [
      { metric: '241', label: 'Automated Tests' },
      { metric: '11', label: 'Read Only Agent Tools' },
      { metric: '0', label: 'Account Numbers Sent to AI' },
    ],
    thumbnail: '/projects/money-agent/demo-poster.jpg',
    thumbnailAlt:
      'Money Agent advisor screen showing what is sent to Claude, category totals only, and a suggested budget card with a Save to app button',
    video: {
      mp4: '/projects/money-agent/demo.mp4',
      poster: '/projects/money-agent/demo-poster.jpg',
      caption:
        'A 55 second walkthrough with made up numbers: bank sync, a clean ledger, real pay schedules and an advisor that only suggests.',
    },
  },
  {
    title: 'MaternalGrid',
    award: 'Best Use of ElevenLabs',
    blurb:
      'Data and backend lead at HackHers 2026 (HealthHER track), where the team won Best Use of ElevenLabs: a planning tool that shows where Georgia women live too far from labor and delivery care and lets planners simulate closing or opening a delivering hospital. Travel times are modeled, not routed drive times.',
    tags: ['Streamlit', 'Python', 'PostGIS', 'TypeScript', 'Geospatial Analysis'],
    liveUrl: '/projects/maternalgrid/index.html',
    repoUrl: 'https://github.com/Danorete/maternalgrid',
    thumbnail: '/projects/maternalgrid/dashboard.jpg',
    thumbnailAlt:
      'MaternalGrid dashboard showing a map of Georgia counties beyond a 30-minute drive to labor and delivery care, with 74 of 159 counties flagged',
    architecture:
      'A PostGIS travel matrix of 10,812 county-to-facility pairs answers closure simulations in about 48 ms, alongside a Streamlit scenario app, an offline 112 KB dashboard, and a TypeScript API layer.',
    validated:
      'Three supplied datasets were reconciled against GDPH OASIS and March of Dimes files and all three were rejected for mismatches. An 18-check verification suite gates every database load.',
    highlights: [
      { metric: '159', label: 'Georgia Counties' },
      { metric: '74', label: 'Counties Beyond 30 Min' },
      { metric: '70', label: 'Maternity Care Deserts' },
    ],
  },
  {
    title: 'Resume Extraction Field Notes',
    blurb:
      'A reproducible benchmark of four AI models extracting structured data from resumes, scored against a hand-written answer key with blind peer judging. Three of four models passed every resume; speed and output size, not accuracy, separated them.',
    tags: ['Python', 'LLM Evaluation', 'Prompt Engineering', 'Streamlit', 'Benchmarking'],
    architecture:
      'A Python harness runs 6 synthetic resumes through 4 models and 2 prompt versions, scored against a hand-written answer key, with a Streamlit dashboard.',
    validated:
      '192 blind LLM judgments plus a human review that has the final say. One run per condition, so results are observations, not proof.',
    repoNote: 'Private repository',
    highlights: [
      { metric: '48', label: 'Extractions Scored' },
      { metric: '192', label: 'Blind Judgments' },
      { metric: '3 of 4', label: 'Models Passed All' },
    ],
    thumbnail: '/projects/llm-judge-experiment/field-notes-card.jpg',
    thumbnailAlt:
      'Extraction Field Notes dashboard showing a 94% extraction pass rate and a prompt-by-model pass rate chart where one model drops on the revised prompt',
  },
  {
    title: 'PromptPath Onboarding Copilot',
    blurb:
      'I led the HackATL 2026 team through a Saturday pivot from PromptPath, a practice console where a learner directs an AI coding agent and a manager reviews the result (shown in the video), to a privacy-first Onboarding Copilot. The Copilot, built in one day, maps an unfamiliar dataset for a new hire, strips sensitive values from questions before they reach a model, and cites the table and column behind every answer.',
    tags: ['Streamlit', 'Claude API', 'Python', 'Data Privacy', 'Team Leadership'],
    architecture:
      'Rule-based sensitive-field detection and redaction run before any model call. Answers must cite [table.column], and a source view flags citations not in the data.',
    validated:
      '16 automated tests, including that an SSN or email in a question never reaches the model or the log. An accessibility scan found 0 violations across 7 screens.',
    repoNote: 'Private repository',
    highlights: [
      { metric: '1 day', label: 'Build Time' },
      { metric: '16', label: 'Automated Tests' },
      { metric: '0', label: 'Accessibility Violations' },
    ],
    youtube: {
      id: 'd7tiguM-MkM',
      title: 'PromptPath Platform Demo',
      poster: '/projects/onboarding-copilot/demo-poster.jpg',
    },
    thumbnail: '/projects/onboarding-copilot/ask-answer.png',
    thumbnailAlt:
      'Onboarding Copilot answering a question with cited table and column sources open',
  },
  {
    title: 'WNBA: Womansports Negativity Blocking Assistant',
    blurb:
      'Led a team of 4 at the Microsoft Garage "Code for Change" hackathon (Sep 2026, Microsoft Atlanta office) as team lead and AI engineer. We built an advisory moderation agent for harassment of women athletes, with every enforcement decision left to a human moderator.',
    tags: ['Microsoft AI Foundry', 'Agent Framework SDK', 'Azure OpenAI', 'Python'],
    architecture:
      'An advisory agent on Microsoft AI Foundry and the Agent Framework SDK (Python) with zero autonomous account actions, a three-tier strike framework with 30 and 60 day redemption decay, and a JSON-schema audit trail logged through a tool call.',
    validated:
      'A benchmark of 15 banter posts and 10 harassment examples: 0 false positives, 10 of 10 flagged, and about 850 ms average latency confirmed in Azure AI Foundry Traces. It ran on a trial account, so escalation test case counts were not recorded.',
    highlights: [
      { metric: '10/10', label: 'Harassment Examples Flagged' },
      { metric: '0', label: 'False Positives on 15 Banter Posts' },
      { metric: '~850 ms', label: 'Average Latency' },
    ],
  },
  {
    title: 'AI-Powered Python Study Tutor',
    blurb:
      'A study app for practicing Python fundamentals. It serves problems chapter by chapter, uses Claude to coach students with Socratic hints instead of giving answers, and adds spaced repetition, exam simulation, and progress tracking.',
    tags: ['Python', 'JavaScript', 'Claude API', 'Spaced Repetition'],
    role:
      'An agent-led learning project: AI coding agents generated the practice tools, and I used them to build independent code review skills.',
    highlights: [
      { metric: '242', label: 'Practice Problems' },
      { metric: '16', label: 'Textbook Topics' },
      { metric: '3', label: 'Difficulty Levels' },
    ],
  },
]

export type SkillCategory = {
  name: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    name: 'Data & Analytics',
    skills: [
      'Python (Pandas, NumPy)',
      'SQL',
      'PostgreSQL / PostGIS',
      'SQLite',
      'Plaid API (bank transaction sync)',
      'Excel (PivotTables, lookups, SUMIFS, budget variance)',
      'Snowflake',
      'Power BI',
      'DAX & star-schema modeling',
      'Tableau Public',
      'Altair & Matplotlib',
      'Streamlit',
      'RFM Segmentation',
      'Descriptive Statistics',
      'Gap Analysis',
      'Data validation & reconciliation',
      'Financial Analysis (NPV, Payback, Total Cost of Ownership)',
    ],
  },
  {
    name: 'AI & Agent Engineering',
    skills: [
      'Claude Code',
      'Codex',
      'Cursor',
      'Claude API',
      'OpenAI API',
      'Ollama',
      'LM Studio',
      'Prompt engineering & AI agent development',
      'LLM tool use (function calling)',
      'Microsoft Copilot Studio',
      'Azure OpenAI & AI Foundry',
      'Model Context Protocol (MCP)',
    ],
  },
  {
    name: 'Cloud, Tooling & Practice',
    skills: [
      'Microsoft Azure',
      'Git / GitHub (branches & pull requests)',
      'pytest (automated testing)',
      'uv (Python environments)',
      'HTML / CSS / JavaScript',
      'TypeScript',
      'GSAP animation',
      'HyperFrames (HTML to MP4 video)',
      'Playwright for browser testing',
      'Technical Documentation',
      'Project Management',
      'Cybersecurity',
    ],
  },
  {
    name: 'Certifications',
    skills: [
      'Microsoft Certified: Azure Fundamentals (AZ-900), May 2026',
      'SQL Beginner to Intermediate Query Writing Boot Camp, eXcelerate (July 2025)',
    ],
  },
]

export const education = {
  school: 'Georgia State University',
  degree:
    'B.B.A. in Computer Information Systems, Concentration in Digital Innovation and Analytics',
  expected: 'Expected May 2027',
  honors: [
    'Starks Scholarship, full tuition',
    "Dean's List — Summer 2024, Spring 2025",
    'Honorable Mention — Microsoft x AIS GSU Data Dive, Cybersecurity Track (Oct 2026)',
  ],
  coursework: [
    'Principles of Computer Science I & II',
    'Introduction to Information Systems',
    'Business Analysis',
    'Elementary Statistics',
    'Corporation Finance',
    'Micro & Macroeconomics',
    'Marketing Management',
    'Managing with AI',
    'Data Management for AI',
    'Systems Analysis',
  ],
}

export type Hobby = {
  name: string
  icon:
    | 'gaming'
    | 'anime'
    | 'thrifting'
    | 'journaling'
    | 'photography'
    | 'skateboarding'
    | 'gym'
    | 'nature'
  blurb: string
}

export const hobbies: Hobby[] = [
  {
    name: 'Gaming',
    icon: 'gaming',
    blurb: 'Late-night ranked runs and the occasional lore rabbit hole.',
  },
  {
    name: 'Anime',
    icon: 'anime',
    blurb: 'Shonen classics to slow-burn slice-of-life — always a new watchlist.',
  },
  {
    name: 'Thrifting',
    icon: 'thrifting',
    blurb: 'Hunting racks for one-of-one fits and vintage steals.',
  },
  {
    name: 'Journaling',
    icon: 'journaling',
    blurb: 'Pages of ideas, goals, and the occasional messy first draft.',
  },
  {
    name: 'Photography',
    icon: 'photography',
    blurb: 'Chasing golden hour and framing the ordinary in new ways.',
  },
  {
    name: 'Skateboarding',
    icon: 'skateboarding',
    blurb: 'Learning tricks the hard way — bruises are part of the process.',
  },
  {
    name: 'Gym',
    icon: 'gym',
    blurb: 'Progressive overload and the discipline that carries into work.',
  },
  {
    name: 'Nature',
    icon: 'nature',
    blurb: 'Trails, fresh air, and unplugging to reset the brain.',
  },
]
