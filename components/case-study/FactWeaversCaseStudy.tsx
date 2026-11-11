"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowDown,
  Sparkles,
  Users,
  Layers,
  Boxes,
  SlidersHorizontal,
  UserCog,
  ShieldCheck,
  Clock,
  TrendingDown,
  TrendingUp,
  Quote,
  Target,
  Compass,
  Network,
  BarChart3,
  Handshake,
  GitBranch,
  LucideIcon,
} from "lucide-react";
import { COLORS, fontDisplay, fontBody, fontMono } from "@/lib/tokens";
import { Container } from "@/components/ui/Container";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";
import { Pill } from "@/components/ui/Pill";
import { Reveal } from "@/components/ui/Reveal";
import { StatPop, BackToTop } from "@/components/ui/CaseStudyPrimitives";
import { ReadingProgress, CaseUtilityBar, ScrollSpyTOC, NextProjectCard } from "@/components/case-study/shared/CaseStudyChrome";
import { NEXT_PROJECT } from "@/lib/data/work/case-studies";

/* ------------------------------------------------------------------ */
/* Content - sourced only from the approved case study                 */
/* ------------------------------------------------------------------ */

// Universal AI already appears inside Workflow 02; keep teaser hidden so the page doesn't end on an unfinished card
const SHOW_NEXT_PROJECT_TEASER = false;

const META = {
  name: "FactWeavers",
  tagline: "Data-to-Metrics Transformation & Intelligent Analytics Platform",
  sub: "Turning unstructured and operational data into measurable metrics and actionable insights",
  role: "Product Designer",
  roleNote: "Data Systems & Analytics",
  duration: "6 months",
  team: "4 designers", // [NEEDS SOURCE: confirm team composition — 4 designers vs 3 listed roles in TEAM]
  org: "Dbiz AI",
};

const KEY_RESULTS = [
  // [NEEDS SOURCE: baseline time & measurement method for 3–4× claim]
  { value: "3–4×", label: "Faster dashboard creation", note: "vs traditional workflows" },
  // [NEEDS SOURCE: sample size, participant profile, & timing method for 20–30 min claim]
  { value: "20–30 min", label: "Avg. dashboard build time", note: "using guided flow" },
  // [NEEDS SOURCE: replace qualitative label if trust survey/usability data is available; originally "↑ Trust"]
  { value: "Qualitative", label: "Explainable AI outputs", note: "Reasoning & sources inline" },
];

const TLDR_ITEMS = [
  { label: "Context", text: "FactWeavers (Dbiz AI) turns raw data into metrics, dashboards, and conversational insights." },
  { label: "Problem", text: "Disconnected steps, manual stitching, opaque AI, and complex setup kept teams dependent on analysts." },
  { label: "Approach", text: "Led UX strategy, AI metric creation, and filtering across a four-stage IA and design system." },
  { label: "Outcome", text: "Shipped guided flows targeting 3–4× faster dashboards (20–30 min avg) [NEEDS SOURCE: baseline & telemetry]." },
];

const TEAM = ["Junior Product Designer", "Product Designer (me)", "Principal Product Designer"];
const TOOLS = ["Figma", "FigJam", "shadcn/ui", "React"];
const ARCHETYPES = [
  { name: "Business users", detail: "Executives needing answers, not setup" },
  { name: "Data analysts / scientists", detail: "Deep exploration of underlying data" },
  { name: "Admin / super admin", detail: "System setup, access, and permissions" },
];

const OVERVIEW_PARAGRAPH =
  "FactWeavers turns raw enterprise data into metrics, goal targets, and dynamic dashboards (yearly, monthly, weekly, real-time) shared across internal teams and clients, with an embedded conversational AI layer. Legacy workflows were capable but fragmented; this 6-month effort unified them into one AI-native system.";

const CAPTIONS = {
  hero: "Discover workspace: AI container utilisation insight, chart, and top-clients breakdown.",
  preview: "Onboarding sequence: org hub, Redshift/warehouse connectors, and teammate invite prompt.",
  overview: "Discover: entry catalog of metrics and dashboards.",
  system: "Exported component library: metric cards, collection cards, and interactive states.",
};

interface ProblemItem {
  n: string;
  icon: LucideIcon;
  title: string;
  problem: string;
  opportunity: string;
}

interface ProblemTheme {
  n: string;
  theme: string;
  items: ProblemItem[];
}

/*
 * Archived impact/why lines from the original 6-card list (kept in comments so nothing is discarded):
 * 01 Impact: "Insight generation slowed down across every team waiting on a metric."
 *    Why: "Every hour spent stitching metrics manually was an hour not spent on analysis, the platform's core value."
 * 02 Impact: "Users lost context moving between steps, producing a broken end-to-end experience."
 *    Why: "A platform that can't carry context across its own workflow can't be trusted with a business's decisions."
 * 03 Impact: "Delays and reduced agility in decision-making for the people actually making decisions."
 *    Why: "The platform's promise was self-serve insight; this dependency broke that promise at the last mile."
 * 04 Impact: "AI functioned as an add-on rather than a core part of the experience."
 *    Why: "Bolted-on AI rarely gets used; it needed to live inside the workflows people already had."
 * 05 Impact: "Reduced confidence in AI outputs limited adoption of the platform's core differentiator."
 *    Why: "Trust is the gate to adoption; an unexplainable AI is an unused AI in enterprise settings."
 * 06 Impact: "Difficult to build or customize dashboards without technical knowledge or prior experience."
 *    Why: "Complexity shown too early reads as difficulty, even when the underlying task is simple."
 */
const PROBLEM_THEMES: ProblemTheme[] = [
  {
    n: "01",
    theme: "Speed",
    items: [
      {
        n: "01",
        icon: Clock,
        title: "Manual & inefficient metric creation",
        problem: "Data teams spent significant time manually defining and stitching metrics instead of focusing on deeper analysis.",
        opportunity: "AI-assisted metric creation (pillar 01)",
      },
      {
        n: "02",
        icon: Network,
        title: "Fragmented data-to-decision workflow",
        problem: "The journey from data onboarding to metric creation to dashboard building was disconnected across multiple steps.",
        opportunity: "Connected IA flow",
      },
    ],
  },
  {
    n: "02",
    theme: "Trust",
    items: [
      {
        n: "04",
        icon: Sparkles,
        title: "Limited AI integration in core workflows",
        problem: "AI capabilities existed but weren't embedded into metric creation or dashboard generation.",
        opportunity: "Embedded AI creation & exploration (pillars 01–02)",
      },
      {
        n: "05",
        icon: ShieldCheck,
        title: "Low trust in AI-generated insights",
        problem: "Users lacked visibility into how metrics and insights were generated such as sources, logic, transformations.",
        opportunity: "Explainable AI reasoning (principle 01)",
      },
    ],
  },
  {
    n: "03",
    theme: "Access / Self-serve",
    items: [
      {
        n: "03",
        icon: UserCog,
        title: "High dependency on technical teams",
        problem: "Business stakeholders and executives relied heavily on data teams to generate reports and dashboards.",
        opportunity: "Role-based onboarding & access (pillar 04)",
      },
      {
        n: "06",
        icon: Layers,
        title: "Cognitive overload in dashboard creation",
        problem: "Dashboard creation exposed too much complexity upfront, before users had context to use it.",
        opportunity: "Progressive disclosure & filtering (principle 04, pillar 03)",
      },
    ],
  },
];

const OWNERSHIP = { owned: "Owned", led: "Led", contributed: "Contributed", shared: "Shared with team" } as const;

interface Contribution {
  category: string;
  icon: LucideIcon;
  level: string;
  detail: string;
  outcome: string;
}

/*
 * Merged unique facts from the removed RoleSection (ROLE_ITEMS) so no context is lost:
 * - Metric creation experience: enhanced basic and composite metric configuration (merged into AI & metric creation).
 * - User onboarding & role-based setup: differentiated BI users and admin users for structured org setup (merged into Information architecture).
 * - Visual design & theming: dashboard themes for visual consistency across data-heavy interfaces (merged into Design systems & theming).
 * Unsourced claims logged in SOURCES_NEEDED.md:
 * - "3–4× speed improvement", "reused across three major platform surfaces", "reduced back-and-forth".
 */
