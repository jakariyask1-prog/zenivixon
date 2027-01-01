import React from "react";
import {
  Target,
  Wrench,
  Sliders,
  MessageCircle,
  Zap,
  ShieldCheck,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { StaggerContainer, StaggerItem } from "@/components/ui/StaggerContainer";

const comparisonData = [
  {
    feature: "Team & Communication",
    legacy: "Account managers & outsourced junior devs",
    zenivixon: "Direct access to Senior AI Architects & Engineers",
  },
  {
    feature: "Time to First Working MVP",
    legacy: "3 to 6 months of corporate bureaucracy",
    zenivixon: "7-day focused pilot sprint",
  },
  {
    feature: "Risk & Commitment",
    legacy: "$30k–$60k locked upfront contracts",
    zenivixon: "7-Day Pilot",
  },
  {
    feature: "AI Architecture Safety",
    legacy: "Generic chat wrappers that hallucinate",
    zenivixon: "Deterministic guardrails & schema validation",
  },
  {
    feature: "Software Stack Integration",
    legacy: "Costly 'rip-and-replace' migrations",
    zenivixon: "Zero lock-in; plugs into your existing tools",
  },
  {
    feature: "Pricing Model",
    legacy: "Bloated hourly billing & change fees",
    zenivixon: "Clear, transparent milestone-based pricing",
  },
];

const reasons = [
  {
    title: "Direct Engineer Access",
    badge: "NO MIDDLEMEN",
    icon: <MessageCircle className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
    description:
      "You collaborate directly with the AI architects and senior engineers building your system. No non-technical account managers, no communication bottlenecks, and zero outsourcing.",
  },
  {
    title: "7-Day Pilot",
    badge: "EVALUATION PILOT",
    icon: <ShieldCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
    description:
      "Start with a focused pilot before committing to a larger implementation. We deploy a working proof-of-concept on your actual workflow in 7 days.",
  },
  {
    title: "Rapid Production Delivery",
    badge: "FAST EXECUTION",
    icon: <Zap className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
    description:
      "Using clean modular architectures and disciplined engineering pipelines, we deliver production-ready systems in weeks rather than months of planning overhead.",
  },
  {
    title: "Grounded & Validated AI",
    badge: "DETERMINISTIC",
    icon: <Wrench className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
    description:
      "We don't build toys or naive wrappers. We engineer deterministic systems with strict Pydantic schemas, isolated sandboxes, and human-in-the-loop escalation paths for mission-critical reliability.",
  },
  {
    title: "Works With Your Existing Stack",
    badge: "NO MIGRATIONS",
    icon: <Sliders className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
    description:
      "No costly platform replacements. Our lightweight API adapters seamlessly embed AI agents and automations directly into your current CRM, ERP, databases, and internal tools.",
  },
  {
    title: "Focused Problem-First Alignment",
    badge: "MEASURABLE ROI",
    icon: <Target className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
    description:
      "Every line of code is tied to a measurable business outcome—reclaiming staff hours, eliminating processing errors, and accelerating response turnaround.",
  },
];

export function WhyZenivixonSection() {
  return (
    <section className="py-16 md:py-24 border-t border-slate-200/80 dark:border-slate-800/80 bg-[#F7F9FC] dark:bg-[#070d1d] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 sm:space-y-16">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-blue-400 font-heading">
            The ZENIVIXON Advantage
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0F172A] dark:text-white tracking-tight font-heading leading-tight">
            Why Forward-Thinking Businesses Choose Us Over Legacy Agencies.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
            Large traditional agencies carry massive overhead, bloated retainers, and layers of corporate bureaucracy. ZENIVIXON gives you an agile, focused AI engineering team that executes with speed and precision.
          </p>
        </div>

        {/* Comparison Matrix */}
        <div className="rounded-2xl bg-white dark:bg-[#0b1120] border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
          <div className="p-6 sm:p-8 bg-slate-50/70 dark:bg-slate-900/60 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold font-heading uppercase tracking-[0.14em] text-blue-600 dark:text-blue-400 mb-1">
                Side-by-Side Comparison
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-white font-heading">
                Traditional Agencies vs. ZENIVIXON
              </h3>
            </div>
            <span className="text-xs font-heading font-semibold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 w-fit">
              Transparent Execution
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-xs uppercase tracking-wider font-heading text-slate-500 dark:text-slate-400 bg-slate-50/40 dark:bg-slate-900/40">
                  <th className="py-4 px-6 font-bold">Key Consideration</th>
                  <th className="py-4 px-6 font-bold text-slate-600 dark:text-slate-400">
                    Traditional Big Agencies
                  </th>
                  <th className="py-4 px-6 font-bold text-blue-700 dark:text-blue-400 bg-blue-50/40 dark:bg-blue-950/20">
                    ZENIVIXON Technologies
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                {comparisonData.map((row, idx) => (
                  <tr
                    key={idx}
                    className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors"
                  >
                    <td className="py-4 px-6 font-semibold text-slate-800 dark:text-slate-200 font-heading">
                      {row.feature}
                    </td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-400">
                      <div className="flex items-center gap-2">
                        <XCircle className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0" />
                        <span>{row.legacy}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 font-medium text-slate-900 dark:text-white bg-blue-50/25 dark:bg-blue-950/10">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <span>{row.zenivixon}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 6 Engineering Pillars */}
        <div className="space-y-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-[#0F172A] dark:text-white font-heading">
              Our 6 Core Engineering Pillars
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Why fast-growing companies trust ZENIVIXON with mission-critical systems.
            </p>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reasons.map((item, idx) => (
              <StaggerItem key={idx}>
                <div
                  className="p-7 rounded-2xl bg-white dark:bg-[#0b1120] border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between h-full premium-card-hover"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center">
                        {item.icon}
                      </div>
                      <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                        {item.badge}
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-[#0F172A] dark:text-white font-heading">
                      {item.title}
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
