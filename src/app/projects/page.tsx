import React from "react";
import { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProjectsCatalog } from "@/components/sections/ProjectsCatalog";
import { Button } from "@/components/ui/Button";
import { COMPANY_INFO } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Projects & Case Studies | Real-World AI Systems in Production",
  description:
    "Explore ZENIVIXON's portfolio of deployed AI agents, intelligent document extraction pipelines, and enterprise software integrations.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        badge="PORTFOLIO"
        title="Real Work. Working Systems."
        description="A closer look at the desktop software, web platforms, and workflow automations we have built."
        breadcrumbs={[{ label: "Projects" }]}
      />

      {/* 01. Production Projects Catalog */}
      <section className="py-10 sm:py-14 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProjectsCatalog />
        </div>
      </section>

      {/* 02. Bottom CTA */}
      <section className="py-14 sm:py-18 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#F7F9FC] dark:bg-[#0b1120] border border-slate-200 dark:border-slate-800 p-6 sm:p-10 md:p-14 text-center space-y-5 shadow-xs">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#0F172A] dark:text-white font-heading tracking-tight">
              Have a workflow you want to simplify?
            </h3>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
              Share what your team handles manually today. We will map out a practical plan and clear scope for building it.
            </p>
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 pt-2">
              <Button variant="primary" size="lg" href="/start-a-project" className="font-semibold text-xs sm:text-sm">
                Start Your AI Project
              </Button>
              <Button variant="whatsapp" size="lg" href={COMPANY_INFO.channels.whatsapp} external className="font-semibold text-xs sm:text-sm">
                Chat on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
