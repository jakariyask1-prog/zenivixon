"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowRight, MessageSquare, Bot, Cpu, Network, Globe, ShieldCheck, Zap } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { AnimatedLogoText } from "@/components/ui/AnimatedLogoText";

import { MAIN_NAVIGATION } from "@/data/navigation";
import { COMPANY_INFO } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const solutionIcons: Record<string, React.ReactNode> = {
  "/solutions/ai-agents": <Bot className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
  "/solutions/ai-automation": <Cpu className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />,
  "/solutions/software-web-development": <Globe className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
  "/solutions/ai-integration": <Network className="w-5 h-5 text-purple-600 dark:text-purple-400" />,
};

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [solutionsDropdownOpen, setSolutionsDropdownOpen] = useState(false);
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setSolutionsDropdownOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const closeMenu = () => {
    setMobileMenuOpen(false);
    setSolutionsDropdownOpen(false);
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 w-full bg-white/80 dark:bg-[#020817]/80 backdrop-blur-md border-b border-slate-200/90 dark:border-slate-800/90 py-3.5 shadow-sm transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            href="/"
            onClick={closeMenu}
            className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg shrink-0"
          >
            <motion.div 
              initial={{ opacity: shouldReduceMotion ? 1 : 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="flex items-center justify-center w-9 h-9 rounded-xl bg-white border border-slate-200/80 dark:border-white/20 shadow-sm overflow-hidden transition-transform group-hover:scale-105 shrink-0"
            >
              <Image
                src="/images/brand/zx-icon.webp"
                alt="ZENIVIXON Logo"
                width={36}
                height={36}
                className="object-contain w-full h-full p-0.5"
                priority
              />
            </motion.div>
            <div className="py-1 -my-1 shrink-0">
              <AnimatedLogoText />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {MAIN_NAVIGATION.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if (item.children) {
                return (
                  <div
                    key={item.label}
                    className=""
                    onMouseEnter={() => setSolutionsDropdownOpen(true)}
                    onMouseLeave={() => setSolutionsDropdownOpen(false)}
                    onFocus={() => setSolutionsDropdownOpen(true)}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                        setSolutionsDropdownOpen(false);
                      }
                    }}
                  >
                    <Link
                      href={item.href}
                      prefetch={true}
                      onClick={() => setSolutionsDropdownOpen(false)}
                      aria-haspopup="true"
                      aria-expanded={solutionsDropdownOpen}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors ${
                        isActive
                          ? "text-blue-600 bg-blue-50 dark:bg-blue-900/30 dark:text-blue-400"
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800/50"
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          solutionsDropdownOpen ? "rotate-180 text-blue-600 dark:text-blue-400" : ""
                        }`}
                      />
                    </Link>

                    {/* Mega Menu */}
                    <div
                      className={`absolute top-[100%] left-0 right-0 z-50 transition-all duration-200 origin-top ${
                        solutionsDropdownOpen
                          ? "opacity-100 scale-y-100 translate-y-0 pointer-events-auto"
                          : "opacity-0 scale-y-95 -translate-y-1 pointer-events-none"
                      }`}
                    >
                      <div className="bg-white dark:bg-[#0b1120] border-t border-b border-slate-200 dark:border-slate-800 shadow-xl w-full max-h-[calc(100vh-5rem)] overflow-y-auto">
                        <div className="max-w-7xl mx-auto grid grid-cols-12">
                          
                          {/* Left: Services */}
                          <div className="col-span-12 lg:col-span-8 lg:border-r border-slate-200 dark:border-slate-800 px-6 sm:px-8 lg:px-10 py-6">
                            <div className="pb-3 mb-3 border-b border-slate-100 dark:border-slate-800/50">
                              <span className="text-[11px] uppercase tracking-widest text-slate-500 dark:text-slate-400 font-bold font-heading">Solutions &amp; Automations</span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                              {item.children.map((child) => (
                                <Link
                                  key={child.href}
                                  href={child.href}
                                  onClick={() => setSolutionsDropdownOpen(false)}
                                  className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group border border-transparent hover:border-slate-100 dark:hover:border-slate-700/50"
                                >
                                  <div className="p-3 shrink-0 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 group-hover:border-blue-200 dark:group-hover:border-blue-800 transition-colors">
                                    {solutionIcons[child.href]}
                                  </div>
                                  <div>
                                    <div className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors font-heading">
                                      {child.label}
                                    </div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                                      {child.description}
                                    </p>
                                  </div>
                                </Link>
                              ))}
                            </div>
                          </div>

                          {/* Right: Featured Content */}
                          <div className="col-span-12 lg:col-span-4 bg-slate-50/50 dark:bg-slate-900/20 px-6 sm:px-8 lg:px-10 py-6 flex flex-col">
                            <div className="pb-3 mb-3 border-b border-slate-100 dark:border-slate-800/50">
                              <span className="text-[11px] uppercase tracking-widest text-slate-500 dark:text-slate-400 font-bold font-heading">Featured Blueprint</span>
                            </div>
                            <Link
                              href="/start-a-project"
                              onClick={() => setSolutionsDropdownOpen(false)}
                              className="group block relative overflow-hidden rounded-xl border border-slate-800/80 aspect-[16/10] bg-gradient-to-br from-[#0B1120] via-[#0F172A] to-[#020817] p-4 mb-4 shadow-md"
                            >
                              <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-cyan-500/20 blur-2xl pointer-events-none group-hover:bg-cyan-400/30 transition-colors" />
                              <div className="relative z-10 h-full flex flex-col justify-between">
                                <div className="flex items-center justify-between">
                                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-[10px] font-mono font-bold uppercase tracking-wider">
                                    <Zap className="w-3 h-3" />
                                    7-Day Pilot Sprint
                                  </span>
                                  <div className="w-6 h-6 rounded-md bg-white p-0.5 shadow-xs overflow-hidden">
                                    <Image
                                      src="/images/brand/zx-icon.webp"
                                      alt="ZENIVIXON"
                                      width={24}
                                      height={24}
                                      className="object-contain w-full h-full"
                                    />
                                  </div>
                                </div>
                                <div className="space-y-1.5">
                                  <div className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                                    <span>Zero Lock-In &bull; Full IP Handover</span>
                                  </div>
                                  <div className="text-sm font-bold text-white font-heading leading-snug">
                                    Production AI Workflow in 7 Days
                                  </div>
                                </div>
                              </div>
                            </Link>
                            <div>
                              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-1">Start Your AI Journey</h3>
                              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-3">
                                Transform your business with custom AI solutions. Ship faster and scale without the overhead.
                              </p>
                              <Link 
                                href="/start-a-project" 
                                onClick={() => setSolutionsDropdownOpen(false)}
                                className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline underline-offset-4"
                              >
                                Launch 7-Day Pilot <ArrowRight className="w-3 h-3" />
                              </Link>
                            </div>
                          </div>

                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={true}
                  className={`px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors ${
                    isActive
                      ? "text-blue-600 bg-blue-50 dark:bg-blue-900/30 dark:text-blue-400"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800/50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              href={COMPANY_INFO.channels.whatsapp}
              external
              icon={<MessageSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />}
              iconPosition="left"
              className="text-slate-600 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400"
            >
              WhatsApp
            </Button>
            <Button
              variant="glowing"
              size="sm"
              href="/start-a-project"
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Start Your AI Project
            </Button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex lg:hidden items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`lg:hidden transition-all duration-300 ease-in-out ${
          mobileMenuOpen
            ? "max-h-[calc(100vh-4.5rem)] opacity-100 overflow-y-auto"
            : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <div className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#020817] px-6 pt-4 pb-6 mt-3 shadow-xl">
          <div className="space-y-1">
            {MAIN_NAVIGATION.map((item) => (
              <div key={item.label}>
                <Link
                  href={item.href}
                  prefetch={true}
                  onClick={closeMenu}
                  className={`block px-3 py-2.5 rounded-lg text-base font-semibold transition-colors ${
                    pathname === item.href
                      ? "text-blue-600 bg-blue-50 dark:bg-blue-900/30 dark:text-blue-400"
                      : "text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/50"
                  }`}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="pl-4 space-y-1 mt-1 border-l border-slate-200 dark:border-slate-800 ml-2">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={closeMenu}
                        className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                          pathname === child.href
                            ? "text-blue-600 dark:text-blue-400 font-semibold"
                            : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                        }`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="pt-4 mt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2.5">
            <Button
              variant="whatsapp"
              size="md"
              href={COMPANY_INFO.channels.whatsapp}
              external
              onClick={closeMenu}
              icon={<MessageSquare className="w-4 h-4" />}
              iconPosition="left"
              className="w-full justify-center"
            >
              Chat on WhatsApp
            </Button>
            <Button
              variant="glowing"
              size="md"
              href="/start-a-project"
              onClick={closeMenu}
              icon={<ArrowRight className="w-4 h-4" />}
              className="w-full justify-center"
            >
              Start Your AI Project
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
