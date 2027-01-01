import React from "react";
import { COMPANY_INFO } from "@/lib/constants";
import { ArrowRight, LifeBuoy } from "lucide-react";

export function SupportPortalBanner() {
  const supportUrl = COMPANY_INFO.channels.supportPortal || "https://support.zenivixon.com";

  return (
    <div className="rounded-2xl bg-white dark:bg-[#0b1120] border border-slate-200 dark:border-slate-800 p-8 sm:p-12 text-center shadow-xs transition-colors duration-300">
      <div className="max-w-2xl mx-auto space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-blue-400 font-heading">
          Technical Support Portal
        </p>

        <h3 className="text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white tracking-tight font-heading leading-snug">
          Need Urgent Technical Support or Want to Submit a Ticket?
        </h3>

        <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
          Get resolutions and track your active support tickets through our dedicated Support Portal.
        </p>

        <div className="pt-2">
          <a
            href={supportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm sm:text-base transition-colors"
          >
            <LifeBuoy className="w-4 h-4" />
            <span>Go to ZENIVIXON Support Portal</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
