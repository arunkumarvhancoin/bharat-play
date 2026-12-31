/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Calendar, 
  MapPin, 
  ArrowRight, 
  ExternalLink,
  ChevronLeft, 
  ChevronRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getTodayISTDateString } from "../data/events";

interface NewsSlide {
  id: string;
  endDate?: string; // YYYY-MM-DD (auto-hides after this date in IST)
  tag: string;
  statusBadge: string;
  statusColor: string;
  headline: string;
  dates: string;
  venue: string;
  city: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  isExternalLink?: boolean;
  type: "instagram-image" | "collab-logos";
  // For Instagram Image
  imageSrc?: string;
  imageAlt?: string;
  imageCaption?: string;
  instagramUrl?: string;
  // For Collab Logos
  collabLogoLeft?: { name: string; src: string };
  collabLogoRight?: { name: string; src: string };
}

const NEWS_SLIDES: NewsSlide[] = [
  {
    id: "niua-mohua-national-award",
    tag: "NATIONAL AWARD",
    statusBadge: "NATIONAL AWARD · NIUA / MOHUA",
    statusColor: "bg-amber-50 text-amber-800 border-amber-300",
    headline: "Bharat Play's City Runners Receives National Award from NIUA / MoHUA",
    dates: "National Recognition",
    venue: "NIUA & Ministry of Housing and Urban Affairs",
    city: "India",
    description:
      "Bharat Play's flagship serious game City Runners received a National Award from NIUA / MoHUA, recognizing its impact in making urban governance, sustainability, and systems thinking playable.",
    ctaText: "Explore City Runners",
    ctaLink: "/games/city-runners",
    type: "instagram-image",
    imageSrc: "/news/award.jpeg",
    imageAlt: "Bharat Play City Runners National Award from NIUA and MoHUA",
    imageCaption: "City Runners receiving the National Award from NIUA / MoHUA",
  },
  {
    id: "youth-ambassador-sinchana",
    tag: "YOUTH AMBASSADOR",
    statusBadge: "1ST YOUTH AMBASSADOR",
    statusColor: "bg-orange-50 text-orange-700 border-orange-300",
    headline: "Meet Sinchana Santosh, Our 1st Youth Ambassador",
    dates: "Youth Leadership",
    venue: "Bharat Play Youth Network",
    city: "India",
    description:
      "Meet Sinchana Santosh, Bharat Play's 1st Youth Ambassador—championing purposeful play, youth leadership, and creative civic action for happier, more livable communities.",
    ctaText: "About Bharat Play",
    ctaLink: "/about",
    type: "instagram-image",
    imageSrc: "/news/sinchana.jfif",
    imageAlt: "Sinchana Santosh, Bharat Play's 1st Youth Ambassador",
    imageCaption: "Sinchana Santosh — Bharat Play's 1st Youth Ambassador",
  },
  {
    id: "iowa-state-university-delegation",
    tag: "GLOBAL COLLABORATION",
    statusBadge: "COMING UP IN JAN '27",
    statusColor: "bg-sky-50 text-sky-800 border-sky-300",
    headline: "Hosting Iowa State University Delegation in Chennai",
    dates: "January 2027",
    venue: "Play-Based Experiential Learning Program",
    city: "Chennai",
    description:
      "(Coming Up in Jan '27) Bharat Play is hosting a delegation from Iowa State University in Chennai, curating a Play-based Experiential Learning Program on the theme of \"Smart and Sustainable Indian Cities\".",
    ctaText: "Explore Programs",
    ctaLink: "/programs",
    type: "instagram-image",
    imageSrc: "/news/lowauni.jpeg",
    imageAlt: "Iowa State University delegation in Chennai with Bharat Play",
    imageCaption: "Curating a Play-based Experiential Learning Program on \"Smart and Sustainable Indian Cities\" (Jan '27)",
  },
  {
    id: "games-for-change-india-partner",
    tag: "OFFICIAL PARTNER",
    statusBadge: "CONCLUDED · NOV '26",
    statusColor: "bg-emerald-50 text-emerald-700 border-emerald-300",
    headline: "Proud Official Partner of Games for Change India Festival",
    dates: "November 2026",
    venue: "Games for Change India Festival",
    city: "India",
    description:
      "Bharat Play is a Proud Official Partner of the Games for Change India Festival that concluded in Nov '26, advancing serious games for social impact, climate action, and civic resilience.",
    ctaText: "View Events",
    ctaLink: "/events",
    type: "instagram-image",
    imageSrc: "/news/g4c.webp",
    imageAlt: "Bharat Play Official Partner of Games for Change India Festival",
    imageCaption: "Official Partner — Games for Change India Festival (Nov '26)",
  },
  {
    id: "bengaluru-tabletop-convention",
    tag: "CONVENTION SHOWCASE",
    statusBadge: "BENGALURU",
    statusColor: "bg-orange-50 text-orange-700 border-orange-300",
    headline: "City Runners Experience at India's Largest Tabletop Game Convention",
    dates: "Tabletop Convention",
    venue: "India's Largest Tabletop Game Convention",
    city: "Bengaluru",
    description:
      "Bharat Play brought the City Runners game experience to India's Largest Tabletop Game Convention held in Bengaluru, engaging players in hands-on urban strategy and collaborative play.",
    ctaText: "Explore City Runners",
    ctaLink: "/games/city-runners",
    type: "instagram-image",
    imageSrc: "/news/tabletop.png",
    imageAlt: "Bharat Play City Runners at India's Largest Tabletop Game Convention in Bengaluru",
    imageCaption: "City Runners Game Experience at India's Largest Tabletop Game Convention, Bengaluru",
  },
];

