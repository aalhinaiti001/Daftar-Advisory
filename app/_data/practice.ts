/* Content for the Daftar site. Shared by the home page and the scope builder
   so the four service lines stay in step across both. Copy is deliberately
   free of hyphens and dashes, and kept short: this is the marketing surface,
   not the knowledge articles. */

export type ServiceKey = "statements" | "audit" | "review" | "transaction";

export type Service = {
  label: string;
  ref: string;
  blurb: string;
  outcome: string;
  included: string[];
  excluded: string[];
  deliverable: string;
};

/* Ordered by the house catalogue: A/01, A/02, A/03, C/03. */
export const SERVICE_ORDER: ServiceKey[] = ["statements", "review", "audit", "transaction"];

export const SERVICES: Record<ServiceKey, Service> = {
  statements: {
    label: "Financial statements",
    ref: "A/01",
    blurb: "A full IFRS set, tied to the trial balance, ready for the auditor.",
    outcome: "A complete IFRS set your auditor can work from.",
    included: [
      "Mapping the trial balance to the statement lines",
      "Drafting the statements and the notes",
      "Schedules for the balances that carry judgment",
    ],
    excluded: ["Bookkeeping", "The audit opinion"],
    deliverable: "The statement set and the working file",
  },
  audit: {
    label: "Audit readiness",
    ref: "A/03",
    blurb: "Preparation before the auditor arrives, so the audit runs on your calendar.",
    outcome: "A prepared file and a list of open items, so the audit starts on evidence.",
    included: [
      "A walk through what the auditor will test first",
      "The request list answered in advance, with evidence",
      "A memo on the positions likely to be challenged",
    ],
    excluded: ["Acting as your auditor", "Signing an opinion"],
    deliverable: "The audit file and an open item register",
  },
  review: {
    label: "Technical review",
    ref: "A/02",
    blurb: "A second read on a number or a treatment, written to hold up.",
    outcome: "An independent view, with reasoning your auditor or board can follow.",
    included: [
      "Reading the position and the evidence behind it",
      "A written conclusion with the standard references",
      "The alternatives, and why they were set aside",
    ],
    excluded: ["Preparing the underlying records", "Representing you to the regulator"],
    deliverable: "A technical memo with references",
  },
  transaction: {
    label: "Quality of earnings",
    ref: "C/03",
    blurb: "A focused read on earnings quality, working capital, and the adjustments that matter.",
    outcome: "A clear view of maintainable earnings and the risks behind the reported result.",
    included: [
      "Testing reported earnings and normalising adjustments",
      "Reading working capital and cash conversion",
      "Tracing the findings to the records and management explanations",
    ],
    excluded: ["Legal and tax due diligence", "A valuation or assurance opinion"],
    deliverable: "A quality of earnings report and supporting workbook",
  },
};

export const FOCUS = [
  { key: "first", label: "First year under IFRS", adds: "Opening balances and transition disclosures" },
  { key: "group", label: "Group with subsidiaries", adds: "Consolidation, eliminations, group level checks" },
  { key: "open", label: "Auditor questions still open", adds: "A response file for the points raised" },
  { key: "board", label: "Board or investor deadline", adds: "A summary for readers outside finance" },
  { key: "thin", label: "The team is stretched", adds: "We prepare, your team reviews" },
] as const;

export const TIMING = [
  {
    key: "explore",
    code: "T0",
    label: "Still exploring",
    duration: "Two to three weeks once we start",
    next: "We reply in two working days with a read on fit.",
  },
  {
    key: "quarter",
    code: "T1",
    label: "This quarter",
    duration: "Three to four weeks end to end",
    next: "Scope and fee in writing before work starts.",
  },
  {
    key: "urgent",
    code: "T2",
    label: "Urgent",
    duration: "A first pass inside one week",
    next: "Send it today. We take urgent work only when we can give it proper time.",
  },
] as const;

/* Notes (the Knowledge articles) as the home page and the /knowledge index
   list them. Dates mirror each article's own PUBLISHED and MODIFIED constants;
   the list is kept newest first by `updated ?? date`, and the first entry is
   the featured note on the home page. `topic` drives the index filter. */
export type NoteTopic = "ifrs" | "ksa" | "audit";

export type Note = {
  tag: string;
  topic: NoteTopic;
  kind: "Note" | "Checklist";
  title: string;
  summary: string;
  href: string;
  date: string;
  updated?: string;
};

export const NOTE_TOPICS: { key: NoteTopic | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "ifrs", label: "IFRS" },
  { key: "ksa", label: "KSA" },
  { key: "audit", label: "Audit" },
];

