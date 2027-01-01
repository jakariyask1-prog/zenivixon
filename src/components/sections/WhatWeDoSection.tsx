import React from "react";
import Link from "next/link";
import { ArrowRight, RefreshCw, Unplug, Headphones, Globe, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { StaggerContainer, StaggerItem } from "@/components/ui/StaggerContainer";

const pathways = [
  {
    problem: "Customer Support Delays",
    problemDesc: "High inquiry volumes, delayed response times, and repetitive tier-1 customer tickets straining your support team.",
    solution: "AI Customer Support Agents",
    solutionDesc: "Autonomous, tool-using support agents resolving routine inquiries, querying records, and routing edge cases 24/7.",
    value: "24/7 Instant Resolution",
    valueDesc: "Sub-minute response times, zero missed inquiries, and automatic escalation to human staff.",
    icon: <Headphones className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
    link: "/solutions/ai-agents",
  },
  {
    problem: "Repetitive Manual Work",
    problemDesc: "Staff spends hours manually extracting document data, retyping invoices, processing spreadsheets, and updating CRMs.",
    solution: "AI Workflow Automation",
    solutionDesc: "Deterministic extraction pipelines, automated schema validations, and webhook-driven event workflows.",
    value: "Operational Efficiency",
    valueDesc: "Eliminates manual rekeying, reduces cycle time from hours to seconds, and cuts operational friction.",
    icon: <RefreshCw className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
    link: "/solutions/ai-automation",
  },
  {
    problem: "Legacy / Custom Web Needs",
    problemDesc: "Businesses need modern, responsive web applications, client portals, and SaaS interfaces with native AI capabilities.",
    solution: "Modern Web & AI Development",
    solutionDesc: "High-performance Next.js/React web applications, interactive dashboards, and custom embedded AI copilots.",
    value: "High-Performance Growth",
    valueDesc: "Fast web performance, accessible design, and reliable interactive user experiences.",
    icon: <Globe className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
    link: "/solutions/software-web-development",
  },
  {
    problem: "Disconnected Tech Stacks",
    problemDesc: "Valuable company data remains trapped across isolated databases, legacy software, and disparate cloud tools.",
    solution: "AI System Integration & RAG",
    solutionDesc: "Clean API adapters, custom vector retrieval (RAG) layers, and microservices connecting AI into existing tools.",
    value: "Unified Intelligence",
    valueDesc: "Connects your software ecosystem with zero platform disruption or expensive rip-and-replace.",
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
            AI for Real Business
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0F172A] dark:text-white tracking-tight font-heading leading-tight">
            Turn AI Into an Advantage.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
            We don&apos;t build AI for hype or novelty. We solve concrete operational bottlenecks by converting business challenges into practical, reliable, and automated AI web systems.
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
              Web Development + AI Automation + AI Customer Support + Custom Integration.
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Whether you need a full-scale AI-powered web platform, automated backend workflows, or 24/7 intelligent customer support agents—we deliver deterministic systems designed around your real operational needs.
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
