"use client";
import Image from "next/image";
import { ArrowRight, Cpu, CheckCircle2, ArrowUpRight, Globe, Headphones, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
// Zero-lag CSS entrance animations applied
import { NeuralNetworkAnimation } from "@/components/ui/NeuralNetworkAnimation";
import { RotatingTextBanner } from "@/components/ui/RotatingTextBanner";
import { motion } from "framer-motion";
import { FluidAuroraBackground } from "@/components/ui/FluidAuroraBackground";
import { HeroPlatformShowcase } from "@/components/sections/HeroPlatformShowcase";

export function HeroSection() {
  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-transparent transition-colors duration-300">
      {/* 🚀 NEW: Premium Fluid Aurora Background */}
      <FluidAuroraBackground />

      {/* Background Subtle Depth Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_10%,#000_70%,transparent_100%)] opacity-40 pointer-events-none z-0" />

      {/* Premium Neural Network Background Animation */}
      <NeuralNetworkAnimation />

      {/* Full Width Marquee Ticker */}
      <div className="relative z-10 w-full mb-6">
        <RotatingTextBanner />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-6">
          <div className="hero-reveal-0">
            {/* Enhanced Premium Eyebrow Badge */}
            <div className="inline-flex items-center justify-center px-5 py-2 sm:px-6 sm:py-2.5 rounded-full bg-blue-50/90 dark:bg-blue-950/40 border border-blue-200/90 dark:border-blue-800/80 text-blue-800 dark:text-blue-300 shadow-sm shadow-blue-500/10 hover:border-blue-300 dark:hover:border-blue-700 transition-all">
              <span className="text-xs sm:text-sm font-bold uppercase tracking-widest font-heading">
                AI-FIRST TECHNOLOGY COMPANY
              </span>
            </div>
          </div>

          <div className="hero-reveal-1">
            {/* Locked Core Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0F172A] dark:text-white tracking-tight leading-[1.15] font-heading">
              Automate Your Business. Engage Customers 24/7. <br className="hidden sm:block" />
              <span className="text-gradient-animated">Scale with AI.</span>
            </h1>
          </div>

          <div className="hero-reveal-2">
            {/* Core Message / Subheadline */}
            <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed font-normal mx-auto">
              ZENIVIXON builds high-performance <strong>modern web applications</strong>, <strong>intelligent workflow automations</strong>, <strong>24/7 AI customer support agents</strong>, and custom integrations that connect seamlessly into your existing business software.
            </p>
          </div>

          <div className="hero-reveal-3">
            {/* Locked Conversion CTAs */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto">
              <Button
                variant="glowing"
                size="lg"
                href="/start-a-project"
                icon={<ArrowRight className="w-4 h-4" />}
                className="w-full sm:w-auto text-base px-8 py-4 shadow-lg shadow-blue-600/20 font-semibold"
              >
                Start Your AI Project
              </Button>
              <Button
                variant="secondary"
                size="lg"
                href="/solutions"
                icon={<ArrowUpRight className="w-4 h-4" />}
                className="w-full sm:w-auto text-base px-7 py-4 font-semibold"
              >
                Explore Solutions
              </Button>
            </div>
          </div>

          <div className="hero-reveal-4 space-y-4">
            {/* Trust & Focus Pillars */}
            <div className="pt-6 flex flex-wrap items-center justify-center gap-y-3 gap-x-6 text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <span>Modern Web &amp; App Development</span>
              </div>
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                <span>AI Workflow Automation</span>
              </div>
              <div className="flex items-center gap-2">
                <Headphones className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                <span>24/7 AI Customer Support</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Existing System Integration</span>
              </div>
            </div>

            {/* Enterprise Trust & Compliance Strip */}
            <div className="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 px-4 py-2 rounded-2xl sm:rounded-full bg-white/75 dark:bg-slate-900/65 backdrop-blur-md border border-slate-200/80 dark:border-slate-800/80 text-[11px] sm:text-xs font-medium text-slate-600 dark:text-slate-300 shadow-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-100">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                Enterprise Standards:
              </span>
              <span>GDPR-Ready Architecture</span>
              <span className="text-slate-300 dark:text-slate-700">&bull;</span>
              <span>Strict NDA &amp; Full IP Ownership</span>
              <span className="text-slate-300 dark:text-slate-700">&bull;</span>
              <span>Direct Senior Engineers</span>
              <span className="text-slate-300 dark:text-slate-700">&bull;</span>
              <span>US / UK / EU Overlap</span>
            </div>
          </div>
        </div>

        {/* Premium Cover Photo Section (Restored Floating + Aurora Glow, Harmonized Light/Dark Frame) */}
        <motion.div className="mt-10 sm:mt-14 w-full max-w-6xl mx-auto relative group">
          {/* Animated Glowing Aurora Backdrop */}
          <div className="absolute -inset-2 sm:-inset-4 bg-gradient-to-r from-blue-500/30 via-cyan-400/30 to-indigo-500/30 blur-2xl rounded-[3rem] opacity-70 animate-[glow_4s_ease-in-out_infinite_alternate] z-0" />

          {/* Levitating Glass Container */}
          <div className="p-2 sm:p-3 rounded-[2rem] sm:rounded-[2.5rem] bg-white/75 dark:bg-slate-900/75 backdrop-blur-xl border border-slate-200/90 dark:border-blue-400/20 shadow-2xl shadow-blue-900/15 dark:shadow-blue-950/60 relative z-10 animate-[float_6s_ease-in-out_infinite]">
            <div className="rounded-[1.5rem] sm:rounded-3xl overflow-hidden relative border border-slate-200/80 dark:border-slate-700/70 bg-white dark:bg-slate-950">
              {/* Soft adaptive vignette in dark mode so bright poster tones blend smoothly into dark canvas */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-20" />
              <div className="hidden dark:block absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_58%,rgba(2,8,23,0.42)_100%)] pointer-events-none z-10" />
              <Image
                src="/cover-photo.webp"
                alt="ZENIVIXON Platform Integration"
                width={1200}
                height={675}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1200px"
                className="w-full h-auto object-cover img-hover-effect dark:brightness-[0.93] dark:contrast-[1.03] transform group-hover:scale-[1.02] transition-all duration-700 ease-out cursor-pointer"
                priority
              />
            </div>
          </div>
        </motion.div>

        {/* Visual Bridge Connector from Cover Visual to Live Control Plane */}
        <div aria-hidden="true" className="hidden sm:flex flex-col items-center my-2 relative z-10">
          <div className="w-2 h-2 rounded-full bg-blue-500/70 dark:bg-cyan-400/80 shadow-[0_0_10px_rgba(6,182,212,0.65)]" />
          <div className="w-px h-8 bg-gradient-to-b from-blue-500/60 via-cyan-400/50 to-indigo-500/60" />
          <div className="w-1.5 h-1.5 rounded-full bg-indigo-500/70 dark:bg-blue-400/80" />
        </div>

        {/* Adaptive Interactive Platform Showcase Below Cover Photo */}
        <HeroPlatformShowcase />
      </div>
    </section>
  );
}

