import { InsightArticle } from "@/types/insight";

export const INSIGHTS_DATA: InsightArticle[] = [
  {
    slug: "architecting-deterministic-ai-agents-langgraph-production",
    title: "Making AI Agents Reliable: Schema Checks, Sandboxes, and Clear Handoffs",
    summary:
      "Notes from building tool-using agents in Python: why plain prompt chains break on edge cases, and how strict Pydantic schemas, AST checks, and human handoffs keep runs predictable.",
    category: "AI Agents",
    readingTime: "7 min read",
    publishDate: "2026-09-12",
    author: {
      name: "Md. Jakariya Sheikh",
      role: "Founder & CEO • AI Systems Architect",
    },
    keyTakeaways: [
      "Prompt wording alone breaks under messy real-world inputs; typed schemas catch bad payloads early.",
      "AST inspection prevents generated Python snippets from calling unsafe system commands.",
      "Explicit state transitions make failed tool calls recoverable instead of silent crashes.",
      "Low-confidence edge cases should route to a human with full conversation context.",
    ],
    content: [
      {
        heading: "Where Prompt-Only Wrappers Break",
        body: "Early AI prototypes often chained raw text prompts together and hoped the model always returned valid JSON. In daily use that falls apart fast: fields go missing, API arguments drift, or the model invents an endpoint name that does not exist. Prompts help interpret messy language, while normal software engineering keeps execution reliable.",
      },
      {
        heading: "Explicit State Graphs",
        body: "We model multi-step agents as small state machines with LangGraph. Each step declares which tools it may call, validates input and output against strict Pydantic models, and defines what happens when a check fails. If a tool returns unexpected data, the flow retries with structured feedback instead of passing corrupt state downstream.",
      },
      {
        heading: "AST Checks & Sandboxed Tools",
        body: "Giving a model unrestricted shell or code execution creates obvious security risks. In our agent workflows, including Jakariya AI Studio's Python tool, code passes through Abstract Syntax Tree (AST) checks before running. Filesystem access, allowed methods, and external endpoints stay tightly scoped.",
      },
      {
        heading: "Confidence & Human Handoff",
        body: "The practical goal is resolved work, not forcing every edge case through automation. Routine lookups and structured updates can run automatically, while ambiguous policies or unusual requests bundle the transcript and suggested next step for a quick human review.",
      },
    ],
  },
  {
    slug: "ai-document-invoice-automation-pydantic-vision-llms",
    title: "Automating Unstructured Supplier Invoices with Vision Models and Schema Checks",
    summary:
      "Why template-based OCR fails when vendor PDF layouts shift, and how multimodal extraction plus programmatic math checks keep accounting records clean.",
    category: "AI Automation",
    readingTime: "6 min read",
    publishDate: "2026-08-28",
    author: {
      name: "Md Rahadul Islam",
      role: "CTO / Head of AI Engineering",
    },
    keyTakeaways: [
      "Coordinate-based templates break whenever a vendor moves a column or scans a page slightly crooked.",
      "Vision-language models read tables and nested line items regardless of fixed margins.",
      "Programmatic arithmetic checks catch tax rounding mismatches before anything hits the ledger.",
      "Flagged exceptions go to an operator queue with the exact line highlighted.",
    ],
    content: [
      {
        heading: "Why Rigid OCR Templates Break",
        body: "Older RPA scripts matched text using fixed x/y bounding boxes. The moment a supplier tweaked their invoice header, wrapped a line item onto page two, or sent a skewed scan, the parser stopped working and finance staff had to retype the whole document manually.",
      },
      {
        heading: "Reading Layout with Vision Models",
        body: "Multimodal vision models inspect the page visually instead of memorizing coordinates. That lets one pipeline handle different vendor formats, multi-column tables, and slightly rotated PDFs without writing a custom regex for every supplier.",
      },
      {
        heading: "Math Verification Before Posting",
        body: "Language models should never be trusted blindly with totals. Every extracted invoice goes through Pydantic validation and simple Python checks: line items must add up to the subtotal, tax rules must match, and purchase order IDs are checked against real database rows. Anything off by even a cent gets flagged for review.",
      },
      {
        heading: "Clean Sync to Accounting Tools",
        body: "Verified entries push straight into QuickBooks, Xero, or internal ERPs through webhook adapters with full audit logs. Staff spend their time reviewing rare exceptions instead of copying routine line items.",
      },
    ],
  },
  {
    slug: "sub-500ms-realtime-voice-ai-telephony-architecture",
    title: "Designing Low-Latency Voice AI Over Telephony and WebSockets",
    summary:
      "How streaming speech recognition, real-time tool calling, and barge-in detection cut awkward pauses on automated phone calls.",
    category: "Engineering",
    readingTime: "7 min read",
    publishDate: "2026-08-10",
    author: {
      name: "Md Sazib Hossain",
      role: "Lead Web Developer & AI Automation Specialist",
    },
    keyTakeaways: [
      "Sequential record-transcribe-reply loops add several seconds of dead air on every turn.",
      "Full-duplex WebSockets keep audio flowing in both directions so replies start much sooner.",
      "Voice activity detection (VAD) lets callers interrupt naturally without audio collisions.",
      "Warm SIP transfer passes the transcript to a human agent when a call needs escalation.",
    ],
    content: [
      {
        heading: "Why Turn-Based Voice Bots Feel Slow",
        body: "Classic phone bots waited for the caller to stop, saved an audio clip, uploaded it for transcription, waited for a full LLM response, generated the full MP3, and only then played it back. Those serial waits stack up to several seconds of silence after every sentence.",
      },
      {
        heading: "Streaming Audio with WebSockets",
        body: "Streaming audio over bidirectional WebSockets connects telephony directly to low-latency speech-to-text, incremental model responses, and streaming text-to-speech. Audio starts playing back as soon as the first phrase is ready instead of waiting for the entire paragraph.",
      },
      {
        heading: "Handling Natural Interruptions",
        body: "Callers frequently pause, correct a phone number, or talk over a prompt. Using voice activity detection lets the server halt outbound playback immediately and cancel stale response chunks whenever the caller starts speaking again.",
      },
      {
        heading: "Live Lookups & Warm Transfers",
        body: "During the call, tool functions check calendar slots or CRM status on the fly. When a caller asks something outside safe bounds, SIP transfer bridges them to a teammate along with the summary transcript so they do not have to repeat themselves.",
      },
    ],
  },
  {
    slug: "the-7-day-pilot-sprint-testing-ai-workflows",
    title: "The 7-Day Pilot Sprint: How Teams Test AI Workflows Before Scaling",
    summary:
      "Why multi-month proofs of concept stall, and how a focused 7-day sprint tests one real workflow with clear pass/fail criteria before a larger build.",
    category: "AI Architecture",
    readingTime: "5 min read",
    publishDate: "2026-07-22",
    author: {
      name: "Md. Jakariya Sheikh",
      role: "Founder & CEO • AI Systems Architect",
    },
    keyTakeaways: [
      "Long discovery projects often lose momentum as requirements and models shift.",
      "Focusing on one narrow workflow keeps scope testable within a single week.",
      "Running beside human reviewers gives honest baseline accuracy numbers.",
      "Clear pass criteria help decide whether to roll out wider or stop early.",
    ],
    content: [
      {
        heading: "The Long Proof-of-Concept Trap",
        body: "Teams are often pitched sprawling multi-quarter automation programs before a single tool runs in production. Scope keeps growing, API permissions stall, and months later there is still only a slide deck and a fragile demo.",
      },
      {
        heading: "Keeping the Pilot Narrow",
        body: "Our 7-Day Pilot Sprint narrows the test to one concrete process, such as ticket tagging, invoice parsing, or inbound lead enrichment. Smaller scope makes it easy to connect real sample records and see whether the approach actually saves time.",
      },
      {
        heading: "Days 1 to 7 Breakdown",
        body: "Days 1-2 (Scope & Data): Agree on inputs, output schemas, permissions, and pass criteria.\nDays 3-4 (Build & Checks): Implement the workflow, validation rules, and target API connector.\nDays 5-6 (Shadow Run): Run against real historical or live test records alongside staff review.\nDay 7 (Review & Handover): Share accuracy logs, edge cases found, and complete code access.",
      },
      {
        heading: "Scaling Based on Evidence",
        body: "At the end of the week, stakeholders look at actual speed and accuracy rather than guesswork. When a workflow hits its targets, expanding to adjacent steps is straightforward; if it does not, very little time or budget was risked.",
      },
    ],
  },
  {
    slug: "enterprise-vector-rag-internal-knowledge-without-data-leaks",
    title: "Permission-Safe Vector RAG for Internal Docs with Qdrant",
    summary:
      "How hybrid keyword + vector search, metadata access filters, and inline citations keep internal Q&A tools accurate and respectful of user permissions.",
    category: "AI Integration",
    readingTime: "6 min read",
    publishDate: "2026-07-05",
    author: {
      name: "Md Rahadul Islam",
      role: "CTO / Head of AI Engineering",
    },
    keyTakeaways: [
      "Basic RAG setups often surface stale docs or ignore department permissions.",
      "Metadata filters restrict vector retrieval to records the current user is allowed to read.",
      "Hybrid BM25 + semantic search handles error codes and part numbers far better than vectors alone.",
      "Source citations let staff verify an answer in one click.",
    ],
    content: [
      {
        heading: "Why Naive RAG Setups Fail",
        body: "Dropping every PDF into a single index works for a toy demo, then breaks inside a real company. Answers pull outdated policy versions, mix restricted HR notes with general guides, or guess when a document does not mention an answer.",
      },
      {
        heading: "Combining Keyword and Vector Search",
        body: "Pure semantic embeddings handle fuzzy questions well, while exact IDs, SKU codes, and error strings need keyword matching. Combining dense vectors with sparse BM25 matching inside Qdrant improves retrieval on technical documentation.",
      },
      {
        heading: "Pre-Filtering by User Permissions",
        body: "Every indexed chunk carries tenant and role metadata. Search queries apply those filters before ranking results, so the model never even sees documents the requesting user is not cleared to access.",
      },
      {
        heading: "Grounding & Source Links",
        body: "When retrieved chunks do not support an answer, the assistant says so clearly instead of guessing. Every factual answer links back to the exact file or section used so readers can verify it quickly.",
      },
    ],
  },
  {
    slug: "modern-web-nextjs16-ai-native-b2b-platforms",
    title: "Building Fast AI-Ready Web Apps with Next.js 16 and React 19",
    summary:
      "Practical patterns for modern web platforms: Server Components, streaming Server-Sent Events (SSE), Redis rate limiting, and clean TypeScript validation.",
    category: "Software Engineering",
    readingTime: "6 min read",
    publishDate: "2026-06-18",
    author: {
      name: "Md Sazib Hossain",
      role: "Lead Web Developer & AI Automation Specialist",
    },
    keyTakeaways: [
      "Streaming SSE shows partial replies immediately instead of blocking on a spinner for seconds.",
      "React Server Components keep browser bundles lean while loading data securely on the server.",
      "Upstash Redis rate limiting protects paid model APIs from abuse and traffic spikes.",
      "Zod schemas validate payloads consistently on both client forms and route handlers.",
    ],
    content: [
      {
        heading: "Putting Useful Features Where Users Work",
        body: "Rather than bolting on a separate pop-up window for every AI feature, modern web apps place summaries, search helpers, and form validation straight inside the dashboards and intake flows people already use.",
      },
      {
        heading: "Streaming Responses with SSE",
        body: "Waiting several seconds for a blank chat bubble feels broken. Streaming Server-Sent Events through Next.js route handlers renders tokens as they arrive, backed by clean abort and timeout handling if an upstream service wakes up slowly.",
      },
      {
        heading: "Next.js 16 & React 19 Basics",
        body: "Keeping heavy data fetching and API keys in Server Components shrinks client JavaScript and keeps credentials off the browser. Turbopack keeps local builds quick while strict TypeScript catches contract mismatches early.",
      },
      {
        heading: "Rate Limiting & Error Guards",
        body: "Public forms and chat endpoints need straightforward protection. Pairing Upstash Redis rate limiting with Zod validation keeps bad payloads and accidental bursts from draining API quotas or breaking user flows.",
      },
    ],
  },
];
