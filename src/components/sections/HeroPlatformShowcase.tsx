"use client";

import React, { useState } from "react";
import {
  Bot,
  FileSpreadsheet,
  Database,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Clock,
  Layers,
  ArrowUpRight,
  Lock,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface WorkspaceTab {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge: string;
  inputLabel: string;
  inputText: string;
  steps: { title: string; status: string; latency: string }[];
  resultMetric: string;
}

const WORKSPACE_TABS: WorkspaceTab[] = [
  {
    id: "support",
    label: "Support Agent",
    icon: <Bot className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />,
    badge: "24/7 Autonomous",
    inputLabel: "Inbound Webhook • WhatsApp & Web",
    inputText: "Enterprise customer requested immediate API quota upgrade during peak traffic.",
    steps: [
      { title: "Pydantic Intent & Auth Guardrail", status: "Verified", latency: "90ms" },
      { title: "Qdrant RAG + Billing API Lookup", status: "Matched", latency: "310ms" },
      { title: "Redis Quota Scaled & CRM Synced", status: "Executed", latency: "420ms" },
    ],
    resultMetric: "Resolved autonomously in 0.82s",
  },
  {
    id: "invoice",
    label: "Invoice OCR",
    icon: <FileSpreadsheet className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />,
    badge: "Zero Manual Entry",
    inputLabel: "Billing Pipeline • Multi-Page PDF",
    inputText: "12-page supplier invoice parsed with 48 line items, VAT & PO #8419 reconciliation.",
    steps: [
      { title: "Multi-Modal Table & Line Extraction", status: "Parsed", latency: "480ms" },
      { title: "Deterministic Arithmetic Verification", status: "0 Errors", latency: "140ms" },
      { title: "QuickBooks / ERP Ledger Dispatch", status: "Posted", latency: "520ms" },
    ],
    resultMetric: "99.98% precision • 45 mins saved",
  },
  {
    id: "crm",
    label: "CRM Sync",
    icon: <Database className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />,
    badge: "Real-Time Mesh",
    inputLabel: "Lead Event • Inbound Demo Request",
    inputText: "VP of Engineering qualified, firmographics enriched & discovery call scheduled.",
    steps: [
      { title: "Firmographic & Stack Enrichment", status: "Enriched", latency: "240ms" },
      { title: "ICP Fit Score (98/100 Tier-1)", status: "Qualified", latency: "180ms" },
      { title: "HubSpot Deal & Slack Executive Alert", status: "Synced", latency: "230ms" },
    ],
    resultMetric: "Qualified & routed in 0.65s",
  },
];

export function HeroPlatformShowcase() {
  const [activeTabId, setActiveTabId] = useState<string>("support");
  const activeTab = WORKSPACE_TABS.find((t) => t.id === activeTabId) || WORKSPACE_TABS[0];

  return (
    <div className="mt-6 sm:mt-2 w-full max-w-6xl mx-auto relative group">
      {/* Subtle Ambient Aura Backdrop */}
      <div
        aria-hidden="true"
        className="absolute -inset-2 sm:-inset-4 bg-gradient-to-r from-blue-500/20 via-cyan-400/20 to-indigo-500/20 dark:from-blue-600/25 dark:via-cyan-500/20 dark:to-indigo-600/25 blur-2xl rounded-[2.75rem] opacity-75 pointer-events-none"
      />

      {/* Adaptive Glass Frame */}
      <div className="p-2 sm:p-3 rounded-[2rem] sm:rounded-[2.5rem] bg-white/60 dark:bg-slate-900/55 backdrop-blur-xl border border-slate-200/80 dark:border-white/10 shadow-2xl shadow-blue-900/10 dark:shadow-blue-950/50 relative z-10">
        <div className="rounded-[1.5rem] sm:rounded-3xl overflow-hidden border border-slate-200/90 dark:border-slate-800/90 bg-[#FCFDFE] dark:bg-[#060C1A] text-left">
          {/* Top Workspace Chrome Bar */}
          <div className="px-4 sm:px-6 py-3.5 border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-50/80 dark:bg-slate-900/70 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
              </div>
              <div className="h-4 w-px bg-slate-200 dark:bg-slate-700 hidden sm:block" />
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-md bg-white border border-slate-200/70 p-0.5 overflow-hidden shrink-0">
                  <Image
                    src="/images/brand/zx-icon.webp"
                    alt="ZENIVIXON"
                    width={20}
                    height={20}
                    className="object-contain w-full h-full"
                  />
                </div>
                <span className="text-xs font-mono font-semibold text-slate-600 dark:text-slate-300">
                  zenivixon.ai // enterprise-control-plane
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/70 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Production Ready
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/70 text-[11px] font-semibold text-blue-700 dark:text-blue-300">
                <Lock className="w-3 h-3" />
                Zero-Trust Sandbox
              </span>
            </div>
          </div>

          {/* Main Bento Grid */}
          <div className="p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
            {/* Left 7 Cols: Interactive Execution Preview */}
            <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#0B1222] border border-slate-200/90 dark:border-slate-800 p-4 sm:p-5 flex flex-col justify-between space-y-4 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Platform capabilities preview">
                  {WORKSPACE_TABS.map((tab) => {
                    const active = tab.id === activeTab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveTabId(tab.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-heading font-semibold transition-all cursor-pointer ${
                          active
                            ? "bg-blue-600 text-white shadow-sm shadow-blue-600/25"
                            : "bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800"
                        }`}
                      >
                        {tab.icon}
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
                <span className="text-[11px] font-mono font-semibold text-cyan-700 dark:text-cyan-400">
                  {activeTab.badge}
                </span>
              </div>

              {/* Input Payload Box */}
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 space-y-1">
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                  {activeTab.inputLabel}
                </div>
                <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
                  {activeTab.inputText}
                </p>
              </div>

              {/* Deterministic Execution Steps */}
              <div className="space-y-2">
                {activeTab.steps.map((step, idx) => (
                  <div
                    key={step.title}
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-slate-50/70 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800/80"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-mono text-[10px] font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                        {step.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                        {step.latency}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/70">
                        <CheckCircle2 className="w-2.5 h-2.5" />
                        {step.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer Outcome */}
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs">
                <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5" />
                  {activeTab.resultMetric}
                </span>
                <Link
                  href="#live-agent-simulator"
                  className="inline-flex items-center gap-1 font-heading font-bold text-blue-600 dark:text-blue-400 hover:underline"
                >
                  <span>Try Full Simulator</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right 5 Cols: Executive Architecture Metrics & Stack */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              {/* Top: 4 Engineering KPI Tiles */}
              <div className="grid grid-cols-2 gap-3 flex-1">
                <div className="p-4 rounded-2xl bg-white dark:bg-[#0B1222] border border-slate-200/90 dark:border-slate-800 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
                    <span className="text-[11px] font-heading font-semibold uppercase tracking-wider">Pilot Delivery</span>
                    <Clock className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="mt-2">
                    <div className="text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-white font-heading">
                      7 Days
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      Live workflow sprint
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white dark:bg-[#0B1222] border border-slate-200/90 dark:border-slate-800 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
                    <span className="text-[11px] font-heading font-semibold uppercase tracking-wider">Validation</span>
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div className="mt-2">
                    <div className="text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-white font-heading">
                      99.8%
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      Pydantic schema guard
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white dark:bg-[#0B1222] border border-slate-200/90 dark:border-slate-800 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
                    <span className="text-[11px] font-heading font-semibold uppercase tracking-wider">Avg. Latency</span>
                    <Zap className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                  </div>
                  <div className="mt-2">
                    <div className="text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-white font-heading">
                      &lt; 1.2s
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      Streaming tool calls
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white dark:bg-[#0B1222] border border-slate-200/90 dark:border-slate-800 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
                    <span className="text-[11px] font-heading font-semibold uppercase tracking-wider">Ownership</span>
                    <Layers className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div className="mt-2">
                    <div className="text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-white font-heading">
                      100% IP
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      Zero vendor lock-in
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom: Production Stack Bar (Adaptive Light/Dark) */}
              <div className="p-4 rounded-2xl bg-slate-50/95 dark:bg-gradient-to-br dark:from-slate-900 dark:to-[#0B132B] text-[#0F172A] dark:text-white border border-slate-200/90 dark:border-slate-800 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-blue-700 dark:text-cyan-300 font-semibold">
                    Integrates With Your Existing Stack
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">API-First</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {["Next.js 16", "LangGraph", "Qdrant RAG", "FastAPI", "n8n", "HubSpot / ERP", "PostgreSQL"].map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-md bg-white dark:bg-white/8 border border-slate-200 dark:border-white/10 text-[11px] font-mono text-slate-700 dark:text-slate-200 shadow-2xs dark:shadow-none"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