const MY_CONTRIBUTION: Contribution[] = [
  { category: "Product discovery", icon: Compass, level: OWNERSHIP.contributed, detail: "Aligned founder, PMs, and principal designer on constraints.", outcome: "Scoped feasibility pre-UI." },
  { category: "UX strategy", icon: Target, level: OWNERSHIP.led, detail: "Defined five principles guiding metrics, AI, and dashboards.", outcome: "Shared decision framework." },
  { category: "Information architecture", icon: Network, level: OWNERSHIP.contributed, detail: "Structured the four-stage flow and BI vs. admin onboarding.", outcome: "Unified setup paths." },
  { category: "AI & metric creation", icon: Sparkles, level: OWNERSHIP.led, detail: "Owned conversational AI creation and basic/composite setup.", outcome: "Guided metric setup." },
  { category: "Dashboard experience", icon: BarChart3, level: OWNERSHIP.owned, detail: "Owned customization and dropdown, text, number, and date filters.", outcome: "Self-serve views." },
  { category: "Design systems & theming", icon: Boxes, level: OWNERSHIP.contributed, detail: "Designed dashboard themes, card shells, charts, and role states.", outcome: "Shared system patterns." },
  { category: "Cross-functional collaboration", icon: Handshake, level: OWNERSHIP.shared, detail: "Partnered with product, engineering, and data on AI feasibility.", outcome: "Shipped within 6 months." },
  { category: "Developer handoff", icon: GitBranch, level: OWNERSHIP.contributed, detail: "Documented interaction states, permissions, and component specs.", outcome: "Aligned engineering build." },
];

const LEVEL_STYLE: Record<string, { color: string; bg: string }> = {
  [OWNERSHIP.owned]: { color: COLORS.accent, bg: COLORS.accentSoft },
  [OWNERSHIP.led]: { color: COLORS.accent, bg: COLORS.accentSoft },
  [OWNERSHIP.contributed]: { color: COLORS.inkSoft, bg: COLORS.surface },
  [OWNERSHIP.shared]: { color: COLORS.muted, bg: COLORS.surface },
};

/*
 * Archived original business outcome lines (all tracked in SOURCES_NEEDED.md):
 * - P01: "Higher enterprise adoption of AI features — the top blocker was trust, not capability."
 * - P02: "Fewer drop-offs between steps that used to be handed off between teams."
 * - P03: "Widened the addressable user base beyond data teams without losing power users."
 * - P04: "Reduced onboarding drop-off caused by upfront complexity."
 * - P05: "Reduced one-off dashboard requests routed through data teams."
 */
const PRINCIPLES = [
  { n: "01", icon: ShieldCheck, title: "AI must be explainable and actionable", detail: "Surface reasoning, sources, and assumptions inline.", business: "Targets AI adoption [NEEDS SOURCE: adoption]." },
  { n: "02", icon: Layers, title: "Metric creation to insight in one flow", detail: "Keep creation, exploration, and charts in one IA.", business: "Connects steps once split across teams." },
  { n: "03", icon: Users, title: "Enable business users without limiting power", detail: "Simplify defaults while keeping advanced escape hatches.", business: "Serves business users and analysts alike." },
  { n: "04", icon: Boxes, title: "Progressive disclosure of complexity", detail: "Keep defaults minimal; expand config on demand.", business: "Targets onboarding drop-off [NEEDS SOURCE: funnel]." },
  { n: "05", icon: SlidersHorizontal, title: "Flexible & customizable exploration", detail: "Make filtering a first-class dashboard system.", business: "Enables self-serve filtering." },
];

const PILLARS = [
  { n: "01", title: "AI-assisted metrics", detail: "Natural-language and structured setup." },
  { n: "02", title: "Conversational exploration", detail: "Query, refine, and compare via AI." },
  { n: "03", title: "Flexible dashboards", detail: "Real-time filtering for decisions." },
  { n: "04", title: "Role-based onboarding", detail: "Role-aware setup and permissions." },
];

interface Shot {
  src: string;
  alt: string;
  aspect?: string;
}

interface Workflow {
  tag: string;
  title: string;
  intro: string;
  decision: string;
  caption?: string;
  showPermissions?: boolean;
  shots?: Shot[];
}

/*
 * Archived workflow `steps`, `aiSteps`, `insight`, and repetitive `impact` lines (preserved in comments):
 * - Workflow 01 steps: ["Select data entity", "Define logic", "Set dimensions", "Preview", "Publish"]
 *   aiSteps: ["Enter prompt", "Generate metric", "Review", "Configure", "Publish"]
 *   insight: "Supports time-based, categorical, and non-dimensional metrics without manual stitching."
 *   impact: "Reduced time and effort required to define metrics, enabling faster, self-serve analytics."
 * - Workflow 02 steps: ["Ask query", "AI generates explainable insight", "Explore", "Refine", "Compare", "Apply to dashboard / decision"]
 *   insight: "Surfacing reasoning, sources, and assumptions inline bridges data complexity and user understanding."
 *   impact: "Improved accessibility of insights and increased confidence in AI-driven outputs."
 * - Workflow 03 steps: ["Select dimension", "Choose condition (equals / contains / range)", "Define value or range", "Apply filter", "Dashboard updates in real time"]
 *   insight: "Treating filtering as an interactive system turns static views into live exploration tools."
 *   impact: "Reduced dependency on data teams, enabling faster, self-serve decision-making."
 * - Workflow 04 steps: ["User entry", "Identify role", "Business / analyst / admin path", "Setup & configure", "Validate & publish"]
 *   insight: "Role-aware onboarding mirrors team structure and sets clear access boundaries from entry."
 *   impact: "Reduced onboarding friction, enabling faster adoption across business and technical teams."
 */
const WORKFLOWS: Workflow[] = [
  {
    tag: "Workflow 01",
    title: "Defining metrics & generating insights",
    intro: "Redesigned basic and composite metric setup around a structured wizard and conversational AI, supporting time-based, categorical, and non-dimensional metrics.",
    decision: "I considered replacing structured configuration with AI entirely, but kept both paths. Business users default to the conversational flow; analysts who need precise control fall back to the structured one. Neither path was allowed to feel like a fallback.",
    caption: "Entity/attribute selection, manual metric wizard with data preview, and prompt-to-table AI metric creation.",
    shots: [
      { src: "/projects/factweavers/factweavers-schema-management.png", alt: "FactWeavers entity selection screen for choosing the dataset structure and attributes a metric will be built on." },
      { src: "/projects/factweavers/factweavers-create-metrics.png", alt: "FactWeavers manual metric creation wizard on the Choose Entity step, with a data preview table and step indicator." },
      { src: "/projects/factweavers/factweavers-create-metric-ai.png", alt: "FactWeavers conversational metric creation showing a natural-language request and a generated tabular result with a save-as-metric prompt." },
    ],
  },
  {
    tag: "Workflow 02",
    title: "Exploring data with AI",
    intro: "Users query metrics in natural language, inspect inline reasoning, sources, and assumptions, and save outputs as governed metrics.",
    decision: "The alternative was a black-box answer with a confidence score. I chose to always show reasoning and sources instead: slower to read, but it's what made enterprise users willing to act on an AI-generated number.",
    caption: "Universal AI top-clients chart from a natural-language question, plus the save-as-metric modal.",
    shots: [
      { src: "/projects/factweavers/factweavers-universal-ai.png", alt: "FactWeavers Universal AI conversational analytics view generating a top-clients chart from a natural-language question." },
      { src: "/projects/factweavers/factweavers-save-as-metric.png", alt: "FactWeavers save-as-metric modal showing calculation logic, unit, default dimension, time context, and time comparison settings." },
    ],
  },
  {
    tag: "Workflow 03",
    title: "Building & customizing dashboards",
    intro: "Users build dashboards from reusable widgets and treat filtering (dropdowns, text, numbers, dates) as an interactive exploration system.",
    decision: "Real-time updates on every filter change felt magical in demos but strained performance at scale. I prioritized perceived performance, optimistic UI and progressive updates over guaranteeing instant recalculation on every dataset size.",
    caption: "Dataset panel in the builder, department filter mapping, and completed multi-chart dashboard.",
    shots: [
      { src: "/projects/factweavers/factweavers-dashboard-builder.png", alt: "FactWeavers dashboard builder with the dataset panel open, showing a selected dataset and its attributes ready to add to the canvas." },
      { src: "/projects/factweavers/factweavers-filter-controls.png", alt: "FactWeavers filter control configuration panel, mapping a department dropdown filter to multiple dashboard widgets." },
      { src: "/projects/factweavers/factweavers-dashboard.png", alt: "FactWeavers completed dashboard with bar, donut, and area charts summarizing packaging and supply data." },
    ],
  },
  {
    tag: "Workflow 04",
    title: "User onboarding & role-based setup",
    intro: "Split legacy setup by role so BI users and admins follow tailored onboarding paths that mirror real team boundaries.",
    decision: "A single onboarding path was simpler to build, but it forced business users through steps meant for admins. I split entry points by role instead, accepting more upfront design and engineering work for a much shorter path to first value.",
    caption: "Role-scoped user invite (BI user to Data Admin), pending roles table, and Amazon Redshift setup.",
    showPermissions: true,
    shots: [
      { src: "/projects/factweavers/facweavers-onboarding-team.png", alt: "FactWeavers add-new-user dialog with a role dropdown listing BI user, Data Steward, Data Scientist, Data Engineer, Data Analyst, and Data Admin." },
      { src: "/projects/factweavers/factweavers-roles-permissions.png", alt: "FactWeavers user management table showing an invited teammate with their assigned role and pending status." },
      { src: "/projects/factweavers/factweavers-onboarding-data.png", alt: "FactWeavers Amazon Redshift connection dialog requesting host, port, database name, username, and password." },
    ],
  },
];

