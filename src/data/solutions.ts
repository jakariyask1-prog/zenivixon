import { SolutionPillar } from "@/types/solution";

export const SOLUTIONS_DATA: SolutionPillar[] = [
  {
    slug: "ai-agents",
    title: "AI Agents & 24/7 Customer Support",
    shortTitle: "AI Agents & Support",
    tagline: "Tool-using AI assistants handling support, knowledge lookups, and lead triage",
    positioning:
      "24/7 customer support and task assistants connected to your tools.",
    description:
      "We build customer support and internal assistants that check live records, answer routine questions, and hand complex cases to your staff with full context.",
    problemStatement:
      "Support and ops teams spend hours on repetitive ticket triage, status lookups, and follow-ups that rigid FAQ chatbots fail to answer.",
    solutionApproach:
      "We pair language models with strict input/output schemas, restricted API permissions, and clear handoff rules so assistants stay accurate and safe to run.",
    features: [
      {
        title: "24/7 Customer Support & Triage",
        description:
          "Assistants that answer common inquiries, verify account status in your CRM, and route edge cases with a neat summary.",
        outcome: "Faster first replies around the clock with consistent tone.",
      },
      {
        title: "Internal Knowledge & Ops Assistants",
        description:
          "Private search and Q&A over internal docs, SOPs, and wikis so staff find answers without digging through folders.",
        outcome: "Quicker access to verified company documentation.",
      },
      {
        title: "Lead Qualification & Intake",
        description:
          "Conversational web intake that asks follow-up questions, scores fit against your criteria, and books calls on your calendar.",
        outcome: "Fewer missed inbound inquiries outside office hours.",
      },
      {
        title: "Document & Research Assistants",
        description:
          "Tools that read incoming PDFs, invoices, and reports, pull structured fields, and draft short summaries for review.",
        outcome: "Less time spent skimming repetitive paperwork.",
      },
    ],
    useCases: [
      {
        title: "Multi-Channel Customer Support",
        description: "Handle common questions across email, webchat, WhatsApp, and helpdesks.",
        targetRole: "Customer Operations & Support Leaders",
      },
      {
        title: "Internal Knowledge Discovery",
        description: "Let remote teams search SOPs, policy libraries, and technical notes naturally.",
        targetRole: "CTOs & Engineering Managers",
      },
      {
        title: "Inbound Lead Triage",
        description: "Qualify, tag, and enrich new sales inquiries as soon as they arrive.",
        targetRole: "Sales & Marketing Directors",
      },
    ],
    process: [
      {
        step: "01",
        title: "Task & Decision Mapping",
        description: "List the exact steps, API permissions, and edge cases the assistant should handle.",
      },
      {
        step: "02",
        title: "Schema & Safety Rules",
        description: "Define validation checks, allowed actions, and human escalation triggers.",
      },
      {
        step: "03",
        title: "Tool & API Integration",
        description: "Connect directly to your CRM, database, helpdesk, or messaging channels.",
      },
      {
        step: "04",
        title: "Pilot & Rollout",
        description: "Run side by side with your team on real tickets before opening full traffic.",
      },
    ],
  },
  {
    slug: "ai-automation",
    title: "AI Workflow & Business Automation",
    shortTitle: "AI Automation",
    tagline: "Turn repetitive manual tasks into reliable background workflows",
    positioning:
      "Manual steps -> Structured pipeline -> Automated sync -> Fewer mistakes.",
    description:
      "We replace copy-paste work and brittle scripts with background pipelines that read messy inputs, validate fields, and update your business apps automatically.",
    problemStatement:
      "Staff ends up acting as glue between disconnected apps: retyping data, checking PDFs, fixing spreadsheet rows, and writing weekly status emails.",
    solutionApproach:
      "We connect your existing tools with webhook pipelines and structured validation so unstructured emails, scans, and sheets turn into clean records.",
    features: [
      {
        title: "Document & Invoice Pipelines",
        description:
          "Extract line items from receipts, invoices, and forms, verify totals, and post validated records into accounting software.",
        outcome: "Less manual rekeying and faster reconciliation.",
      },
      {
        title: "CRM & Lead Sync Workflows",
        description:
          "Enrich incoming form submissions, tag buyer fit, draft quick summaries, and notify the right owner in Slack or email.",
        outcome: "Faster follow-up with better context before calls.",
      },
      {
        title: "Automated Reporting",
        description:
          "Pull numbers from several tools on a schedule and send readable daily or weekly summaries to your team.",
        outcome: "Clear visibility without manual spreadsheet prep.",
      },
      {
        title: "Cross-App Webhook Pipelines",
        description:
          "Link older systems and SaaS tools using custom webhooks, retries, and structured error logging.",
        outcome: "Consistent records across tools your team already uses.",
      },
    ],
    useCases: [
      {
        title: "Accounts Payable & Invoice Checks",
        description: "Read vendor invoices, match purchase orders, and flag mismatches for review.",
        targetRole: "Finance & Operations Executives",
      },
      {
        title: "E-commerce & Catalog Sync",
        description: "Clean up supplier CSV sheets, map categories, and sync stock across storefronts.",
        targetRole: "E-Commerce Operations Managers",
      },
      {
        title: "Contract & Compliance Intake",
        description: "Pull key dates and clauses from signed agreements into tracking calendars.",
        targetRole: "Legal & Administrative Teams",
      },
    ],
    process: [
      {
        step: "01",
        title: "Workflow Audit",
        description: "Find the repetitive steps consuming the most team hours and define success targets.",
      },
      {
        step: "02",
        title: "Pipeline & Schema Design",
        description: "Write parsing logic and sanity checks for messy PDFs, emails, or CSV feeds.",
      },
      {
        step: "03",
        title: "System Sync",
        description: "Wire into CRMs, ERPs, and databases with retries and alert notifications.",
      },
      {
        step: "04",
        title: "Monitoring & Tuning",
        description: "Track run logs, edge-case exceptions, and accuracy as document layouts change.",
      },
    ],
  },
  {
    slug: "software-web-development",
    title: "Custom Software & Modern Web Development",
    shortTitle: "Software & Web Dev",
    tagline: "Fast web platforms, client portals, SaaS apps, and desktop tools",
    positioning:
      "Modern web engineering and practical AI features built together.",
    description:
      "We build custom web applications, responsive Next.js/React portals, internal dashboards, and desktop tools designed for speed, security, and maintainability.",
    problemStatement:
      "Older portals feel sluggish and hard to update, and adding AI features on top often results in clunky bolt-on widgets.",
    solutionApproach:
      "We ship clean TypeScript and Python codebases with straightforward layouts, solid backend APIs, and AI features built directly into the user flow.",
    features: [
      {
        title: "Next.js & React Web Platforms",
        description:
          "Fast, mobile-friendly websites and apps with accessible markup, SEO structure, and clean component architecture.",
        outcome: "Quick loads and a maintainable frontend codebase.",
      },
      {
        title: "Custom SaaS & Client Portals",
        description:
          "Role-based workspaces, billing setup, project dashboards, and PDF/CSV exports built for everyday customer use.",
        outcome: "One organized place for tracking work and sharing files.",
      },
      {
        title: "Embedded AI Features",
        description:
          "Inline search, record summaries, draft replies, and natural-language filters built straight inside your existing interface.",
        outcome: "Useful AI help right where users already work.",
      },
      {
        title: "Backend APIs & Cloud Setup",
        description:
          "FastAPI or Node.js services backed by PostgreSQL/Redis, Docker deployment, and sensible rate limiting.",
        outcome: "Predictable performance and straightforward operations.",
      },
    ],
    useCases: [
      {
        title: "SaaS Product Launches",
        description: "Take a product idea from prototype to a working multi-user web app.",
        targetRole: "Founders & Product Leaders",
      },
      {
        title: "Internal Admin Dashboards",
        description: "Replace scattered spreadsheets with one clean internal tool.",
        targetRole: "Operations Directors & COOs",
      },
      {
        title: "Client Collaboration Portals",
        description: "Give clients live status updates, reports, and support in one place.",
        targetRole: "Client Services & CTOs",
      },
    ],
    process: [
      {
        step: "01",
        title: "Scope & Wireframes",
        description: "Lock down core screens, database tables, roles, and API boundaries.",
      },
      {
        step: "02",
        title: "Iterative Development",
        description: "Build frontend and backend features in weekly milestones you can click through.",
      },
      {
        step: "03",
        title: "Testing & Security Checks",
        description: "Verify mobile layouts, auth rules, form validation, and speed before launch.",
      },
      {
        step: "04",
        title: "Deployment & Handover",
        description: "Deploy with CI/CD, clear docs, and full source code ownership.",
      },
    ],
  },
  {
    slug: "ai-integration",
    title: "AI System Integration & Vector RAG",
    shortTitle: "AI Integration & RAG",
    tagline: "Add search, summaries, and automation inside the software you already run",
    positioning:
      "Connect AI to your current databases and tools without rebuilding from scratch.",
    description:
      "You rarely need to replace working software to gain value from AI. We add semantic search, vector indexing, and API connectors alongside your existing apps.",
    problemStatement:
      "Teams put off automation because vendors pitch expensive migrations instead of integrating with the systems already in place.",
    solutionApproach:
      "We build lightweight API adapters and private search indexes that respect existing user permissions and leave core databases intact.",
    features: [
      {
        title: "Vector Search & RAG",
        description:
          "Index manuals, product catalogs, and historical tickets so staff can search by meaning and get cited answers.",
        outcome: "Replies grounded in your actual approved documents.",
      },
      {
        title: "Database Q&A & Summaries",
        description:
          "Let managers ask plain-English questions over approved read-only views and get structured summaries.",
        outcome: "Faster answers without waiting on ad-hoc SQL exports.",
      },
      {
        title: "API Middleware & Guards",
        description:
          "Dedicated backend layer handling rate limits, PII filtering, retries, and provider fallbacks.",
        outcome: "Tighter control over data privacy and API spend.",
      },
      {
        title: "Focused Microservices",
        description:
          "Small Python or TypeScript workers for classification, tagging, translation, or extraction tasks.",
        outcome: "Easy to maintain and swap models later.",
      },
    ],
    useCases: [
      {
        title: "Internal Document Search",
        description: "Upgrade basic keyword search across SOPs, PDFs, and company wikis.",
        targetRole: "Product & Engineering Leads",
      },
      {
        title: "Adding AI to Existing Apps",
        description: "Drop draft helpers and summary cards into an established SaaS product.",
        targetRole: "Founders & Engineering Teams",
      },
      {
        title: "Bridging Legacy Systems",
        description: "Connect older ERP or CRM records with modern APIs and workflows.",
        targetRole: "CIOs & Operations Leads",
      },
    ],
    process: [
      {
        step: "01",
        title: "System & Privacy Review",
        description: "Check existing APIs, access permissions, and data-handling limits.",
      },
      {
        step: "02",
        title: "Adapter & Index Build",
        description: "Set up chunking, hybrid keyword/vector indexing, and API connectors.",
      },
      {
        step: "03",
        title: "Regression Testing",
        description: "Test retrieval quality, permission filters, and fallback handling.",
      },
      {
        step: "04",
        title: "Launch & Tuning",
        description: "Monitor logs, cost per request, and user feedback to keep quality steady.",
      },
    ],
  },
];