export const NOTES: Note[] = [
  {
    tag: "IFRS 18",
    topic: "ifrs",
    kind: "Note",
    title: "IFRS 18 lands in 2027. The comparative year is 2026.",
    summary:
      "What changes, what deliberately does not, the seven workstreams that take the longest, and a transition plan you can run.",
    href: "/knowledge/ifrs-18-transition-2026",
    date: "2026-08-19",
    updated: "2026-09-12",
  },
  {
    tag: "Audit",
    topic: "audit",
    kind: "Checklist",
    title: "The audit readiness checklist",
    summary:
      "Thirty six checks across the close, the schedules, the judgments, the controls evidence and the request list, so fieldwork runs on your calendar.",
    href: "/knowledge/audit-readiness-checklist",
    date: "2026-08-30",
  },
  {
    tag: "KSA",
    topic: "ksa",
    kind: "Checklist",
    title: "Saudi e-invoicing Phase 2: the readiness checklist",
    summary:
      "Which FATOORA wave applies, what each invoice type needs, and the twenty six checks to work through before the integration deadline.",
    href: "/knowledge/saudi-e-invoicing-phase-2-checklist",
    date: "2026-08-30",
  },
  {
    tag: "KSA",
    topic: "ksa",
    kind: "Note",
    title: "Saudi Compliance in 2026",
    summary:
      "E-invoicing and transfer pricing: FATOORA Wave 25, transfer pricing for zakat payers, and the disclosure form with no minimum threshold.",
    href: "/knowledge/saudi-compliance-2026",
    date: "2026-08-11",
  },
];

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/* "2026-08-19" to "19 August 2026". Hand rolled so the static export does not
   depend on the build machine's ICU data. */
export function formatNoteDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

export const FAQ = [
  {
    num: "01",
    q: "What does Daftar do?",
    a: "Statements, audit preparation, technical review, deal numbers. We take the problem, not the function.",
  },
  {
    num: "02",
    q: "When should we reach out?",
    a: "Before the deadline, not during. The earlier the read, the cheaper the fix.",
  },
  {
    /* The non-attest boundary is otherwise only in the footer disclaimer, and
       it is the question a first time client actually asks. The three dropped
       questions each restated a commitment in section 03 word for word. */
    num: "03",
    q: "Do you audit the file?",
    a: "No. Daftar is a non-attest practice. We prepare and review. We do not audit, and we do not sign an opinion.",
  },
];

export const STEPS = [
  {
    num: "01",
    title: "A short call",
    body: "Twenty minutes, and a straight answer on whether to take it.",
  },
  {
    num: "02",
    title: "Scope in writing",
    body: "What we solve, what we exclude, what you get, the fee. Nothing starts before that.",
  },
  {
    num: "03",
    title: "The work, in the open",
    body: "One senior contact, and a file you watch as it develops.",
  },
  {
    num: "04",
    title: "Handover",
    body: "The deliverable, the workings, and how to run it again.",
  },
];

/* The technical memo shown in the home hero (DECISIONS.md row 3). A specimen:
   the shape of what a client receives, with the details changed. The standard
   references are the founder's to verify before any content change ships;
   nothing here is a client's actual position. */
export const MEMO = {
  head: "Daftar Advisory · Technical memo",
  ref: "A/02 · p. 1 of 4",
  to: "Group Finance Director",
  re: "Discount rate applied to the lease portfolio",
  date: "14 September 2026",
  question:
    "Whether one incremental borrowing rate can be applied across 38 property leases with terms from three to twenty years.",
  conclusion:
    "It cannot. The single rate understates the liability on the longer leases. We recommend a rate built by term band, recomputed in Schedule 3.",
  refs: "IFRS 16.26 · 16.BC160 · 16.C8",
  signed: "A. Al Hinaiti",
  caption: "Fig. 1 · What you receive: a one page answer, signed. Specimen, details changed.",
} as const;

/* Sectors with delivered work (DECISIONS.md row 14). The About facts and the
   record read from here; add a sector only once an engagement in it is done. */
export const SECTORS = ["Construction", "Services", "Investment"] as const;

/* The case register (DECISIONS.md row 13). It ships only when at least
   RECORD_MIN delivered, anonymised engagements are on file with the client's
   written clearance. Until then CASES stays empty and the "On the record"
   section renders nothing. Results are stated as facts: no client names, no
   superlatives, details changed where the client asks. */
export type Case = {
  sector: string;
  market: string;
  ref: string;
  result: string;
  context: string;
};

export const RECORD_MIN = 3;

export const CASES: Case[] = [];

export const recordReady = (): boolean => CASES.length >= RECORD_MIN;

export const EMAIL = "ahmad@daftaradvisory.com";