/*
 * Archived system impact claims moved here and tracked in SOURCES_NEEDED.md:
 * - Layer 1: "One shell resolved once, cutting repeated design effort across three major surfaces" [NEEDS SOURCE]
 * - Layer 1: "Reduced new metric type implementation from multi-week design cycles to configuration decisions" [NEEDS SOURCE]
 * - Layer 2: "Surfacing the access model in the UI (not just backend logic) reduced onboarding confusion and support escalation" [NEEDS SOURCE]
 * - Layer 3: "Constraining chart types to analytical intent prevented visualization sprawl and reduced misinterpretation" [NEEDS SOURCE]
 */
const SYSTEM_LAYERS = [
  {
    n: "1",
    title: "Composable component library",
    keyDecision: "Unified metrics, AI summaries, and states inside one card shell with a composable AI slot.",
    tags: ["Composable", "State-driven", "AI-aware"],
    bullets: [
      "Shared default, hover, active, and focused interaction states across cards and controls.",
      "AI variants ship inside the shared shell via configuration rather than bespoke layouts.",
    ],
  },
  {
    n: "2",
    title: "Role-aware, permission-driven UI",
    keyDecision: "Reflected the access model directly in the UI rather than hiding rules solely in backend logic.",
    tags: ["Role-aware", "Permission-driven"],
    bullets: [
      "One adaptive system serves Viewer, BI user, and Admin roles (see Workflow 04).",
      "Role-conditional rendering lets new features inherit access boundaries automatically.",
    ],
  },
  {
    n: "3",
    title: "Intent-mapped visualization system",
    keyDecision: "Constrained charts to four types mapped to analytical intent, scaling from cards to full screen.",
    tags: ["Intent-mapped", "Scale-adaptive", "Anomaly-aware"],
    bullets: [
      "Anomaly states are modeled as a first-class data state.",
      "A single chart implementation covers card scanning and deep exploration.",
    ],
  },
];

const PERMISSION_MATRIX = {
  roles: ["Viewer", "BI user", "Admin"],
  rows: [
    { capability: "View dashboards", access: [true, true, true] },
    { capability: "Create metrics", access: [false, true, true] },
    { capability: "AI exploration", access: [false, true, true] },
    { capability: "Manage permissions", access: [false, false, true] },
  ],
};

const TRADEOFFS = [
  { n: "01", title: "Simplicity vs. flexibility", detail: "Progressive disclosure keeps defaults simple without blocking analysts." },
  { n: "02", title: "AI automation vs. user control", detail: "AI suggests and explains; users verify and publish metrics." },
  { n: "03", title: "Standardization vs. customization", detail: "Reusable card shells pair with flexible dashboard filters." },
  { n: "04", title: "Guided vs. exploratory", detail: "Guided onboarding transitions smoothly into open exploration." },
  { n: "05", title: "Performance vs. real-time", detail: "Optimistic UI and progressive updates prioritize perceived speed." },
];

const OUTCOME_SUMMARY = [
  { icon: TrendingDown, label: "Time-to-insight", detail: "Guided & AI-assisted setup." },
  { icon: TrendingUp, label: "Self-serve analytics", detail: "Independent dashboard filtering." },
  { icon: TrendingDown, label: "Analyst bottleneck", detail: "Fewer routine setup requests." },
  { icon: TrendingUp, label: "Explainable AI", detail: "Inline reasoning & sources." },
];

/*
 * Archived duplicate IMPACT_CATEGORIES bullets removed to keep reading time at ~6-7 min:
 * - "Reduced time to define and configure metrics..." (already in OUTCOME_SUMMARY)
 * - "Enabled non-technical users to explore data independently..." (already in OUTCOME_SUMMARY)
 * - "Improved cross-functional collaboration through clearer role-based workflows" (already in MY_CONTRIBUTION)
 * - Product & user / System & design / Organization sub-lists consolidated into OUTCOME_SUMMARY + key shift summary.
 */
const IMPACT_TAKEAWAYS = [
  { n: "01", title: "Product & user", detail: "Inline AI reasoning and exploration-to-metric publishing in one flow." },
  { n: "02", title: "System & design", detail: "Modular onboard → define → visualize → share IA on a shared UI layer." },
  { n: "03", title: "Organization", detail: "Role-tailored setup [NEEDS SOURCE: activation telemetry] shifting toward decision support." },
];

const LESSONS = [
  "Designing scalable data systems means balancing flexibility with clarity across roles.",
  "Simplifying complexity works better than hiding it; structured guidance is key.",
  "AI is most valuable when explainable and embedded inside workflows, not bolted on.",
  "Strong information architecture is foundational to scalable enterprise UX.",
];

const IA_STAGES = ["Onboard", "Define & create (metrics & AI)", "Visualize (dashboards)", "Share & act"];

const IA_DESCRIPTIONS = [
  "Connect data sources and enter guided setup by role.",
  "Define metrics with AI embedded inside creation.",
  "Turn metrics into filterable dashboards (yearly to real-time).",
  "Publish across stakeholders so insights drive action.",
];

const CARD_ANATOMY_LAYERS = [
  { n: "01", label: "Context layer", detail: "Identity, scope, hierarchy" },
  { n: "02", label: "Primary data layer", detail: "Key value and delta" },
  { n: "03", label: "Visualization layer", detail: "Trends over time" },
  { n: "04", label: "AI insight layer", detail: "Reasoning and anomalies" },
  { n: "05", label: "Metadata layer", detail: "Sources and traceability" },
];

const TOC = [
  { id: "overview", label: "Overview" },
  { id: "contribution", label: "My contribution" },
  { id: "problem", label: "The problem" },
  { id: "principles", label: "Design principles" },
  { id: "architecture", label: "Information architecture" },
  { id: "workflows", label: "Key workflows" },
  { id: "system", label: "System design" },
  { id: "tradeoffs", label: "Trade-offs" },
  { id: "impact", label: "Impact" },
  { id: "lessons", label: "Lessons learned" },
];