export default function NewsUpdatesRollingAd() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [todayIST, setTodayIST] = useState<string>("");

  useEffect(() => {
    setTodayIST(getTodayISTDateString());
  }, []);

  const activeSlides = NEWS_SLIDES.filter(
    (slide) => !todayIST || !slide.endDate || slide.endDate >= todayIST
  );

  // Auto-advance to the next news item every 5 seconds
  useEffect(() => {
    if (isPaused || activeSlides.length === 0) return;
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % activeSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused, activeIdx, activeSlides.length]);

  if (activeSlides.length === 0) return null;

  const currentSlide = activeSlides[activeIdx % activeSlides.length];

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + activeSlides.length) % activeSlides.length);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % activeSlides.length);
  };

  return (
    <section
      id="news-and-updates"
      aria-label="News and Updates"
      className="bg-[#FBFBFA] text-[#111827] border-y border-gray-200 py-6"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-[1400px] mx-auto w-full px-4 md:px-8">
        
        {/* ============================================================ */}
        {/* HEADER BAR: BADGE, 5-SEC PROGRESS BARS, PREV/NEXT            */}
        {/* ============================================================ */}
        <div className="flex items-center justify-between pb-3 mb-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-orange text-white font-mono text-xs font-bold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              NEWS &amp; UPDATES
            </span>
          </div>

          {/* 5-Second Indicators & Controls */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2" role="tablist">
              {activeSlides.map((slide, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={slide.id}
                    onClick={() => setActiveIdx(idx)}
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Jump to announcement ${idx + 1}`}
                    className={`relative h-2 rounded-full transition-all cursor-pointer ${
                      isActive ? "w-10 bg-gray-200 overflow-hidden" : "w-2.5 bg-gray-300 hover:bg-gray-400"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        key={`news-timer-${activeIdx}-${isPaused}`}
                        initial={{ width: "0%" }}
                        animate={{ width: isPaused ? "100%" : "100%" }}
                        transition={{ duration: isPaused ? 0 : 5, ease: "linear" }}
                        className="h-full bg-brand-orange"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Prev / Next buttons */}
            <div className="flex items-center gap-1.5 ml-2">
              <button
                onClick={handlePrev}
                aria-label="Previous announcement"
                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-700 hover:text-black hover:border-black transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next announcement"
                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-700 hover:text-black hover:border-black transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* ACTIVE NEWS ITEM (NO CARD PADDING, CLEAN NORMAL IMAGES)      */}
        {/* ============================================================ */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="w-full"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Big Headline, Description & CTAs (7 Cols) */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                {/* Meta pills: Status and Date */}
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-3">
                  <span className={`px-3 py-1 rounded-full font-mono text-xs font-bold uppercase tracking-wider border ${currentSlide.statusColor}`}>
                    {currentSlide.statusBadge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm text-gray-600">
                    <Calendar className="w-4 h-4 text-brand-orange" />
                    {currentSlide.dates}
                  </span>
                </div>

                {/* Big Headline */}
                <h3 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-[2.6rem] font-black text-brand-navy tracking-tight leading-[1.1] mb-3">
                  {currentSlide.headline}
                </h3>

                {/* Venue / City */}
                <div className="flex items-center gap-2 font-mono text-sm sm:text-base text-emerald-800 font-semibold mb-4">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-brand-orange shrink-0" />
                  <span>{currentSlide.venue}, {currentSlide.city}</span>
                </div>

                {/* Big Readable Narrative */}
                <p className="text-gray-700 text-base sm:text-lg md:text-xl leading-relaxed font-sans mb-6">
                  {currentSlide.description}
                </p>

                {/* Big Action CTA Button */}
                <div>
                  {currentSlide.isExternalLink ? (
                    <a
                      href={currentSlide.ctaLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 bg-brand-orange hover:bg-orange-600 text-white font-mono text-sm sm:text-base font-bold uppercase tracking-wider px-7 py-3.5 rounded-full shadow-sm hover:shadow-md transition-all group cursor-pointer"
                    >
                      <span>{currentSlide.ctaText}</span>
                      <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ) : (
                    <Link
                      href={currentSlide.ctaLink}
                      className="inline-flex items-center gap-2.5 bg-brand-orange hover:bg-orange-600 text-white font-mono text-sm sm:text-base font-bold uppercase tracking-wider px-7 py-3.5 rounded-full shadow-sm hover:shadow-md transition-all group cursor-pointer"
                    >
                      <span>{currentSlide.ctaText}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  )}
                </div>
              </div>

              {/* Right Column: Image with Caption (5 Cols) */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end w-full">
                {currentSlide.type === "instagram-image" && currentSlide.imageSrc && (
                  <figure className="w-full max-w-[420px]">
                    <div className="w-full aspect-square rounded-2xl overflow-hidden shadow-sm border border-gray-200/80 bg-white relative">
                      <img
                        src={currentSlide.imageSrc}
                        alt={currentSlide.imageAlt || currentSlide.headline}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {currentSlide.imageCaption && (
                      <figcaption className="mt-2.5 text-xs sm:text-sm font-medium text-slate-600 text-center lg:text-left leading-snug">
                        {currentSlide.imageCaption}
                      </figcaption>
                    )}
                  </figure>
                )}

                {currentSlide.type === "collab-logos" && (
                  /* Section 2 & 3: Normal Logos side-by-side with ✕ without card boxes or padding */
                  <Link
                    href={currentSlide.ctaLink}
                    aria-label={`Go to ${currentSlide.headline} booking page`}
                    className="flex items-center justify-center gap-5 sm:gap-8 w-full max-w-[460px] py-4 cursor-pointer hover:opacity-85 transition-opacity"
                  >
                    {/* Left Logo */}
                    <img
                      src={currentSlide.collabLogoLeft?.src}
                      alt={currentSlide.collabLogoLeft?.name || "Logo"}
                      className="h-20 sm:h-24 md:h-28 w-auto max-w-[180px] object-contain"
                    />

                    {/* Collaboration "✕" */}
                    <span className="font-display text-gray-400 font-black text-2xl sm:text-4xl select-none">
                      ✕
                    </span>

                    {/* Right Logo */}
                    <img
                      src={currentSlide.collabLogoRight?.src}
                      alt={currentSlide.collabLogoRight?.name || "Logo"}
                      className="h-20 sm:h-24 md:h-28 w-auto max-w-[180px] object-contain"
                    />
                  </Link>
                )}
              </div>

            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
