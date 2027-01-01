"use client";
import Image from "next/image";
import { ArrowRight, Cpu, CheckCircle2, ArrowUpRight, Globe, Headphones } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 bg-[#FCFDFE] dark:bg-[#020817] border-b border-slate-200/80 dark:border-slate-800/80 bg-[radial-gradient(ellipse_75%_45%_at_50%_-15%,rgba(37,99,235,0.06),transparent)] dark:bg-[radial-gradient(ellipse_75%_45%_at_50%_-15%,rgba(37,99,235,0.12),transparent)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-6">
          <p className="hero-reveal-0 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-blue-400 font-heading">
            AI Engineering &amp; Automation Studio
          </p>

          <h1 className="hero-reveal-1 text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0F172A] dark:text-white tracking-tight leading-[1.12] font-heading">
            Automate Your Business. Engage Customers 24/7.{" "}
            <br className="hidden sm:block" />
            <span className="text-blue-600 dark:text-blue-400">Scale with AI.</span>
          </h1>

          <p className="hero-reveal-2 text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed font-normal mx-auto">
            ZENIVIXON builds high-performance{" "}
            <strong className="text-[#0F172A] dark:text-slate-200 font-semibold">modern web applications</strong>,{" "}
            <strong className="text-[#0F172A] dark:text-slate-200 font-semibold">intelligent workflow automations</strong>,{" "}
            <strong className="text-[#0F172A] dark:text-slate-200 font-semibold">24/7 AI customer support agents</strong>, and custom integrations that connect directly into your existing business software.
          </p>

          <div className="hero-reveal-3 pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto">
            <Button
              variant="primary"
              size="lg"
              href="/start-a-project"
              icon={<ArrowRight className="w-4 h-4" />}
              className="w-full sm:w-auto text-base px-8 py-3.5"
            >
              Start Your AI Project
            </Button>
            <Button
              variant="secondary"
              size="lg"
              href="/solutions"
              icon={<ArrowUpRight className="w-4 h-4" />}
              className="w-full sm:w-auto text-base px-7 py-3.5"
            >
              Explore Solutions
            </Button>
          </div>

          <div className="hero-reveal-4 pt-4 flex flex-wrap items-center justify-center gap-y-3 gap-x-6 text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
              <span>Modern Web &amp; App Development</span>
            </div>
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
              <span>AI Workflow Automation</span>
            </div>
            <div className="flex items-center gap-2">
              <Headphones className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
              <span>24/7 AI Customer Support</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
              <span>Existing System Integration</span>
            </div>
          </div>
        </div>

        {/* Crisp Static Studio Showcase Frame */}
        <div className="mt-14 sm:mt-18 w-full max-w-6xl mx-auto">
          <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0b1120] p-1.5 sm:p-2 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.16)] dark:shadow-[0_20px_60px_-20px_rgba(0,0,0,0.55)]">
            <div className="rounded-xl overflow-hidden border border-slate-200/70 dark:border-slate-800/70 bg-slate-100 dark:bg-slate-900">
              <Image
                src="/cover-photo.webp"
                alt="ZENIVIXON Platform Integration"
                width={1200}
                height={675}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1200px"
                className="w-full h-auto object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