function computeReadingTime(wpm = 225): string {
  const chunks: string[] = [
    META.name,
    META.tagline,
    META.sub,
    META.role,
    META.roleNote,
    META.duration,
    META.team,
    META.org,
    CAPTIONS.hero,
    CAPTIONS.preview,
    CAPTIONS.overview,
    CAPTIONS.system,
    "UI / UX case study Role Duration Team Organization TL;DR At a glance",
    "Project overview An AI-native path from raw data to decisions Team Tools & stack User archetypes",
    "My contribution What I owned, on a four-designer team Where I held the pen vs. where I worked with the team.",
    "The problem Technically capable. Not seamless, not trustworthy. Six challenges grouped into speed, trust, and self-serve access.",
    "How I identified these problems [NEEDS SOURCE: describe discovery method — interviews, usage data, stakeholder input, or audit]",
    "Before state Legacy workflow screenshot slot [NEEDS SOURCE: add legacy before UI screenshot]",
    "Strategic direction Five principles that guided every decision",
    "Solution four pillars The five principles defined how I made design decisions; the four pillars below are what shipped.",
    "Information architecture Restructured for clear progression",
    "Before Fragmented workflow [NEEDS SOURCE: list legacy steps before IA restructure] After Restructured four-stage flow System layer Shared components, themes, charts, and permissions.",
    "Key workflows & interaction design From data setup to insight",
    "Role-based permissions matrix Access boundaries enforced across onboarding and workspace views.",
    "Design system & system layer A behavioral layer, not a visual one",
    "Anatomy Five-layer metric card Metric title Illustrative Last updated illustrative sample Category name",
    "Design decisions & trade-offs Five tensions I designed through",
    "Impact & outcomes From reporting tool to decision-making system",
    "Key learnings Back to all work Copy link",
    ...TOC.map((t) => t.label),
    ...KEY_RESULTS.flatMap((r) => [r.value, r.label, r.note]),
    ...TLDR_ITEMS.flatMap((t) => [t.label, t.text]),
    ...TEAM,
    ...TOOLS,
    ...ARCHETYPES.flatMap((a) => [a.name, a.detail]),
    OVERVIEW_PARAGRAPH,
    ...PROBLEM_THEMES.flatMap((g) => [g.theme, ...g.items.flatMap((i) => [i.title, i.problem, i.opportunity])]),
    ...MY_CONTRIBUTION.flatMap((c) => [c.category, c.level, c.detail, c.outcome]),
    ...PRINCIPLES.flatMap((p) => [p.title, p.detail, p.business]),
    ...PILLARS.flatMap((p) => [p.title, p.detail]),
    ...IA_STAGES,
    ...IA_DESCRIPTIONS,
    ...WORKFLOWS.flatMap((w) => [w.tag, w.title, w.intro, `Design decision Why this approach ${w.title}`, w.decision, w.caption ?? ""]),
    ...CARD_ANATOMY_LAYERS.flatMap((l) => [l.label, l.detail]),
    ...SYSTEM_LAYERS.flatMap((s) => [s.title, s.keyDecision, ...s.tags, ...s.bullets]),
    ...PERMISSION_MATRIX.roles,
    ...PERMISSION_MATRIX.rows.map((r) => r.capability),
    ...TRADEOFFS.flatMap((t) => [t.title, t.detail]),
    ...OUTCOME_SUMMARY.flatMap((o) => [o.label, o.detail]),
    ...IMPACT_TAKEAWAYS.flatMap((c) => [c.title, c.detail]),
    ...LESSONS,
  ];
  const wordCount = chunks
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.max(1, Math.round(wordCount / wpm));
  return `${minutes} min read`;
}

const READING_TIME = computeReadingTime();

/* ------------------------------------------------------------------ */
/* Hero + product preview                                               */
/* ------------------------------------------------------------------ */

function DotGrid() {
  return (
    <svg aria-hidden="true" width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: 0.5 }}>
      <defs>
        <pattern id="dotgrid2" width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.3" fill={COLORS.borderStrong} />
        </pattern>
        <radialGradient id="fade2" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="fademask2">
          <rect width="100%" height="100%" fill="url(#fade2)" />
        </mask>
      </defs>
      <rect width="100%" height="100%" fill="url(#dotgrid2)" mask="url(#fademask2)" />
    </svg>
  );
}

/* Real product screenshot, presented cleanly no redraws, no device chrome */
function ProductShot({
  src,
  alt,
  aspect = "3024 / 1964",
  priority = false,
  sizes = "(max-width: 860px) 100vw, (max-width: 1200px) 90vw, 1100px",
}: {
  src: string;
  alt: string;
  aspect?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: aspect,
        borderRadius: 12,
        overflow: "hidden",
        border: `1px solid ${COLORS.border}`,
        background: COLORS.white,
        boxShadow: "0 16px 40px -22px rgba(20,24,28,0.18)",
      }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        style={{ objectFit: "cover", objectPosition: "top left" }}
      />
    </div>
  );
}

