import React from "react";
import Link from "next/link";
import { ArrowRight, RefreshCw, Unplug, Headphones, Globe, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { StaggerContainer, StaggerItem } from "@/components/ui/StaggerContainer";

const pathways = [
  {
    problem: "Customer Support Delays",
    problemDesc: "High inquiry volumes, slow reply times, and repetitive tier-1 tickets taking over your team's day.",
    solution: "AI Customer Support Agents",
    solutionDesc: "Support assistants that look up records, answer common questions, and hand edge cases to your staff.",
    value: "Faster First Replies",
    valueDesc: "Consistent answers around the clock with clean escalation to a human teammate.",
    icon: <Headphones className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
    link: "/solutions/ai-agents",
  },
  {
    problem: "Repetitive Manual Work",
    problemDesc: "Staff spends hours pulling data from documents, retyping invoices, updating sheets, and syncing CRMs.",
    solution: "Workflow Automation",
    solutionDesc: "Document parsing pipelines, schema validation checks, and webhook automations that run in the background.",
    value: "Less Manual Entry",
    valueDesc: "Cuts repetitive copy-pasting and keeps records consistent across systems.",
    icon: <RefreshCw className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
    link: "/solutions/ai-automation",
  },
  {
    problem: "Legacy or Custom Web Needs",
    problemDesc: "You need fast, dependable web apps, client portals, or internal dashboards with practical AI features built in.",
    solution: "Web & Product Engineering",
    solutionDesc: "Next.js and React applications, dashboards, and embedded assistants designed for daily use.",
    value: "Built for Real Use",
    valueDesc: "Accessible layouts, quick page loads, and maintainable TypeScript codebases.",
    icon: <Globe className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
    link: "/solutions/software-web-development",
  },
  {
    problem: "Disconnected Tools",
    problemDesc: "Company knowledge stays scattered across databases, shared drives, legacy apps, and SaaS dashboards.",
    solution: "System Integration & RAG",
    solutionDesc: "API connectors, semantic search layers, and small backend services linked to what you already run.",
    value: "Works With Current Stack",
    valueDesc: "Connects existing tools without forcing a risky platform migration.",
    icon: <Unplug className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
    link: "/solutions/ai-integration",
  },
];

export function WhatWeDoSection() {
  return (
    <section className="py-16 md:py-24 bg-[#F7F9FC] dark:bg-[#070d1d] border-b border-slate-200/80 dark:border-slate-800/80 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3 mb-12 md:mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-blue-400 font-heading">
            What We Build
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0F172A] dark:text-white tracking-tight font-heading leading-tight">
            Turn AI Into an Advantage.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
            Every project begins with a concrete bottleneck, turning manual work into dependable web software and automated workflows.
          </p>
        </div>

        {/* 4 Problem-to-Value Pathways Matrix */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 md:mb-14">
          {pathways.map((item, idx) => (
            <StaggerItem key={idx}>
              <div
                className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#0b1120] border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between h-full group premium-card-hover"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center">
                      {item.icon}
                    </div>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400 font-medium tracking-wider">
                      0{idx + 1}
                    </span>
                  </div>

                  <div>
                    <div className="text-xs font-heading text-slate-500 dark:text-slate-400 uppercase font-semibold tracking-wider">
                      Problem
                    </div>
                    <h3 className="text-lg font-bold text-[#0F172A] dark:text-white font-heading mt-1">
                      {item.problem}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      {item.problemDesc}
                    </p>
                  </div>

                  <div className="h-px bg-slate-100 dark:bg-slate-800" />

                  <div>
                    <div className="text-xs font-heading text-blue-600 dark:text-blue-400 uppercase font-semibold tracking-wider">
                      Solution
                    </div>
                    <div className="text-base font-bold text-[#0F172A] dark:text-white font-heading mt-1">
                      {item.solution}
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                      {item.solutionDesc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400 font-heading">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>{item.value}</span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                      {item.valueDesc}
                    </p>
                  </div>
                </div>

                <div className="pt-5 mt-4 border-t border-slate-100 dark:border-slate-800">
                  <Link
                    href={item.link}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                  >
                    <span>Explore {item.solution}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Primary Focus Callout */}
        <div className="rounded-2xl bg-white dark:bg-[#0b1120] border border-slate-200 dark:border-slate-800 p-8 md:p-10 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-heading font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-[0.14em]">
              Core Services &bull; Practical Execution
            </p>
            <h4 className="text-xl font-bold text-[#0F172A] dark:text-white font-heading">
              Web Development, Workflow Automation, Support Agents &amp; Integrations.
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              From full-stack client portals to backend document pipelines and customer support assistants, we build systems shaped around how your team actually works.
            </p>
          </div>
          <Button
            variant="primary"
            size="md"
            href="/start-a-project"
            icon={<ArrowRight className="w-4 h-4" />}
            className="shrink-0"
          >
            Start Your AI Project
          </Button>
        </div>
      </div>
    </section>
  );
}
