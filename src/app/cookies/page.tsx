import React from "react";
import { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { COMPANY_INFO } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: `Cookie Policy for ${COMPANY_INFO.formalName}.`,
};

export default function CookiePolicyPage() {
  return (
    <>
      <PageHeader
        badge="LEGAL"
        title="Cookie Policy"
        description={`Information regarding cookies and telemetry on the ${COMPANY_INFO.name} website.`}
        breadcrumbs={[{ label: "Cookie Policy" }]}
      />

      <div className="py-16 md:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
        <div className="pb-6 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
          <span>Entity: {COMPANY_INFO.formalName}</span>
          <span>Last Updated: January 2027</span>
        </div>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#0F172A] dark:text-white font-heading">
            1. What Are Cookies
          </h2>
          <p>
            Cookies are small text files placed on your device by websites you visit. {COMPANY_INFO.formalName} (&ldquo;{COMPANY_INFO.name}&rdquo;) uses strictly necessary cookies and privacy-conscious preferences to ensure reliable site navigation, preserve your light/dark theme selection, and evaluate overall platform performance.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#0F172A] dark:text-white font-heading">
            2. Categories of Cookies We Use
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-[#0F172A] dark:text-white">Essential &amp; Preference Cookies:</strong> Required for core functionality such as theme persistence (light/dark mode), security headers, and interactive form state across our site.
            </li>
            <li>
              <strong className="text-[#0F172A] dark:text-white">Anonymous Performance Telemetry:</strong> Aggregated, privacy-compliant metrics used solely to monitor page load speed and reliability across international regions (US, UK, EU, Canada, and Australia) without cross-site ad tracking.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#0F172A] dark:text-white font-heading">
            3. Managing &amp; Disabling Cookies
          </h2>
          <p>
            You can inspect, block, or delete cookies at any time through your browser settings (Chrome, Safari, Firefox, or Edge). Disabling essential preference cookies may reset your chosen theme mode, though core informational pages remain accessible.
          </p>
        </section>

        <section className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <h2 className="text-xl font-bold text-[#0F172A] dark:text-white font-heading">
            4. Contact Regarding Privacy &amp; Cookies
          </h2>
          <p>
            For questions regarding our Cookie Policy or enterprise data handling standards, please contact {COMPANY_INFO.formalName} at{" "}
            <a
              href={`mailto:${COMPANY_INFO.channels.email}`}
              className="text-blue-600 dark:text-blue-400 hover:underline font-semibold"
            >
              {COMPANY_INFO.channels.email}
            </a>
            .
          </p>
        </section>
      </div>
    </>
  );
}
