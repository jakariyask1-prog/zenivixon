"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Play, Pause, Volume2, VolumeX, Maximize2, Bot, Cpu, Globe, Network, ArrowRight, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { PROJECTS_DATA } from "@/data/projects";
import { getYoutubeEmbedUrl } from "@/lib/utils";

const features = [
  { icon: <Bot className="w-4 h-4 text-blue-600 dark:text-blue-400" />, text: "AI Agents & Autonomous Loops" },
  { icon: <Cpu className="w-4 h-4 text-blue-600 dark:text-blue-400" />, text: "Intelligent Workflow Automation" },
  { icon: <Globe className="w-4 h-4 text-blue-600 dark:text-blue-400" />, text: "Modern Web & SaaS Development" },
  { icon: <Network className="w-4 h-4 text-blue-600 dark:text-blue-400" />, text: "Enterprise Vector RAG & CRM Sync" },
];

export function VideoShowcaseSection() {
  const videoProjects = PROJECTS_DATA.filter((p) => p.featured && Boolean(p.videoUrl));
  const [selectedSlug, setSelectedSlug] = useState<string>(videoProjects[0]?.slug || "jakariya-ai-studio");
  
  const activeProject = videoProjects.find((p) => p.slug === selectedSlug) || videoProjects[0];
  const isDirectVideo = Boolean(activeProject?.videoUrl?.match(/\.(mp4|webm|ogg)$/i));

  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-15%" });
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isYoutubeLoaded, setIsYoutubeLoaded] = useState(false);

  // Play direct video when scrolled into view
  useEffect(() => {
    if (isDirectVideo) {
      const video = videoRef.current;
      if (!video) return;
      if (isInView && !hasInteracted) {
        video.play().then(() => setPlaying(true)).catch(() => {});
      }
    }
  }, [isInView, hasInteracted, isDirectVideo, selectedSlug]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    setHasInteracted(true);
    if (playing) {
      video.pause();
      setPlaying(false);
    } else {
      video.play();
      setPlaying(true);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  const openFullscreen = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.requestFullscreen) video.requestFullscreen();
  };

  return (
    <section
      id="demos"
      ref={sectionRef}
      className="py-16 md:py-24 border-t border-slate-200/80 dark:border-slate-800/80 bg-[#FCFDFE] dark:bg-[#020817] relative overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-10 md:mb-12"
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45, ease: [0.17, 0.55, 0.55, 1] }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-blue-400 font-heading mb-3">
            Live System Demonstrations
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0F172A] dark:text-white tracking-tight font-heading leading-tight mb-4">
            See ZENIVIXON In Action
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            Watch real-time live demonstrations of our deployed systems — explore our desktop AI workstations, enterprise web platforms, semantic RAG pipelines, and autonomous swarms operating in production.
          </p>
        </motion.div>

        {/* Project Selector Tab Bar */}
        <div
          className="flex items-center justify-start lg:justify-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none px-2"
          role="tablist"
          aria-label="Live Demo Projects"
        >
          {videoProjects.map((p, idx) => {
            const isSelected = p.slug === activeProject.slug;
            return (
              <button
                key={p.slug}
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setSelectedSlug(p.slug);
                  setHasInteracted(true);
                  setIsYoutubeLoaded(true);
                }}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold font-heading transition-colors shrink-0 flex items-center gap-2 cursor-pointer ${
                  isSelected
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                }`}
              >
                <span className="font-mono text-[11px] opacity-75">0{idx + 1}.</span>
                <span className="truncate max-w-[150px] sm:max-w-none">{p.title}</span>
              </button>
            );
          })}
        </div>

        {/* Video Player Main Container */}
        <div className="relative max-w-5xl mx-auto mb-8">
          <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-lg bg-slate-950 aspect-[16/9] group">
            
            {/* Top Badge Overlay */}
            <div className="absolute top-4 left-4 z-20 flex items-center gap-2 pointer-events-none">
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/85 border border-white/10 text-white text-xs font-semibold font-heading tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>System Demo</span>
              </div>
              <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-slate-900/80 border border-white/10 text-slate-200 text-xs font-medium">
                {activeProject.categoryLabel}
              </span>
            </div>

            {/* Video Player Display: Direct MP4 or YouTube Embed */}
            {isDirectVideo ? (
              <>
                <video
                  ref={videoRef}
                  key={activeProject.videoUrl}
                  src={activeProject.videoUrl}
                  poster={activeProject.image}
                  className="w-full h-full object-contain block"
                  muted={muted}
                  loop
                  playsInline
                  preload="metadata"
                />

                {/* Direct Video Overlay controls */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 sm:p-6 z-20">
                  <div className="flex items-center gap-3 w-full">
                    <button
                      onClick={togglePlay}
                      className="p-2.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/20 text-white transition-all cursor-pointer"
                      aria-label={playing ? "Pause" : "Play"}
                    >
                      {playing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                    </button>
                    <button
                      onClick={toggleMute}
                      className="p-2.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/20 text-white transition-all cursor-pointer"
                      aria-label={muted ? "Unmute" : "Mute"}
                    >
                      {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                    </button>
                    <div className="flex-1" />
                    <button
                      onClick={openFullscreen}
                      className="p-2.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/20 text-white transition-all cursor-pointer"
                      aria-label="Fullscreen"
                    >
                      <Maximize2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Center play button (shows when paused) */}
                {!playing && (
                  <div
                    className="absolute inset-0 flex items-center justify-center cursor-pointer z-10"
                    onClick={togglePlay}
                  >
                    <div className="relative w-16 h-16 rounded-full bg-blue-600 hover:bg-blue-500 shadow-lg flex items-center justify-center transition-colors">
                      <Play className="w-7 h-7 text-white ml-1" fill="white" />
                    </div>
                  </div>
                )}
              </>
            ) : isYoutubeLoaded ? (
              <iframe
                key={activeProject.videoUrl}
                src={getYoutubeEmbedUrl(activeProject.videoUrl!, true)}
                title={`${activeProject.title} Live Demonstration`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
                className="w-full h-full border-0 block"
              />
            ) : (
              <div
                className="relative w-full h-full cursor-pointer group/yt"
                onClick={() => {
                  setIsYoutubeLoaded(true);
                  setHasInteracted(true);
                }}
              >
                <Image
                  src={activeProject.image}
                  alt={activeProject.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-cover object-top opacity-90 group-hover/yt:opacity-100 transition-opacity duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />

                {/* Center play button */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 z-10">
                  <div className="relative w-16 h-16 rounded-full bg-blue-600 hover:bg-blue-500 shadow-lg flex items-center justify-center transition-colors">
                    <Play className="w-7 h-7 text-white ml-1" fill="white" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold font-heading text-white px-4 py-1.5 rounded-full bg-slate-900/85 border border-white/10">
                    Click to Play Demonstration
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Active Project Info Card Below Video */}
          <div className="mt-4 p-5 rounded-2xl bg-white dark:bg-[#0b1120] border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="slate" size="sm" className="font-semibold text-[11px]">
                  {activeProject.categoryLabel}
                </Badge>
                {activeProject.status && (
                  <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    {activeProject.status}
                  </span>
                )}
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] dark:text-white font-heading">
                {activeProject.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                {activeProject.summary}
              </p>
            </div>

            <Link
              href={`/projects/${activeProject.slug}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shrink-0 self-start md:self-auto transition-colors"
            >
              <span>Explore Case Study</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Capabilities Strip */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          {features.map((f) => (
            <div
              key={f.text}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b1120] text-slate-700 dark:text-slate-300 text-xs font-semibold font-heading"
            >
              {f.icon}
              {f.text}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