function ProductGallery({ shots, caption }: { shots: Shot[]; caption?: string }) {
  const cols = shots.length >= 3 ? 3 : shots.length;
  const gallerySizes =
    cols === 3
      ? "(max-width: 600px) 100vw, (max-width: 900px) 50vw, 360px"
      : "(max-width: 600px) 100vw, 540px";
  return (
    <figure style={{ margin: 0 }}>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 16 }} className="product-gallery">
        {shots.map((s) => (
          <ProductShot key={s.src} src={s.src} alt={s.alt} aspect={s.aspect} sizes={gallerySizes} />
        ))}
      </div>
      {caption && (
        <figcaption style={{ fontFamily: fontBody, fontSize: 13, color: COLORS.muted, marginTop: 12, lineHeight: 1.55, maxWidth: 820 }}>
          {caption}
        </figcaption>
      )}
      <style>{`
        @media (max-width: 900px) {
          .product-gallery { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          .product-gallery { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </figure>
  );
}

function CaseHero() {
  return (
    <section style={{ position: "relative", overflow: "hidden", padding: "40px 0 64px" }}>
      <DotGrid />
      <Container style={{ position: "relative" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: 48, alignItems: "center", marginBottom: 40 }} className="hero-top-grid">
          <Reveal>
            <Eyebrow>UI / UX case study</Eyebrow>
            <h1 style={{ fontFamily: fontDisplay, fontWeight: 500, fontSize: "clamp(36px, 5vw, 58px)", lineHeight: 1.04, letterSpacing: "-0.03em", color: COLORS.ink, margin: "0 0 18px" }}>
              {META.name}
            </h1>
            <p style={{ fontFamily: fontBody, fontSize: 18, color: COLORS.inkSoft, lineHeight: 1.55, marginBottom: 8 }}>{META.tagline}</p>
            <p style={{ fontFamily: fontBody, fontSize: 15, color: COLORS.muted, lineHeight: 1.6, marginBottom: 28 }}>{META.sub}</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 1, border: `1px solid ${COLORS.border}`, borderRadius: 12, overflow: "hidden", background: COLORS.border }} className="hero-meta-grid">
              {[
                { label: "Role", value: META.role, note: META.roleNote },
                { label: "Duration", value: META.duration },
                { label: "Team", value: META.team },
                { label: "Organization", value: META.org },
              ].map((m) => (
                <div key={m.label} style={{ padding: "14px 16px", background: COLORS.white }}>
                  <div style={{ fontFamily: fontMono, fontSize: 10.5, textTransform: "uppercase", letterSpacing: "0.05em", color: COLORS.muted, marginBottom: 6 }}>{m.label}</div>
                  <div style={{ fontFamily: fontBody, fontSize: 14, fontWeight: 500, color: COLORS.ink }}>{m.value}</div>
                  {m.note && <div style={{ fontFamily: fontBody, fontSize: 12, color: COLORS.muted, marginTop: 2 }}>{m.note}</div>}
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={140}>
            <figure style={{ margin: 0 }}>
              <ProductShot src="/projects/factweavers/factweavers-hero.png" alt="FactWeavers Discover workspace showing an AI-generated container utilisation insight with a chart and top-clients breakdown." priority />
              <figcaption style={{ fontFamily: fontBody, fontSize: 12.5, color: COLORS.muted, marginTop: 10, lineHeight: 1.5 }}>
                {CAPTIONS.hero}
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <Reveal delay={220}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }} className="key-results-grid">
            {KEY_RESULTS.map((r, i) => (
              <div key={r.label} style={{ background: COLORS.accentSoft, borderRadius: 12, padding: "22px 22px" }}>
                <StatPop value={r.value} label={r.label} note={r.note} delay={i * 90} />
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={260} style={{ marginTop: 28 }}>
          <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "22px 24px" }}>
            <div style={{ fontFamily: fontMono, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", color: COLORS.accent, marginBottom: 14 }}>
              TL;DR · At a glance
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 10 }}>
              {TLDR_ITEMS.map((item) => (
                <div key={item.label} style={{ display: "grid", gridTemplateColumns: "92px 1fr", gap: 12, alignItems: "baseline" }} className="tldr-row">
                  <span style={{ fontFamily: fontMono, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.04em", color: COLORS.muted }}>
                    {item.label}
                  </span>
                  <p style={{ fontFamily: fontBody, fontSize: 14, lineHeight: 1.6, color: COLORS.inkSoft, margin: 0 }}>
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
      <style>{`
        @media (max-width: 860px) {
          .hero-top-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 760px) {
          .key-results-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 520px) {
          .tldr-row { grid-template-columns: 1fr !important; gap: 4px !important; }
        }
      `}</style>
    </section>
  );
}

function ProductPreview() {
  const shots: Shot[] = [
    { src: "/projects/factweavers/factweavers-onboarding-organization.png", alt: "FactWeavers guided onboarding hub with cards for connecting data, exploring sample data, managing the team, and configuring the LLM." },
    { src: "/projects/factweavers/factweavers-connect-data.png", alt: "FactWeavers connect-a-data-source screen showing an active Amazon Redshift connection and available connectors including MS SQL and Databricks." },
    { src: "/projects/factweavers/factweavers-import-sample-data.png", alt: "FactWeavers onboarding confirmation after connecting sample data, prompting the user to invite teammates next." },
  ];
  return (
    <section style={{ padding: "0 0 72px" }}>
      <Container>
        <Reveal>
          <ProductGallery shots={shots} caption={CAPTIONS.preview} />
        </Reveal>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Overview + contribution                                              */
/* ------------------------------------------------------------------ */

function QuickOverview() {
  return (
    <section id="overview" style={{ padding: "72px 0", borderTop: `1px solid ${COLORS.border}`, scrollMarginTop: 96 }}>
      <Container>
        <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 56 }} className="overview-grid">
          <div>
            <SectionHeading eyebrow="Project overview" title="An AI-native path from raw data to decisions" maxWidth={560} />
            <Reveal delay={100}>
              <p style={{ fontFamily: fontBody, fontSize: 16, lineHeight: 1.75, color: COLORS.inkSoft, margin: "24px 0 0" }}>
                {OVERVIEW_PARAGRAPH}
              </p>
            </Reveal>
          </div>

          <Reveal delay={140}>
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <div>
                <div style={{ fontFamily: fontMono, fontSize: 11.5, textTransform: "uppercase", letterSpacing: "0.05em", color: COLORS.muted, marginBottom: 10 }}>Team</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <div style={{ fontFamily: fontMono, fontSize: 11.5, color: COLORS.muted, marginBottom: 4 }}>[NEEDS SOURCE: confirm team composition — 4 designers vs 3 listed]</div>
                  {TEAM.map((t) => (
                    <div key={t} style={{ fontFamily: fontBody, fontSize: 14.5, color: t.includes("(me)") ? COLORS.accent : COLORS.inkSoft, fontWeight: t.includes("(me)") ? 500 : 400 }}>{t}</div>
                  ))}
                </div>
              </div>
              <div>
                <div style={{ fontFamily: fontMono, fontSize: 11.5, textTransform: "uppercase", letterSpacing: "0.05em", color: COLORS.muted, marginBottom: 10 }}>Tools & stack</div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {TOOLS.map((t) => <Pill key={t}>{t}</Pill>)}
                </div>
              </div>
              <div>
                <div style={{ fontFamily: fontMono, fontSize: 11.5, textTransform: "uppercase", letterSpacing: "0.05em", color: COLORS.muted, marginBottom: 10 }}>User archetypes</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {ARCHETYPES.map((a) => (
                    <div key={a.name} style={{ borderLeft: `2px solid ${COLORS.border}`, paddingLeft: 12 }}>
                      <div style={{ fontFamily: fontBody, fontSize: 14, fontWeight: 500, color: COLORS.ink }}>{a.name}</div>
                      <div style={{ fontFamily: fontBody, fontSize: 13, color: COLORS.muted, marginTop: 2 }}>{a.detail}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={180} style={{ marginTop: 40 }}>
          <figure style={{ margin: 0 }}>
            <ProductShot src="/projects/factweavers/factweavers-home-discover.png" alt="FactWeavers Discover / Insights Hub showing a catalog of metric cards with trend charts and AI summaries." />
            <figcaption style={{ fontFamily: fontBody, fontSize: 13, color: COLORS.muted, marginTop: 10 }}>
              {CAPTIONS.overview}
            </figcaption>
          </figure>
        </Reveal>
      </Container>
      <style>{`
        @media (max-width: 860px) {
          .overview-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function ContributionSection() {
  return (
    <section id="contribution" style={{ padding: "72px 0", background: COLORS.surface, scrollMarginTop: 96 }}>
      <Container>
        <SectionHeading
          eyebrow="My contribution"
          title="What I owned, on a four-designer team"
          subtitle="Where I held the pen vs. where I worked with the team."
          maxWidth={680}
        />
        <div style={{ display: "flex", gap: 16, marginTop: 24, flexWrap: "wrap" }}>
          {Object.values(OWNERSHIP).map((l) => (
            <div key={l} style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: LEVEL_STYLE[l].color, display: "inline-block" }} />
              <span style={{ fontFamily: fontBody, fontSize: 12.5, color: COLORS.muted }}>{l}</span>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16, marginTop: 28 }} className="contribution-grid">
          {MY_CONTRIBUTION.map((c, i) => (
            <Reveal delay={i * 40} key={c.category} style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "20px 20px" }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
                <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 32, height: 32, borderRadius: 8, background: COLORS.surface, flexShrink: 0 }}>
                  <c.icon size={15} color={COLORS.ink} strokeWidth={1.75} />
                </span>
                <span style={{ fontFamily: fontMono, fontSize: 10.5, textTransform: "uppercase", letterSpacing: "0.04em", color: LEVEL_STYLE[c.level].color, background: LEVEL_STYLE[c.level].bg, borderRadius: 5, padding: "4px 8px" }}>
                  {c.level}
                </span>
              </div>
              <h3 style={{ fontFamily: fontDisplay, fontWeight: 500, fontSize: 15.5, color: COLORS.ink, margin: "0 0 6px" }}>{c.category}</h3>
              <p style={{ fontFamily: fontBody, fontSize: 13.5, lineHeight: 1.55, color: COLORS.inkSoft, margin: "0 0 10px" }}>{c.detail}</p>
              <div style={{ display: "flex", gap: 6, alignItems: "flex-start", borderTop: `1px solid ${COLORS.border}`, paddingTop: 10 }}>
                <ArrowRight size={12} color={COLORS.accent} style={{ marginTop: 2, flexShrink: 0 }} />
                <span style={{ fontFamily: fontBody, fontSize: 12.5, color: COLORS.muted, lineHeight: 1.45 }}>{c.outcome}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
      <style>{`
        @media (max-width: 700px) {
          .contribution-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Problem / challenges                                                 */
/* ------------------------------------------------------------------ */

function ProblemSection() {
  return (
    <section id="problem" style={{ padding: "72px 0", scrollMarginTop: 96 }}>
      <Container>
        <SectionHeading
          eyebrow="The problem"
          title="Technically capable. Not seamless, not trustworthy."
          subtitle="Six challenges grouped into speed, trust, and self-serve access."
          maxWidth={680}
        />

        <Reveal delay={60} style={{ marginTop: 28 }}>
          <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "18px 20px" }}>
            <div style={{ fontFamily: fontMono, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.05em", color: COLORS.accent, marginBottom: 6 }}>
              How I identified these problems
            </div>
            <p style={{ fontFamily: fontBody, fontSize: 14, lineHeight: 1.6, color: COLORS.inkSoft, margin: 0 }}>
              [NEEDS SOURCE: describe discovery method — interviews, usage data, stakeholder input, or audit]
            </p>
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 18, marginTop: 28 }}>
          {PROBLEM_THEMES.map((group, gi) => (
            <Reveal delay={gi * 70} key={group.theme} style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "22px 24px" }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 16 }}>
                <span style={{ fontFamily: fontMono, fontSize: 12, color: COLORS.accent }}>{group.n}</span>
                <h3 style={{ fontFamily: fontDisplay, fontWeight: 500, fontSize: 17.5, color: COLORS.ink, margin: 0 }}>{group.theme}</h3>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }} className="problem-theme-grid">
                {group.items.map((c) => (
                  <div key={c.n} style={{ background: COLORS.surface, borderRadius: 10, padding: "16px 18px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                        <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 26, height: 26, borderRadius: 7, background: COLORS.accentSoft, flexShrink: 0 }}>
                          <c.icon size={13} color={COLORS.accent} strokeWidth={1.75} />
                        </span>
                        <span style={{ fontFamily: fontMono, fontSize: 11, color: COLORS.muted }}>{c.n}</span>
                        <h4 style={{ fontFamily: fontDisplay, fontWeight: 500, fontSize: 15, color: COLORS.ink, margin: 0, lineHeight: 1.3 }}>{c.title}</h4>
                      </div>
                      <p style={{ fontFamily: fontBody, fontSize: 13.5, lineHeight: 1.55, color: COLORS.inkSoft, margin: 0 }}>{c.problem}</p>
                    </div>
                    <div style={{ marginTop: 12, paddingTop: 10, borderTop: `1px dashed ${COLORS.borderStrong}`, display: "flex", alignItems: "flex-start", gap: 6 }}>
                      <ArrowRight size={12} color={COLORS.accent} style={{ marginTop: 3, flexShrink: 0 }} />
                      <span style={{ fontFamily: fontBody, fontSize: 12.5, color: COLORS.accent, lineHeight: 1.45 }}>{c.opportunity}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        {/* Before screenshot placeholder slot (no fake image) */}
        <Reveal delay={180} style={{ marginTop: 22 }}>
          <div
            style={{
              border: `1px dashed ${COLORS.borderStrong}`,
              borderRadius: 12,
              background: COLORS.surface,
              padding: "20px 22px",
              display: "flex",
              flexDirection: "column",
              gap: 6,
            }}
          >
            <div style={{ fontFamily: fontMono, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.05em", color: COLORS.muted }}>
              Before state · Legacy workflow screenshot slot
            </div>
            <p style={{ fontFamily: fontBody, fontSize: 13.5, color: COLORS.inkSoft, margin: 0, lineHeight: 1.55 }}>
              [NEEDS SOURCE: add legacy &ldquo;before&rdquo; UI screenshot]
            </p>
          </div>
        </Reveal>
      </Container>
      <style>{`
        @media (max-width: 700px) {
          .problem-theme-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Design principles                                                    */
/* ------------------------------------------------------------------ */

function PrinciplesSection() {
  return (
    <section id="principles" style={{ padding: "72px 0", background: COLORS.surface, scrollMarginTop: 96 }}>
      <Container>
        <SectionHeading eyebrow="Strategic direction" title="Five principles that guided every decision" maxWidth={680} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18, marginTop: 40 }} className="principle-grid">
          {PRINCIPLES.map((p, i) => (
            <Reveal delay={i * 70} key={p.n} style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "22px 20px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                <p.icon size={19} color={COLORS.accent} strokeWidth={1.75} />
                <span style={{ fontFamily: fontMono, fontSize: 11.5, color: COLORS.muted }}>{p.n}</span>
              </div>
              <h3 style={{ fontFamily: fontDisplay, fontWeight: 500, fontSize: 15.5, color: COLORS.ink, margin: "0 0 8px", lineHeight: 1.3 }}>{p.title}</h3>
              <p style={{ fontFamily: fontBody, fontSize: 13.5, lineHeight: 1.55, color: COLORS.muted, margin: "0 0 12px" }}>{p.detail}</p>
              <div style={{ borderTop: `1px solid ${COLORS.border}`, paddingTop: 10, display: "grid", gridTemplateColumns: "16px 1fr", gap: 8 }}>
                <TrendingUp size={12} color={COLORS.accent} style={{ marginTop: 2 }} />
                <span style={{ fontFamily: fontBody, fontSize: 12, lineHeight: 1.45, color: COLORS.accent }}>{p.business}</span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} style={{ marginTop: 32, borderRadius: 14, padding: "26px 28px", background: COLORS.white, border: `1px solid ${COLORS.border}` }}>
          <h3 style={{ fontFamily: fontMono, fontSize: 11.5, fontWeight: 400, textTransform: "uppercase", letterSpacing: "0.05em", color: COLORS.muted, margin: "0 0 8px" }}>Solution four pillars</h3>
          <p style={{ fontFamily: fontBody, fontSize: 13.5, lineHeight: 1.55, color: COLORS.inkSoft, margin: "0 0 18px" }}>The five principles defined how I made design decisions; the four pillars below are what shipped.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }} className="pillar-grid">
            {PILLARS.map((p) => (
              <div key={p.n}>
                <div style={{ fontFamily: fontMono, fontSize: 12, color: COLORS.accent, marginBottom: 6 }}>{p.n}</div>
                <h4 style={{ fontFamily: fontBody, fontWeight: 500, fontSize: 14.5, color: COLORS.ink, margin: "0 0 4px" }}>{p.title}</h4>
                <p style={{ fontFamily: fontBody, fontSize: 13, lineHeight: 1.5, color: COLORS.muted, margin: 0 }}>{p.detail}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
      <style>{`
        @media (max-width: 860px) {
          .principle-grid { grid-template-columns: 1fr 1fr !important; }
          .pillar-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 560px) {
          .principle-grid { grid-template-columns: 1fr !important; }
          .pillar-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Information architecture - before/after flow                         */
/* ------------------------------------------------------------------ */

function IAFlow() {
  const [active, setActive] = useState(0);
  return (
    <section id="architecture" style={{ padding: "72px 0", scrollMarginTop: 96 }}>
      <Container>
        <SectionHeading eyebrow="Information architecture" title="Restructured for clear progression" maxWidth={680} />

        {/* Before / After flow comparison */}
        <Reveal delay={80} style={{ marginTop: 32 }}>
          <div style={{ border: `1px dashed ${COLORS.borderStrong}`, borderRadius: 12, background: COLORS.surface, padding: "18px 20px", marginBottom: 24 }}>
            <div style={{ fontFamily: fontMono, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.05em", color: COLORS.muted, marginBottom: 6 }}>
              Before · Fragmented workflow
            </div>
            <p style={{ fontFamily: fontBody, fontSize: 13.5, color: COLORS.inkSoft, margin: 0, lineHeight: 1.55 }}>
              [NEEDS SOURCE: list legacy steps before IA restructure]
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div style={{ fontFamily: fontMono, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.05em", color: COLORS.accent, marginBottom: 12 }}>
            After · Restructured four-stage flow
          </div>
          <div style={{ display: "flex", alignItems: "stretch", gap: 4, overflowX: "auto" }} className="ia-rail">
            {IA_STAGES.map((s, i) => (
              <React.Fragment key={s}>
                <button
                  type="button"
                  aria-pressed={active === i}
                  onClick={() => setActive(i)}
                  className="ia-stage-btn"
                  style={{
                    flex: "1 0 160px",
                    textAlign: "left",
                    cursor: "pointer",
                    background: active === i ? COLORS.ink : COLORS.white,
                    color: active === i ? COLORS.bg : COLORS.ink,
                    border: `1px solid ${active === i ? COLORS.ink : COLORS.border}`,
                    borderRadius: 10,
                    padding: "18px 16px",
                    transition: "all 0.25s ease",
                  }}
                >
                  <div style={{ fontFamily: fontMono, fontSize: 11, opacity: 0.6, marginBottom: 6 }}>{String(i + 1).padStart(2, "0")}</div>
                  <div style={{ fontFamily: fontBody, fontSize: 14, fontWeight: 500 }}>{s}</div>
                </button>
                {i < IA_STAGES.length - 1 && (
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.muted, padding: "2px 0" }}>
                    <ArrowRight size={16} className="ia-arrow-desktop" />
                    <ArrowDown size={16} className="ia-arrow-mobile" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
          <div style={{ marginTop: 8, borderRadius: 10, background: COLORS.accentSoft, padding: "16px 20px", fontFamily: fontBody, fontSize: 14, color: COLORS.inkSoft, lineHeight: 1.6 }}>
            {IA_DESCRIPTIONS[active]}
          </div>
          <div style={{ marginTop: 18, borderTop: `1px solid ${COLORS.border}`, paddingTop: 18 }}>
            <div style={{ fontFamily: fontMono, fontSize: 11.5, textTransform: "uppercase", letterSpacing: "0.05em", color: COLORS.muted, marginBottom: 6 }}>System layer</div>
            <p style={{ fontFamily: fontBody, fontSize: 14, lineHeight: 1.6, color: COLORS.inkSoft, margin: 0, maxWidth: 640 }}>
              Shared components, themes, charts, and permissions run beneath all four stages.
            </p>
          </div>
        </Reveal>
      </Container>
      <style>{`
        .ia-arrow-mobile { display: none; }
        @media (max-width: 700px) {
          .ia-rail { flex-direction: column; overflow-x: visible !important; }
          .ia-stage-btn { flex: 1 0 auto !important; }
          .ia-arrow-desktop { display: none !important; }
          .ia-arrow-mobile { display: block !important; }
        }
      `}</style>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Workflow sections + permissions matrix in Workflow 04                */
/* ------------------------------------------------------------------ */

function PermissionMatrixTable() {
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: fontBody, fontSize: 13.5 }}>
        <thead>
          <tr>
            <th scope="col" style={{ textAlign: "left", padding: "10px 12px", color: COLORS.muted, fontWeight: 500, fontSize: 12, borderBottom: `1px solid ${COLORS.border}` }}>Capability</th>
            {PERMISSION_MATRIX.roles.map((r) => (
              <th scope="col" key={r} style={{ textAlign: "center", padding: "10px 12px", color: COLORS.muted, fontWeight: 500, fontSize: 12, borderBottom: `1px solid ${COLORS.border}` }}>{r}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {PERMISSION_MATRIX.rows.map((row) => (
            <tr key={row.capability}>
              <th scope="row" style={{ textAlign: "left", fontWeight: 400, padding: "10px 12px", color: COLORS.inkSoft, borderBottom: `1px solid ${COLORS.border}` }}>{row.capability}</th>
              {row.access.map((has, i) => (
                <td key={i} style={{ textAlign: "center", padding: "10px 12px", borderBottom: `1px solid ${COLORS.border}` }}>
                  <span aria-label={has ? "Allowed" : "Not allowed"} style={{ display: "inline-block", width: 18, height: 18, borderRadius: "50%", background: has ? COLORS.accentSoft : "transparent", color: COLORS.accent, lineHeight: "18px", fontSize: 12 }}>
                    {has ? "✓" : "–"}
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DesignDecisionSpotlight({ title, text }: { title: string; text: string }) {
  return (
    <div
      style={{
        background: COLORS.white,
        border: `1px solid ${COLORS.borderStrong}`,
        borderLeft: `4px solid ${COLORS.accent}`,
        borderRadius: 12,
        padding: "22px 24px",
        boxShadow: "0 10px 28px -20px rgba(20,24,28,0.18)",
      }}
    >
      <div style={{ display: "inline-block", fontFamily: fontMono, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", color: COLORS.accent, background: COLORS.accentSoft, borderRadius: 5, padding: "4px 9px", marginBottom: 10 }}>
        Design decision · {title}
      </div>
      <p style={{ fontFamily: fontBody, fontSize: 15, lineHeight: 1.65, color: COLORS.ink, fontWeight: 500, margin: 0 }}>
        {text}
      </p>
    </div>
  );
}

function WorkflowSection({ workflow, index }: { workflow: Workflow; index: number }) {
  return (
    <div style={{ padding: "52px 0", borderTop: index === 0 ? "none" : `1px solid ${COLORS.border}` }}>
      <Container>
        <Reveal style={{ maxWidth: 720, marginBottom: 24 }}>
          <div style={{ fontFamily: fontMono, fontSize: 12, color: COLORS.accent, marginBottom: 8 }}>{workflow.tag}</div>
          <h3 style={{ fontFamily: fontDisplay, fontWeight: 500, fontSize: "clamp(22px, 2.6vw, 28px)", color: COLORS.ink, margin: "0 0 12px", letterSpacing: "-0.01em" }}>{workflow.title}</h3>
          <p style={{ fontFamily: fontBody, fontSize: 15, lineHeight: 1.68, color: COLORS.inkSoft, margin: 0 }}>{workflow.intro}</p>
        </Reveal>
        {workflow.shots && workflow.shots.length > 0 && (
          <Reveal delay={80} style={{ marginBottom: 24 }}>
            {workflow.shots.length === 1 ? (
              <ProductShot src={workflow.shots[0].src} alt={workflow.shots[0].alt} />
            ) : (
              <ProductGallery shots={workflow.shots} caption={workflow.caption} />
            )}
          </Reveal>
        )}
        {workflow.showPermissions && (
          <Reveal delay={90} style={{ marginBottom: 24 }}>
            <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "20px 22px" }}>
              <div style={{ fontFamily: fontMono, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.05em", color: COLORS.accent, marginBottom: 6 }}>
                Role-based permissions matrix
              </div>
              <p style={{ fontFamily: fontBody, fontSize: 13, color: COLORS.muted, margin: "0 0 14px" }}>
                Access boundaries enforced across onboarding and workspace views.
              </p>
              <PermissionMatrixTable />
            </div>
          </Reveal>
        )}
        {workflow.decision && (
          <Reveal delay={80}>
            <DesignDecisionSpotlight title={`Why this approach? ${workflow.title.toLowerCase()}`} text={workflow.decision} />
          </Reveal>
        )}
      </Container>
    </div>
  );
}

function WorkflowsSection() {
  return (
    <section id="workflows" style={{ background: COLORS.surface, scrollMarginTop: 96 }}>
      <Container style={{ paddingTop: 72 }}>
        <SectionHeading eyebrow="Key workflows & interaction design" title="From data setup to insight" maxWidth={680} />
      </Container>
      {WORKFLOWS.map((w, i) => (
        <WorkflowSection workflow={w} index={i} key={w.title} />
      ))}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* System design - leads with five-layer metric card                    */
/* ------------------------------------------------------------------ */

function CardAnatomy() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }} className="anatomy-grid">
      <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 20 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 4 }}>
          <div style={{ fontFamily: fontBody, fontSize: 13, color: COLORS.muted }}>Metric title</div>
          <span
            style={{
              fontFamily: fontMono,
              fontSize: 10,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              color: COLORS.muted,
              background: COLORS.surface,
              border: `1px solid ${COLORS.border}`,
              borderRadius: 5,
              padding: "2px 7px",
            }}
          >
            Illustrative
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 4 }}>
          <span style={{ fontFamily: fontMono, fontSize: 24, fontWeight: 500, color: COLORS.ink }}>1.732M</span>
          <span style={{ fontFamily: fontMono, fontSize: 12, color: COLORS.accent }}>MTD</span>
        </div>
        <div style={{ fontFamily: fontBody, fontSize: 12, color: COLORS.muted, marginBottom: 14 }}>$350 · 26% vs previous month</div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 48, marginBottom: 14 }}>
          {[40, 55, 35, 70, 50, 90, 60, 75].map((h, i) => (
            <div key={i} style={{ flex: 1, height: `${h}%`, borderRadius: 2, background: i === 5 ? COLORS.accent : COLORS.borderStrong }} />
          ))}
        </div>
        <div style={{ fontFamily: fontBody, fontSize: 12, color: COLORS.inkSoft, background: COLORS.surface, borderRadius: 7, padding: "9px 10px", marginBottom: 10 }}>
          AI summary: reasoning and anomaly flagged inline.
        </div>
        <div style={{ fontFamily: fontBody, fontSize: 11.5, color: COLORS.muted }}>Last updated: illustrative sample · Category name</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {CARD_ANATOMY_LAYERS.map((l) => (
          <div key={l.n} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
            <span style={{ fontFamily: fontMono, fontSize: 11, color: COLORS.accent, paddingTop: 2 }}>{l.n}</span>
            <div>
              <div style={{ fontFamily: fontBody, fontSize: 13.5, fontWeight: 500, color: COLORS.ink }}>{l.label}</div>
              <div style={{ fontFamily: fontBody, fontSize: 12.5, color: COLORS.muted }}>{l.detail}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SystemDesignSection() {
  return (
    <section id="system" style={{ padding: "72px 0", scrollMarginTop: 96 }}>
      <Container>
        <SectionHeading eyebrow="Design system & system layer" title="A behavioral layer, not a visual one" maxWidth={700} />

        {/* Lead directly with the five-layer metric card anatomy */}
        <Reveal delay={80} style={{ marginTop: 36 }}>
          <h3 style={{ fontFamily: fontMono, fontSize: 12, fontWeight: 400, color: COLORS.accent, margin: "0 0 16px" }}>
            Anatomy · Five-layer metric card
          </h3>
          <CardAnatomy />
        </Reveal>

        <Reveal delay={100} style={{ marginTop: 36 }}>
          <figure style={{ margin: 0 }}>
            <ProductShot src="/projects/factweavers/factweavers-design-system.png" alt="FactWeavers exported design system showing metric card variants, dashboard collection cards, and menu/button component states across default, hover, active, and focused states." aspect="7898 / 2948" />
            <figcaption style={{ fontFamily: fontBody, fontSize: 13, color: COLORS.muted, marginTop: 10 }}>
              {CAPTIONS.system}
            </figcaption>
          </figure>
        </Reveal>

        <div style={{ display: "flex", flexDirection: "column", gap: 32, marginTop: 44 }}>
          {SYSTEM_LAYERS.map((layer) => (
            <Reveal delay={80} key={layer.n} style={{ borderTop: `1px solid ${COLORS.border}`, paddingTop: 28 }}>
              <div style={{ fontFamily: fontMono, fontSize: 12, color: COLORS.accent, marginBottom: 8 }}>
                {layer.n} · {layer.title}
              </div>
              <p style={{ fontFamily: fontBody, fontSize: 15, lineHeight: 1.6, color: COLORS.ink, fontWeight: 500, maxWidth: 700, margin: "0 0 12px" }}>
                Key decision: {layer.keyDecision}
              </p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
                {layer.tags.map((t) => <Pill key={t}>{t}</Pill>)}
              </div>
              {layer.n === "3" && (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 14 }} className="chart-type-grid">
                  {[
                    { label: "Line chart", note: "Trend over time" },
                    { label: "Bar chart", note: "Comparison / volume" },
                    { label: "Number metric", note: "Snapshot KPI" },
                    { label: "Horizontal bar", note: "Ranked breakdown" },
                  ].map((c) => (
                    <div key={c.label} style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: 14 }}>
                      <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 28, marginBottom: 8 }}>
                        {[30, 55, 40, 70, 50, 85].map((h, i) => (
                          <div key={i} style={{ flex: 1, height: `${h}%`, borderRadius: 2, background: COLORS.borderStrong }} />
                        ))}
                      </div>
                      <div style={{ fontFamily: fontBody, fontSize: 13, fontWeight: 500, color: COLORS.ink }}>{c.label}</div>
                      <div style={{ fontFamily: fontBody, fontSize: 11.5, color: COLORS.muted }}>{c.note}</div>
                    </div>
                  ))}
                </div>
              )}
              <ul style={{ margin: 0, paddingLeft: 18, display: "flex", flexDirection: "column", gap: 6 }}>
                {layer.bullets.map((b) => (
                  <li key={b} style={{ fontFamily: fontBody, fontSize: 13.5, lineHeight: 1.55, color: COLORS.muted }}>{b}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
      <style>{`
        @media (max-width: 760px) {
          .anatomy-grid { grid-template-columns: 1fr !important; }
          .chart-type-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Trade-offs                                                           */
/* ------------------------------------------------------------------ */

function TradeoffsSection() {
  return (
    <section id="tradeoffs" style={{ padding: "72px 0", background: COLORS.surface, scrollMarginTop: 96 }}>
      <Container>
        <SectionHeading eyebrow="Design decisions & trade-offs" title="Five tensions I designed through" maxWidth={620} />
        <div style={{ marginTop: 32, display: "flex", flexDirection: "column" }}>
          {TRADEOFFS.map((t, i) => (
            <Reveal delay={i * 40} key={t.n} style={{ display: "grid", gridTemplateColumns: "72px 1fr", gap: 20, padding: "16px 0", borderTop: i === 0 ? "none" : `1px solid ${COLORS.border}` }} className="tradeoff-row">
              <div style={{ fontFamily: fontMono, fontSize: 13, color: COLORS.accent }}>{t.n}</div>
              <div>
                <h3 style={{ fontFamily: fontDisplay, fontWeight: 500, fontSize: 16, color: COLORS.ink, margin: "0 0 4px" }}>{t.title}</h3>
                <p style={{ fontFamily: fontBody, fontSize: 14, lineHeight: 1.55, color: COLORS.inkSoft, margin: 0, maxWidth: 640 }}>{t.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
      <style>{`
        @media (max-width: 560px) {
          .tradeoff-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Impact                                                                */
/* ------------------------------------------------------------------ */

function ImpactSection() {
  return (
    <section id="impact" style={{ padding: "72px 0", scrollMarginTop: 96 }}>
      <Container>
        <SectionHeading eyebrow="Impact & outcomes" title="From reporting tool to decision-making system" maxWidth={680} />

        <Reveal delay={100} style={{ marginTop: 32, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }} className="outcome-grid">
          {OUTCOME_SUMMARY.map((o) => (
            <div key={o.label} style={{ border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "18px 16px", background: COLORS.white }}>
              <o.icon size={18} color={COLORS.accent} style={{ marginBottom: 10 }} />
              <div style={{ fontFamily: fontBody, fontSize: 14, fontWeight: 500, color: COLORS.ink, marginBottom: 4 }}>{o.label}</div>
              <div style={{ fontFamily: fontBody, fontSize: 12.5, color: COLORS.muted, lineHeight: 1.45 }}>{o.detail}</div>
            </div>
          ))}
        </Reveal>

        <div style={{ marginTop: 24, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18 }} className="impact-cat-grid">
          {IMPACT_TAKEAWAYS.map((c, i) => (
            <Reveal delay={i * 70} key={c.n} style={{ background: COLORS.surface, borderRadius: 12, padding: "20px 20px" }}>
              <div style={{ fontFamily: fontMono, fontSize: 11.5, color: COLORS.accent, marginBottom: 6 }}>{c.n}</div>
              <h3 style={{ fontFamily: fontDisplay, fontWeight: 500, fontSize: 15, color: COLORS.ink, margin: "0 0 6px" }}>{c.title}</h3>
              <p style={{ fontFamily: fontBody, fontSize: 13, lineHeight: 1.5, color: COLORS.muted, margin: 0 }}>{c.detail}</p>
            </Reveal>
          ))}
        </div>
      </Container>
      <style>{`
        @media (max-width: 860px) {
          .outcome-grid { grid-template-columns: 1fr 1fr !important; }
          .impact-cat-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 520px) {
          .outcome-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Lessons learned                                                      */
/* ------------------------------------------------------------------ */

function LessonsSection() {
  return (
    <section id="lessons" style={{ padding: "88px 0", background: COLORS.ink, scrollMarginTop: 96 }}>
      <Container>
        <Reveal>
          <Quote size={28} color={COLORS.accentSoft} style={{ marginBottom: 20 }} />
          <div style={{ fontFamily: fontMono, fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase", color: "#8FB8AC", marginBottom: 24 }}>Key learnings</div>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }} className="lessons-grid">
          {LESSONS.map((l, i) => (
            <Reveal delay={i * 80} key={l} style={{ borderLeft: "2px solid #2E5A4E", paddingLeft: 18 }}>
              <p style={{ fontFamily: fontDisplay, fontWeight: 500, fontSize: "clamp(17px, 1.8vw, 20px)", lineHeight: 1.45, color: COLORS.bg, margin: 0, letterSpacing: "-0.01em" }}>{l}</p>
            </Reveal>
          ))}
        </div>
      </Container>
      <style>{`
        @media (max-width: 700px) {
          .lessons-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                  */
/* ------------------------------------------------------------------ */

export function FactWeaversCaseStudy() {
  return (
    <main style={{ background: COLORS.bg, color: COLORS.ink, minHeight: "100vh", fontFamily: fontBody }}>
      <ReadingProgress />
      <CaseUtilityBar readingTime={READING_TIME} />
      <CaseHero />
      <ProductPreview />

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", display: "grid", gridTemplateColumns: "200px 1fr", gap: 0 }} className="body-grid">
        <aside className="toc-col">
          <ScrollSpyTOC items={TOC} />
        </aside>
        <div style={{ minWidth: 0 }}>
          <QuickOverview />
          <ContributionSection />
          <ProblemSection />
          <PrinciplesSection />
          <IAFlow />
          <WorkflowsSection />
          <SystemDesignSection />
          <TradeoffsSection />
          <ImpactSection />
        </div>
      </div>

      <LessonsSection />
      <NextProjectCard title={NEXT_PROJECT.title} tag={NEXT_PROJECT.tag} status={NEXT_PROJECT.status} hideTeaser={!SHOW_NEXT_PROJECT_TEASER} />
      <BackToTop />

      <style>{`
        @media (max-width: 980px) {
          .body-grid { grid-template-columns: 1fr !important; padding: 0 !important; }
          .toc-col { display: none; }
        }
      `}</style>
    </main>
  );
}
