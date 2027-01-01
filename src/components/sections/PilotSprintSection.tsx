"use client";

import React, { useState } from "react";
import { FreeAuditModal } from "@/components/ui/FreeAuditModal";
import { Button } from "@/components/ui/Button";
import {
  Zap,
  MessageSquare,
  RefreshCw,
  ArrowRight,
  Lock,
} from "lucide-react";

export function PilotSprintSection() {
  const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);
  return (
    <section
      id="pilot-sprint"
      className="py-16 md:py-24 border-t border-slate-200/80 dark:border-slate-800/80 bg-[#FCFDFE] dark:bg-[#060b18] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl p-8 sm:p-12 lg:p-14 bg-[#0F172A] dark:bg-[#0b1120] text-white border border-slate-800 shadow-lg max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-400 font-heading">
              7-Day Pilot Sprint
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-heading leading-tight">
              Test Our Engineering with a 7-Day Pilot Sprint
            </h2>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              We don&apos;t expect you to commit to long retainers with an agency you just discovered. See real, working AI automations deployed in your environment first.
            </p>
          </div>

          {/* 3 Pillars of the Pilot */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="p-6 rounded-xl bg-slate-800/50 border border-slate-700/80 space-y-4">
              <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center text-blue-400">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white font-heading">
                1. Shipped in 7 Days
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                We design, build, and deploy your first high-impact automated AI workflow or custom agent in under one week.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-slate-800/50 border border-slate-700/80 space-y-4">
              <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center text-blue-400">
                <MessageSquare className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white font-heading">
                2. Direct Engineer Access
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Collaborate directly with senior AI automation engineers. Zero account managers, zero bureaucratic delay.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-slate-800/50 border border-slate-700/80 space-y-4">
              <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center text-blue-400">
                <RefreshCw className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white font-heading">
                3. Performance Benchmarks
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                If the deployed automation doesn&apos;t meet your agreed velocity and accuracy benchmarks, you owe $0.
              </p>
            </div>
          </div>

          {/* Action Bar */}
          <div className="p-6 sm:p-8 rounded-xl bg-slate-900/70 border border-slate-700/80 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center sm:text-left">
              <div className="text-sm font-semibold text-white flex items-center justify-center sm:justify-start gap-2">
                <Lock className="w-4 h-4 text-blue-400" />
                No Long-Term Lock-in Required
              </div>
              <div className="text-xs text-slate-400">
                You own 100% of all generated code, workflows, and data pipelines.
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <Button
                variant="secondary"
                size="lg"
                href="/start-a-project"
                icon={<ArrowRight className="w-4 h-4" />}
                className="w-full sm:w-auto justify-center bg-white text-slate-900 hover:bg-slate-100 border-0 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
              >
                Claim Your 7-Day Pilot Sprint
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => setIsAuditModalOpen(true)}
                className="w-full sm:w-auto justify-center text-white border-slate-600 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                Request Video Audit First
              </Button>
            </div>
          </div>
        </div>
      </div>
      <FreeAuditModal isOpen={isAuditModalOpen} onClose={() => setIsAuditModalOpen(false)} />
    </section>
  );
}
