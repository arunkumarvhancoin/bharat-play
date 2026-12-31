/* eslint-disable @next/next/no-img-element */
"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Clock, MapPin, Calendar as CalendarIcon } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { getUpcomingEvents, getTodayISTDateString, ScheduledEvent } from "../data/events";

function getHeroDateParts(dateStr: string) {
  const match = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return { month: "SOON", date: "--", day: "TBD" };
  const d = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  return {
    month: d.toLocaleString("en-US", { month: "short", timeZone: "UTC" }).toUpperCase(),
    date: match[3],
    day: d.toLocaleString("en-US", { weekday: "short", timeZone: "UTC" }).toUpperCase(),
  };
}

export default function FeaturedEventHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  // Auto-transition every 8 seconds (pauses on hover)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % 3);
    }, 8000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const goToSlide = (index: number) => {
    setActiveIndex((index + 3) % 3);
  };

  const openCalendar = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-events-calendar"));
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goToSlide(activeIndex + 1);
      else goToSlide(activeIndex - 1);
    }
    touchStartX.current = null;
  };

  const [todayIST, setTodayIST] = useState<string>("");

  useEffect(() => {
    setTodayIST(getTodayISTDateString());
  }, []);

  const upcomingEvents = getUpcomingEvents(todayIST);
  const featuredEvent: ScheduledEvent | undefined = upcomingEvents[0];
  const heroDate = featuredEvent ? getHeroDateParts(featuredEvent.date) : null;

  const INSTITUTIONS = [
    {
      name: "Cambridge University",
      logo: "/logos/cambridge.svg",
      heightClass: "h-8 sm:h-9",
    },
    {
      name: "IIT Madras",
      logo: "/logos/iitm.png",
      heightClass: "h-8 sm:h-9",
      hasWhiteBox: true,
    },
    {
      name: "IIT Bombay",
      logo: "/logos/iitb.png",
      heightClass: "h-8 sm:h-9",
    },
    // Row 2 (Enlarged)
    {
      name: "Newcastle University",
      logo: "/logos/newcastle_crest.png",
      heightClass: "h-11 sm:h-14",
    },
    {
      name: "IIT Delhi",
      logo: "/logos/iitd.png",
      heightClass: "h-12 sm:h-16",
    },
    {
      name: "FLAME University",
      logo: "/logos/flame.svg",
      heightClass: "h-10 sm:h-13",
    },
    // Row 3
    // Row 3
    {
      name: "Janaagraha",
      logo: "/logos/janaagraha.svg",
      heightClass: "h-7 sm:h-8",
    },
    {
      name: "CCE Finland",
      logo: "/logos/cce_finland.png",
      heightClass: "h-10 sm:h-13",
    },
    {
      name: "European Energy Network",
      logo: "/logos/enr.png",
      heightClass: "h-12 sm:h-15",
    },
  ];

  const slides = [
    { num: "01", label: "CITY RUNNERS" },
    { num: "02", label: "BHARAT PLAY" },
    { num: "03", label: "RECOGNITION" },
  ];

  return (
    <section
      className="relative min-h-[100dvh] w-full overflow-x-hidden bg-gradient-to-b from-[#0B1728] via-[#0F223D] to-[#0B1A2E] text-white flex flex-col justify-between select-none"
      id="hero"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-label="Bharat Play Hero Showcase"
    >
      {/* ============================================================ */}
      {/* SUBTLE ARCHITECTURAL BACKGROUND                             */}
      {/* ============================================================ */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Fine architectural millimeter grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.7) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.7) 1px, transparent 1px)
            `,
            backgroundSize: "64px 64px",
          }}
        />

        {/* Delicate structural architectural crosshairs and coordinate lines */}
        <div className="hidden lg:block absolute left-12 top-0 bottom-0 w-px bg-white/[0.04]" />
        <div className="hidden lg:block absolute right-12 top-0 bottom-0 w-px bg-white/[0.04]" />
        <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-white/[0.02]" />

        {/* Faint oversized typography cropped at the edge for editorial depth */}
        <div className="absolute -bottom-8 -right-10 pointer-events-none opacity-[0.018] font-display text-[22vw] font-black uppercase tracking-tighter leading-none text-white select-none">
          {activeIndex === 0 && "SYSTEM"}
          {activeIndex === 1 && "BHARAT"}
          {activeIndex === 2 && "REALITY"}
        </div>

        {/* Ambient organic glow tailored to active banner */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`glow-${activeIndex}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            {activeIndex === 0 && (
              <div
                className="absolute top-1/4 right-[5%] w-[680px] h-[680px] rounded-full pointer-events-none"
                style={{ background: "radial-gradient(circle, rgba(249,115,22,0.14) 0%, transparent 70%)" }}
              />
            )}
            {activeIndex === 1 && (
              <div
                className="absolute top-1/3 left-1/4 w-[720px] h-[720px] rounded-full pointer-events-none"
                style={{ background: "radial-gradient(circle, rgba(16,185,129,0.10) 0%, transparent 70%)" }}
              />
            )}
            {activeIndex === 2 && (
              <div
                className="absolute bottom-1/4 right-1/4 w-[750px] h-[750px] rounded-full pointer-events-none"
                style={{ background: "radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)" }}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Top spacing to comfortably clear fixed header (Navbar is h-20 on mobile, md:h-24 on desktop) */}
      <div className="h-28 sm:h-32 md:h-36 lg:h-28 shrink-0" />

      {/* ============================================================ */}
      {/* MAIN CAROUSEL STAGE                                         */}
      {/* ============================================================ */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-5 sm:px-10 lg:px-16 my-0 lg:my-auto py-3 sm:py-4 lg:py-2">
        <AnimatePresence mode="wait">


          {/* ============================================================ */}
          {/* BANNER 01 — CITY RUNNERS (Visual Focus: Featured Artifact)   */}
          {/* ============================================================ */}
          {activeIndex === 0 && (
            <motion.div
              key="banner-city-runners"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="w-full"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">


                {/* LEFT: Bold Typography & Strong Hierarchy */}
                <div className="lg:col-span-7 flex flex-col justify-center order-1">


                  {/* Small Eyebrow */}
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.08 }}
                    className="mb-3 sm:mb-6 flex items-center gap-3 pt-1"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                    <span className="font-mono text-xs sm:text-[13px] font-semibold tracking-[0.25em] text-brand-orange uppercase">
                      FEATURED SERIOUS GAME
                    </span>
                  </motion.div>

                  {/* Large Headline (Stacked Confidently) */}
                  <motion.h1
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                    className="font-display text-5xl sm:text-7xl md:text-8xl xl:text-[9.5rem] font-black uppercase tracking-[-0.04em] text-white leading-[0.9] sm:leading-[0.84] mb-4 sm:mb-7 pt-1"
                  >
                    CITY<br />RUNNERS
                  </motion.h1>

                  {/* Supporting Line */}
                  <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.22 }}
                    className="font-mono text-xs sm:text-sm md:text-base text-white/75 font-medium tracking-[0.14em] uppercase max-w-lg mb-8 sm:mb-10"
                  >
                    A GAME ABOUT THE CITY WE WANT
                  </motion.p>

                  {/* Primary CTA */}
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.28 }}
                  >
                    <Link
                      href="/games/city-runners"
                      className="group inline-flex items-center gap-4 bg-brand-orange text-white px-7 sm:px-9 py-4 font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-brand-navy transition-all duration-300 shadow-[0_16px_40px_rgba(249,115,22,0.22)]"
                    >
                      <span>EXPLORE THE GAME</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </Link>
                  </motion.div>
                </div>

                {/* RIGHT: Contained Editorial Poster / Game Artifact (40-45% Hero) */}
                <div className="lg:col-span-5 flex items-center justify-center lg:justify-end order-2">
                  <motion.div
                    initial={{ opacity: 0, scale: 1.04, y: 16 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="relative w-full max-w-[460px] lg:max-w-none group"
                  >
                    {/* Architectural framing corner markers */}
                    <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-white/20 pointer-events-none" />
                    <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-white/20 pointer-events-none" />

                    {/* Contained image frame with slight vertical overhang */}
                    <div className="relative overflow-hidden aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3] bg-[#0c1422] border border-white/15 shadow-[0_25px_60px_rgba(0,0,0,0.5)]">
                      <img
                        src="/cr.webp"
                        alt="City Runners serious game board"
                        className="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-105"
                      />


                      {/* Editorial subtle light gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15 pointer-events-none" />

                      {/* Minimal Metadata Badge */}
                      <div className="absolute top-4 left-4 z-10 bg-brand-navy/90 backdrop-blur-md px-3 py-1.5 border border-white/15 font-mono text-[11px] font-bold tracking-[0.22em] uppercase text-white/90">
                        01 / SERIOUS GAME
                      </div>

                      <div className="absolute bottom-3 right-4 z-10 font-mono text-[10px] text-white/60 tracking-widest uppercase">
                        TABLETOP ARTIFACT
                      </div>
                    </div>
                  </motion.div>
                </div>

              </div>
            </motion.div>
          )}

          {/* ============================================================ */}
          {/* BANNER 02 — BHARAT PLAY (Visual Focus: Studio & Event)       */}
          {/* ============================================================ */}
          {activeIndex === 1 && (
            <motion.div
              key="banner-bharat-play"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="w-full"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">


                {/* LEFT: Typographic Statement & Purpose (Exactly as in original) */}
                <div className="lg:col-span-7 flex flex-col justify-center">


                  {/* Eyebrow */}
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.08 }}
                    className="mb-3 sm:mb-4 flex items-center gap-3 pt-1"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                    <span className="font-mono text-xs font-semibold tracking-[0.25em] text-white/70 uppercase">
                      SYSTEMS INNOVATION STUDIO
                    </span>
                  </motion.div>

                  {/* Headline */}
                  <motion.h1
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                    className="font-display text-3xl sm:text-5xl md:text-6xl xl:text-7xl font-black uppercase tracking-[-0.035em] text-white leading-[0.95] sm:leading-[0.92] mb-4 sm:mb-5 max-w-2xl pt-1"
                  >
                    WE MAKE COMPLEX<br />
                    <span className="text-brand-orange">SYSTEMS PLAYABLE.</span>
                  </motion.h1>

                  {/* Supporting Copy */}
                  <motion.p
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.22 }}
                    className="text-sm sm:text-base md:text-lg text-white/75 font-normal leading-relaxed max-w-xl mb-6 sm:mb-8 font-sans"
                  >
                    We use serious games, simulations and facilitated experiences to explore complex systems, trade-offs and possibilities.
                  </motion.p>

                  {/* CTA */}
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.28 }}
                  >
                    <Link
                      href="/programs"
                      className="group inline-flex items-center gap-3.5 bg-brand-orange text-white px-6 sm:px-8 py-3.5 sm:py-4 font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] hover:bg-white hover:text-brand-navy transition-all duration-300 shadow-[0_12px_30px_rgba(249,115,22,0.22)]"
                    >
                      <span>EXPLORE PROGRAMS</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </Link>
                  </motion.div>
                </div>

                {/* RIGHT: ONE UPCOMING EVENT (PHYSICAL OFFSET CARD WITH HARD SHADOW) */}
                <div className="lg:col-span-5 flex flex-col justify-center">
                  {featuredEvent && heroDate ? (
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="relative bg-white text-slate-800 p-5 sm:p-7 rounded-[24px] sm:rounded-[26px] border-2 border-[#C2410C] shadow-[6px_6px_0px_#C2410C] sm:shadow-[10px_10px_0px_#C2410C] transition-all duration-300 group"
                  >
                    {/* Playful pill tape badge on top - Solid Matte Saffron */}
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 sm:px-4 py-1 bg-[#C2410C] text-white border-2 border-white shadow-xs rounded-full rotate-[-1deg] z-20 pointer-events-none max-w-[90%] flex items-center justify-center">
                      <span className="text-[10px] sm:text-xs font-bold tracking-wider uppercase font-mono truncate">
                        ✦ UPCOMING {featuredEvent.category} ✦
                      </span>
                    </div>

                    {/* Top Status & Price Row */}
                    <div className="flex flex-wrap items-center justify-between pb-3 mb-3 border-b border-amber-200/50 pt-1.5 gap-2">
                      <span className="text-[10px] sm:text-[11px] font-mono font-bold tracking-wider uppercase text-[#C2410C] flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#C2410C] animate-pulse shrink-0" />
                        <span>
                          {featuredEvent.collaborator
                            ? featuredEvent.collaborator.label || `IN COLLABORATION WITH ${featuredEvent.collaborator.name}`
                            : featuredEvent.badge || featuredEvent.city}
                        </span>
                      </span>
                      <span className="text-xs font-bold text-white bg-[#15803D] px-3 py-1 rounded-full shadow-2xs shrink-0">
                        {featuredEvent.regularPrice && (
                          <span className="line-through opacity-75 mr-1.5 font-normal">
                            {featuredEvent.regularPrice}
                          </span>
                        )}
                        {featuredEvent.price}
                      </span>
                    </div>

                    {/* Date Block, Title & Optional Partner Logo in Headline */}
                    <div className="flex items-start gap-3.5 mb-4">
                      {/* Solid Matte Saffron Date Badge */}
                      <div className="shrink-0 flex flex-col items-center justify-center w-16 py-2 px-1.5 bg-[#C2410C] text-white rounded-2xl shadow-xs">
                        <span className="text-[10px] font-bold tracking-widest uppercase opacity-90 leading-none">
                          {heroDate.month}
                        </span>
                        <span className="font-display text-3xl font-black leading-none my-0.5">
                          {heroDate.date}
                        </span>
                        <span className="text-[9px] font-bold tracking-wider uppercase opacity-90 leading-none">
                          {heroDate.day}
                        </span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium mb-1">
                          <Clock className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                          <span>{featuredEvent.formattedDate}</span>
                        </div>
                        <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 leading-snug group-hover:text-brand-orange transition-colors">
                          {featuredEvent.title}
                        </h3>
                      </div>

                      {featuredEvent.collaborator?.logo && (
                        <div className="shrink-0 p-1.5 sm:p-2 bg-white rounded-2xl border-2 border-slate-200 shadow-sm flex items-center justify-center">
                          <img
                            src={featuredEvent.collaborator.logo}
                            alt={featuredEvent.collaborator.name}
                            className="h-12 sm:h-14 w-auto object-contain"
                          />
                        </div>
                      )}
                    </div>

                    {/* Highlighted Sunday / Session Dates Strip */}
                    {featuredEvent.sessionDates && featuredEvent.sessionDates.length > 0 && (
                      <div className="mb-3.5 p-2.5 rounded-2xl bg-[#FFF7ED] border border-[#FDBA74] flex flex-wrap items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded-full bg-[#C2410C] text-white font-mono text-[10px] font-bold uppercase tracking-wider mr-1">
                          {featuredEvent.scheduleHighlight || "Sundays Only"}
                        </span>
                        {featuredEvent.sessionDates.map((d) => (
                          <span
                            key={d}
                            className="px-2 py-0.5 rounded-md bg-white border border-amber-300 text-[#0C2444] font-mono text-[11px] font-bold shadow-2xs"
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Friendly Note */}
                    <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed mb-3 bg-amber-50/80 p-3 rounded-2xl border border-amber-200/60 font-medium">
                      🎲 {featuredEvent.description}
                    </p>

                    {featuredEvent.isEarlyBird && featuredEvent.groupDiscount && (
                      <div className="mb-3.5 px-3 py-2 rounded-xl bg-[#FFF7ED] border border-[#FDBA74] text-[11px] sm:text-xs font-bold text-[#9A3412] flex flex-wrap items-center justify-between gap-1.5">
                        <span>🎟️ EARLY BIRD TILL JAN 10</span>
                        <span className="text-[#15803D]">
                          Group ({featuredEvent.groupDiscount.minQty}+): ₹{featuredEvent.groupDiscount.pricePerStudent.toLocaleString("en-IN")}/person
                        </span>
                      </div>
                    )}

                    {/* Quick Metadata */}
                    <div className="flex items-center justify-between text-xs text-slate-600 pb-3 mb-3 border-b border-amber-200/50 font-medium flex-wrap gap-2">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                        <span className="font-semibold text-slate-900">{featuredEvent.venue}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-mono text-[10px] font-bold uppercase tracking-wider border border-emerald-300">
                        {featuredEvent.capacity}
                      </span>
                    </div>

                    {/* Actions: Solid Matte Saffron Button */}
                    <div className="flex items-center gap-2.5">
                      <Link
                        href={`/events/${featuredEvent.id}`}
                        className="flex-1 inline-flex items-center justify-center gap-2 bg-[#C2410C] hover:bg-[#a3360a] text-white px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 shadow-xs cursor-pointer group/btn"
                      >
                        <span>View &amp; Register</span>
                        <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
                      </Link>

                      <Link
                        href="/events"
                        title="View All Events & Workshops Schedule"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-3.5 border border-slate-300 hover:border-[#0C2444] text-slate-800 bg-white hover:bg-slate-50 rounded-full text-xs font-bold transition-colors cursor-pointer shadow-xs shrink-0"
                      >
                        <CalendarIcon className="w-4 h-4 text-[#0C2444]" />
                        <span className="hidden sm:inline">All Events</span>
                      </Link>
                    </div>
                  </motion.div>
                  ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="relative bg-white text-slate-800 p-6 sm:p-7 rounded-[26px] border-2 border-[#C2410C] transition-all duration-300 group"
                    style={{ boxShadow: "10px 10px 0px #C2410C" }}
                  >
                    <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 mb-2">
                      Community Workshops &amp; Game Labs
                    </h3>
                    <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed mb-4">
                      Explore past sessions or request a private City Runners tabletop workshop for your school, college, or organization.
                    </p>
                    <Link
                      href="/events"
                      className="inline-flex items-center justify-center gap-2 bg-[#C2410C] hover:bg-[#a3360a] text-white px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 shadow-xs"
                    >
                      <span>Explore Events</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </motion.div>
                  )}
                </div>

              </div>
            </motion.div>
          )}

          {/* ============================================================ */}
          {/* BANNER 03 — RECOGNITION (Visual Focus: Quality & Breadth)    */}
          {/* ============================================================ */}
          {activeIndex === 2 && (
            <motion.div
              key="banner-our-work"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="w-full"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">


                {/* LEFT: Authoritative Statement & Narrative */}
                <div className="lg:col-span-6 flex flex-col justify-center">


                  {/* Eyebrow */}
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.08 }}
                    className="mb-3 sm:mb-4 flex items-center gap-3 pt-1"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-green" />
                    <span className="font-mono text-xs font-semibold tracking-[0.25em] text-white/70 uppercase">
                      RESEARCH & INSTITUTIONAL TRUST
                    </span>
                  </motion.div>

                  {/* Confident Large Statement */}
                  <motion.h1
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                    className="font-display text-3xl sm:text-5xl md:text-6xl xl:text-7xl font-black uppercase tracking-[-0.035em] text-white leading-[0.95] sm:leading-[0.92] mb-4 sm:mb-5 pt-1"
                  >
                    PLAYING WITH<br />
                    REAL-WORLD<br />
                    <span className="text-brand-orange">QUESTIONS.</span>
                  </motion.h1>

                  {/* Supporting Copy */}
                  <motion.p
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.22 }}
                    className="text-sm sm:text-base md:text-lg text-white/75 font-normal leading-relaxed max-w-xl font-sans"
                  >
                    From urban resilience and disaster preparedness to energy, cities and public systems, our games turn difficult questions into experiences people can explore together.
                  </motion.p>
                </div>

                {/* RIGHT: Institutional Recognition Logo Grid */}
                <div className="lg:col-span-6 flex flex-col justify-center lg:pl-4">


                  {/* Subtle introduce label */}
                  <div className="flex items-center justify-between border-b border-white/20 pb-2.5 mb-3 sm:mb-4">
                    <span className="font-mono text-xs font-bold tracking-[0.22em] text-brand-orange uppercase">
                      SELECTED INSTITUTIONS &amp; COLLABORATORS
                    </span>
                    <span className="font-mono text-[10px] text-brand-green uppercase tracking-wider hidden sm:inline">
                      GOVT. OF INDIA COPYRIGHT
                    </span>
                  </div>

                  {/* 3x3 Institutional Logo Grid (Seamless, no card background) */}
                  <div className="grid grid-cols-3 gap-x-3 sm:gap-x-6 gap-y-4 sm:gap-y-6 items-center">
                    {INSTITUTIONS.map((inst, idx) => (
                      <motion.div
                        key={inst.name}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.35,
                          delay: 0.08 + idx * 0.035,
                          ease: "easeOut",
                        }}
                        className="group flex flex-col items-center justify-center p-1 sm:p-2 transition-all duration-300"
                      >
                        {/* Logo Image */}
                        <div className="h-12 sm:h-16 flex items-center justify-center w-full">
                          {inst.hasWhiteBox ? (
                            <div className="bg-white rounded-xl px-2.5 py-1.5 shadow-xs flex items-center justify-center">
                              <img
                                src={inst.logo}
                                alt={`${inst.name} logo`}
                                className={`${inst.heightClass} w-auto max-w-[95%] object-contain transition-all duration-300 group-hover:scale-105`}
                                loading="lazy"
                              />
                            </div>
                          ) : (
                            <img
                              src={inst.logo}
                              alt={`${inst.name} logo`}
                              className={`${inst.heightClass} w-auto max-w-[95%] object-contain opacity-85 group-hover:opacity-100 transition-all duration-300 group-hover:scale-105 filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]`}
                              loading="lazy"
                            />
                          )}
                        </div>

                        {/* Institution Name Caption */}
                        <span className="font-mono text-[9px] sm:text-[10px] font-semibold text-white/55 group-hover:text-white transition-colors uppercase tracking-wider text-center mt-1.5 sm:mt-2 truncate max-w-full">
                          {inst.name}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  <p className="mt-3.5 sm:mt-4 font-mono text-[10px] text-white/35 tracking-widest uppercase">
                    DEPLOYED ACROSS ACADEMIA, POLICY BODIES &amp; CIVIC LABS
                  </p>
                </div>

            </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* ============================================================ */}
      {/* EDITORIAL CAROUSEL NAVIGATION (Thin Line / Progress)        */}
      {/* ============================================================ */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 sm:px-10 lg:px-16 pb-8 sm:pb-10 pt-4 border-t border-white/10 shrink-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">


      {/* Navigation Line: 01 CITY RUNNERS ───── 02 BHARAT PLAY ───── 03 RECOGNITION */}
      <div
        className="flex items-center gap-2 sm:gap-6 md:gap-8 flex-wrap"
        role="tablist"
        aria-label="Editorial carousel navigation"
      >
        {slides.map((s, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={s.label}
              role="tab"
              aria-selected={isActive}
              aria-label={`Switch to banner ${s.num}: ${s.label}`}
              onClick={() => goToSlide(idx)}
              className="group relative flex items-center gap-1.5 sm:gap-3 py-2 text-left focus:outline-none cursor-pointer"
            >
              <span
                className={`font-mono text-[11px] sm:text-sm font-bold tracking-wider transition-colors duration-300 ${isActive ? "text-brand-orange" : "text-white/40 group-hover:text-white/80"
                  }`}
              >
                {s.num}
              </span>

              <span
                className={`font-mono text-[11px] sm:text-sm font-bold tracking-[0.16em] uppercase transition-colors duration-300 ${isActive ? "text-white" : "text-white/50 group-hover:text-white/80"
                  }`}
              >
                {s.label}
              </span>

                  {/* Thin connecting/progress line */}
                  <div className="relative w-6 sm:w-16 md:w-24 h-[2px] bg-white/10 overflow-hidden ml-1">
                    {isActive && (
                      <motion.div
                        layoutId="active-indicator-bar"
                        className="absolute inset-0 bg-brand-orange"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      >
                        {!isPaused && (
                          <motion.div
                            key={`timer-${activeIndex}`}
                            initial={{ width: "0%" }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 8, ease: "linear" }}
                            className="h-full bg-white/60"
                          />
                        )}
                      </motion.div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Subdued Previous / Next Editorial Arrows */}
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              type="button"
              onClick={() => goToSlide(activeIndex - 1)}
              className="w-9 h-9 border border-white/15 flex items-center justify-center hover:bg-white hover:text-brand-navy hover:border-white transition-all duration-200 text-white/70 focus:outline-none"
              aria-label="Previous banner"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => goToSlide(activeIndex + 1)}
              className="w-9 h-9 border border-white/15 flex items-center justify-center hover:bg-white hover:text-brand-navy hover:border-white transition-all duration-200 text-white/70 focus:outline-none"
              aria-label="Next banner"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
