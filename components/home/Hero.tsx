"use client";

import ReferenceHero from "./ReferenceHero";
import Image from "next/image";
import React, { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Clock,
  ExternalLink,
  Play,
  Tv,
  X,
} from "lucide-react";

/* =========================================================
   YOUTUBE VIDEOS DATA
========================================================= */

const youtubeVideos = [
  {
    id: "vid-1",
    title: "Simmply Perfect Windows & Doors - Theme Song",
    duration: "03:55",
    embedId: "VNWaeyvvwCo",
    category: "Windows & Doors",
  },
  {
    id: "vid-2",
    title: "Customer Positive Feedback about Simmply Perfect Windows & Doors",
    duration: "00:13",
    embedId: "vLjkmSap5V4",
    category: "Customer Reviews",
  },
  {
    id: "vid-3",
    title:
      "For the Best and Most Promising Windows & Doors in Hyderabad - Choose Simmply Perfect Windows & Doors",
    duration: "00:13",
    embedId: "8lJYols0PDk",
    category: "Windows & Doors",
  },
];

/* =========================================================
   HERO COMPONENT
========================================================= */

export default function Hero() {
  const [activeEmbedId, setActiveEmbedId] = useState<string | null>(null);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (activeEmbedId) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") setActiveEmbedId(null);
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleKeyDown);
      };
    }
    document.body.style.overflow = "";
  }, [activeEmbedId]);

  const getYouTubeThumbnail = useCallback((embedId: string) => {
    return `https://img.youtube.com/vi/${embedId}/maxresdefault.jpg`;
  }, []);

  return (
    <>
      <ReferenceHero />

      {/* =========================================================
          MEDIA & BROADCAST HUB
      ========================================================= */}
      <section
        aria-labelledby="media-heading"
        className="relative z-10 border-t border-slate-100 bg-[#FAFBFD] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* HEADER */}
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200/70 pb-8 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#0A2E6F]">
                <Tv size={14} />
                Media & Broadcast Hub
              </span>
              <h2
                id="media-heading"
                className="mt-2 text-2xl font-black tracking-tight text-[#0A1A35] sm:text-3xl md:text-4xl"
              >
                Featured Video Presentations
              </h2>
            </div>

            <p className="max-w-md text-xs sm:text-sm leading-relaxed text-slate-500">
              Explore dynamic product overviews, customer stories, Windows &
              Doors presentations, design walkthroughs, and media stories
              produced directly by Simmply Perfect Group.
            </p>
          </div>

          {/* MEDIA GRID */}
          <div className="mt-8 sm:mt-12 grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
            {/* FEATURED VIDEO */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-sm lg:col-span-7">
              <div
                onClick={() => setActiveEmbedId(youtubeVideos[0].embedId)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setActiveEmbedId(youtubeVideos[0].embedId);
                  }
                }}
                aria-label={`Play ${youtubeVideos[0].title}`}
                className="relative aspect-video w-full cursor-pointer overflow-hidden rounded-xl bg-slate-900"
              >
                <Image
                  src={getYouTubeThumbnail(youtubeVideos[0].embedId)}
                  alt={youtubeVideos[0].title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                  priority={false}
                />
                <div className="absolute inset-0 bg-slate-950/20 transition-colors duration-300 group-hover:bg-slate-950/40" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-white/95 text-[#0A2E6F] shadow-xl"
                  >
                    <Play size={22} className="ml-1 fill-current" />
                  </motion.div>
                </div>

                <span className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 flex items-center gap-1 rounded-md bg-slate-900/80 px-2.5 py-1 text-[10px] sm:text-[11px] font-bold text-white backdrop-blur-md">
                  <Clock size={10} />
                  {youtubeVideos[0].duration}
                </span>
              </div>

              <div className="mt-4 sm:mt-5">
                <span className="rounded-md bg-blue-50 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-[#0A2E6F]">
                  {youtubeVideos[0].category}
                </span>
                <h3 className="mt-2.5 text-lg sm:text-xl font-extrabold leading-snug tracking-tight text-[#0A1A35] transition-colors duration-200 group-hover:text-[#0A2E6F]">
                  {youtubeVideos[0].title}
                </h3>
              </div>
            </div>

            {/* RIGHT SIDE VIDEO LIST & CTA */}
            <div className="flex flex-col gap-4 lg:col-span-5">
              {youtubeVideos.slice(1).map((video) => (
                <div
                  key={video.id}
                  onClick={() => setActiveEmbedId(video.embedId)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setActiveEmbedId(video.embedId);
                    }
                  }}
                  aria-label={`Play ${video.title}`}
                  className="group flex cursor-pointer items-center gap-3.5 sm:gap-4 rounded-2xl border border-slate-200/80 bg-white p-3 sm:p-4 transition-all duration-300 hover:border-[#0A2E6F]/30 hover:shadow-md"
                >
                  <div className="relative aspect-video w-28 sm:w-36 shrink-0 overflow-hidden rounded-xl bg-slate-900">
                    <Image
                      src={getYouTubeThumbnail(video.embedId)}
                      alt={video.title}
                      fill
                      sizes="(max-width: 640px) 120px, 150px"
                      className="object-cover opacity-90 transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#0A2E6F] shadow-md">
                        <Play size={11} className="ml-0.5 fill-current" />
                      </div>
                    </div>
                  </div>

                  <div className="min-w-0">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                      {video.category}
                    </span>
                    <h4 className="mt-0.5 line-clamp-2 text-xs sm:text-sm font-bold leading-snug text-[#0A1A35] group-hover:text-[#0A2E6F] transition-colors">
                      {video.title}
                    </h4>
                    <p className="mt-1 flex items-center gap-1 text-[10px] sm:text-[11px] text-slate-400">
                      <Clock size={10} />
                      {video.duration} Mins
                    </p>
                  </div>
                </div>
              ))}

              {/* YOUTUBE CTA BOX */}
              <div className="flex min-h-[130px] flex-1 flex-col justify-between rounded-2xl bg-gradient-to-br from-slate-900 to-[#0A1A35] p-4 sm:p-5 text-white">
                <div>
                  <h4 className="text-sm sm:text-base font-extrabold">
                    Access Digital Streams
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-white/70">
                    Subscribe to our corporate channels for Windows & Doors
                    product releases, customer stories, and engineering insights.
                  </p>
                </div>

                <a
                  href="https://www.youtube.com/@SimmplyPerfectWindowsandDoors"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Simmply Perfect Windows and Doors YouTube channel"
                  className="mt-3 inline-flex items-center gap-1.5 self-start text-xs font-bold text-blue-400 transition-colors hover:text-blue-300"
                >
                  Visit Main YouTube Channel
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          ACCESSIBLE VIDEO MODAL
      ========================================================= */}
      <AnimatePresence>
        {activeEmbedId && (
          <div
            className="fixed inset-0 z-[600] flex items-center justify-center p-3 sm:p-6 md:p-10"
            role="dialog"
            aria-modal="true"
            aria-label="Simmply Perfect Group video player"
          >
            {/* BACKDROP */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveEmbedId(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            {/* MODAL WINDOW */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: "spring", duration: 0.35 }}
              className="relative aspect-video w-full max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-black shadow-[0_25px_70px_rgba(0,0,0,0.6)]"
            >
              <button
                type="button"
                onClick={() => setActiveEmbedId(null)}
                className="absolute right-3 top-3 z-20 rounded-full border border-white/20 bg-black/70 p-2 text-white transition-colors hover:bg-black"
                aria-label="Close video modal"
              >
                <X size={18} />
              </button>

              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeEmbedId}?autoplay=1&rel=0`}
                title="Simmply Perfect Group Video Presentation"
                className="h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
