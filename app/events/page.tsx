/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  Ticket,
  ShieldCheck,
  CheckCircle2,
  Lock,
  MessageCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  getUpcomingEvents,
  getConductedEvents,
  getTodayISTDateString,
  ScheduledEvent,
} from "../data/events";

export default function EventsPage() {
  const [activeFilter, setActiveFilter] = useState<"all" | "saturday" | "conducted">("all");
  const [todayIST, setTodayIST] = useState<string>("");

  useEffect(() => {
    setTodayIST(getTodayISTDateString());
  }, []);

  const upcomingEvents = getUpcomingEvents(todayIST);
  const conductedEvents = getConductedEvents(todayIST);

  // Filter Saturday Game Session Series specifically
  const saturdayEvents = upcomingEvents.filter(
    (e) =>
      e.category.toLowerCase().includes("saturday") ||
      e.title.toLowerCase().includes("saturday") ||
      e.id.includes("city-runners-quest") ||
      e.id.includes("city-runners-time-cafe")
  );

  const displayedEvents =
    activeFilter === "saturday"
      ? saturdayEvents
      : activeFilter === "conducted"
      ? conductedEvents
      : upcomingEvents;

  const openCalendar = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-events-calendar"));
    }
  };

  return (
    <main className="min-h-screen bg-[#FAF8F5] pt-28 sm:pt-32 pb-24 selection:bg-[#C2410C] selection:text-white">
      {/* 01 — BREADCRUMB */}
      <div className="max-w-[1240px] mx-auto w-full px-4 sm:px-6 mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[#C2410C] font-mono text-xs uppercase tracking-widest hover:text-[#0C2444] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> BACK TO HOME
        </Link>
      </div>

      {/* 02 — HERO HEADER */}
      <section className="max-w-[1240px] mx-auto w-full px-4 sm:px-6 mb-12 sm:mb-16">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 mb-3"
          >
            <span className="w-2 h-2 rounded-full bg-[#C2410C] animate-pulse" />
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#C2410C]">
              BHARAT PLAY / COMMUNITY SESSIONS & WORKSHOPS
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-[#0C2444] leading-[1.05] mb-5"
          >
            EVENTS &amp; <span className="text-[#C2410C]">WORKSHOPS</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal"
          >
            Join guided, hands-on simulation sessions of Bharat Play’s research-backed serious tabletop games. Explore urban governance, liveable cities, transit systems, and collective civic decision-making in small collaborative pods.
          </motion.p>
        </div>

        {/* FEATURE HIGHLIGHT: CONFIRMED 2-Saturday Game Session Series CALLOUT */}
        {saturdayEvents.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-8 p-6 sm:p-8 rounded-[24px] bg-white border-2 border-[#C2410C] shadow-[8px_8px_0px_#C2410C] relative overflow-hidden"
        >
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-full bg-[#C2410C] text-white font-mono text-[11px] font-bold uppercase tracking-wider">
                  CONFIRMED 2-Saturday Game Session Series
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 font-mono text-[11px] font-bold uppercase tracking-wider">
                  CITY RUNNERS
                </span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-black text-[#0C2444] mb-2 leading-tight">
                City Runners Saturday Game Session Series: Quest &amp; Time Café
              </h2>

              <p className="text-sm text-slate-600 leading-relaxed mb-4 max-w-2xl">
                Bharat Play is running a public game session of <strong>CITY RUNNERS</strong> across 2 confirmed venues for our Saturday Game Session Series. Experience participatory urban governance, municipal budgeting, and transit trade-offs.
              </p>

              {/* Quick Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono font-medium">
                <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200">
                  <span className="text-slate-500 block text-[10px] uppercase font-bold">5th Dec 2026</span>
                  <span className="font-bold text-[#0C2444]">Quest, Besant Nagar</span>
                </div>
                <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200">
                  <span className="text-slate-500 block text-[10px] uppercase font-bold">12th Dec 2026</span>
                  <span className="font-bold text-[#0C2444]">Time Café, Nungambakkam</span>
                </div>
                <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200">
                  <span className="text-slate-500 block text-[10px] uppercase font-bold">Preferred Time</span>
                  <span className="font-bold text-[#C2410C]">4:00 PM – 6:00 PM (2 hrs)</span>
                </div>
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                  <span className="text-slate-500 block text-[10px] uppercase font-bold">Cohort Size &amp; Fee</span>
                  <span className="font-bold text-emerald-800">Up to 12 · ₹649 / pax</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 w-full lg:w-auto shrink-0">
              <Link
                href="/events/city-runners-quest-besant-nagar"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#C2410C] hover:bg-[#a3360a] text-white font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-xs"
              >
                <span>5th @ Quest (4–6 PM)</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
              <Link
                href="/events/city-runners-time-cafe-nungambakkam"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0C2444] hover:bg-[#13335c] text-white font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-xs"
              >
                <span>12th @ Time Café (4–6 PM)</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.div>
        )}
      </section>

      {/* 03 — FILTER TABS & SCHEDULE HEADER */}
      <section className="max-w-[1240px] mx-auto w-full px-4 sm:px-6 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-amber-200/80 gap-4">
          <div>
            <span className="text-xs font-mono font-bold uppercase text-[#C2410C] tracking-wider block mb-1">
              CHRONOLOGICAL SCHEDULE
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-[#0C2444]">
              Sessions Aligned by Event Time
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className={`px-4 py-2 rounded-full font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeFilter === "all"
                  ? "bg-[#0C2444] text-white shadow-xs"
                  : "bg-white text-slate-700 border border-slate-300 hover:border-[#0C2444]"
              }`}
            >
              All Upcoming ({upcomingEvents.length})
            </button>

            <button
              type="button"
              onClick={() => setActiveFilter("saturday")}
              className={`px-4 py-2 rounded-full font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeFilter === "saturday"
                  ? "bg-[#C2410C] text-white shadow-xs"
                  : "bg-white text-slate-700 border border-slate-300 hover:border-[#C2410C]"
              }`}
            >
              Saturday Series ({saturdayEvents.length})
            </button>

            <button
              type="button"
              onClick={() => setActiveFilter("conducted")}
              className={`px-4 py-2 rounded-full font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeFilter === "conducted"
                  ? "bg-slate-700 text-white shadow-xs"
                  : "bg-white text-slate-700 border border-slate-300 hover:border-slate-600"
              }`}
            >
              Conducted ({conductedEvents.length})
            </button>

            <button
              type="button"
              onClick={openCalendar}
              title="Open full interactive events calendar modal"
              className="px-4 py-2 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer inline-flex items-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Calendar</span>
            </button>
          </div>
        </div>
      </section>

      {/* 04 — TIME-ALIGNED EVENTS LIST */}
      <section className="max-w-[1240px] mx-auto w-full px-4 sm:px-6">
        <div className="space-y-5">
          <AnimatePresence mode="wait">
            {displayedEvents.map((event: ScheduledEvent, idx: number) => {
              const isSaturdaySeries =
                event.id.includes("city-runners-quest") ||
                event.id.includes("city-runners-time-cafe");

              const cardBorder = isSaturdaySeries
                ? "border-[#C2410C]"
                : "border-[#0C2444]";
              const shadowColor = isSaturdaySeries ? "#C2410C" : "#0C2444";

              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className={`bg-white border-2 ${cardBorder} rounded-[24px] p-5 sm:p-7 transition-all duration-300 hover:-translate-y-1 shadow-[8px_8px_0px_${shadowColor}]`}
                >
                  {/* Outer Grid: Strict Horizontal Time Alignment */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    
                    {/* COLUMN 1: TIME & DATE AXIS (STRICTLY ALIGNED) */}
                    <div className="lg:col-span-3 flex lg:flex-col items-start justify-between lg:justify-center p-4 bg-[#FAF8F5] border border-amber-200/80 rounded-2xl shrink-0">
                      <div>
                        {/* Time Badge - High Contrast & Prominently Aligned */}
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0C2444] text-white font-mono text-xs font-bold mb-2">
                          <Clock className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                          <span>{event.time}</span>
                        </div>

                        {/* Calendar Date */}
                        <div className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-tight">
                          {event.formattedDate}
                        </div>

                        {/* Duration Pill */}
                        <div className="text-xs font-mono text-slate-500 mt-1 font-medium">
                          ⏱️ Duration: {event.duration || "2 Hours"}
                        </div>
                      </div>

                      {/* City Tag */}
                      <div className="lg:mt-3 pt-0 lg:pt-3 lg:border-t lg:border-amber-200/60 text-xs font-mono font-bold text-[#C2410C]">
                        📍 {event.city}
                      </div>
                    </div>

                    {/* COLUMN 2: EVENT DETAILS & PROGRAM SPECS */}
                    <div className="lg:col-span-6 flex flex-col justify-center">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-mono font-bold uppercase tracking-wider">
                          {event.game}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-mono font-bold uppercase tracking-wider">
                          {event.category}
                        </span>
                        {isSaturdaySeries && (
                          <span className="px-2.5 py-0.5 rounded-full bg-[#C2410C] text-white text-[10px] font-mono font-bold uppercase tracking-wider">
                            Saturday Series
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug mb-2 hover:text-[#C2410C] transition-colors">
                        <Link href={`/events/${event.id}`}>
                          {event.title}
                        </Link>
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 mb-3 leading-relaxed">
                        {event.description}
                      </p>

                      {event.sessionDates && event.sessionDates.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5 mb-3 p-2 rounded-xl bg-amber-50/90 border border-amber-300/80">
                          <span className="px-2 py-0.5 rounded-full bg-[#C2410C] text-white font-mono text-[10px] font-bold uppercase tracking-wider">
                            {event.scheduleHighlight || "Sundays Only"}
                          </span>
                          {event.sessionDates.map((d) => (
                            <span
                              key={d}
                              className="px-2 py-0.5 rounded-md bg-white border border-amber-300 text-[#0C2444] font-mono text-[10px] font-bold"
                            >
                              {d}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Venue & Capacity Specs */}
                      <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
                        <span className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#C2410C] shrink-0" />
                          <span className="font-semibold text-slate-900">{event.venue}</span>
                        </span>

                        <span className="flex items-center gap-1.5 font-mono">
                          <Users className="w-3.5 h-3.5 text-[#C2410C] shrink-0" />
                          <span>{event.capacity}</span>
                        </span>
                      </div>
                    </div>

                    {/* COLUMN 3: PRICING & SEAT RESERVATION ACTION */}
                    <div className="lg:col-span-3 flex flex-row lg:flex-col items-center lg:items-end justify-between lg:justify-center gap-3 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                      <div className="text-left lg:text-right">
                        <div className="text-xs font-mono font-bold uppercase text-slate-400">
                          Registration Fee
                        </div>
                        <div className="font-display text-2xl sm:text-3xl font-black text-[#0C2444] leading-tight flex items-baseline gap-2 lg:justify-end">
                          {event.regularPrice && (
                            <span className="text-base font-bold text-slate-400 line-through">
                              {event.regularPrice}
                            </span>
                          )}
                          <span>{event.price.includes("649") ? "₹649" : event.price}</span>
                        </div>
                        <span className="inline-block text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-md bg-orange-50 text-[#C2410C] border border-orange-300 mt-1">
                          {event.price.toLowerCase().includes("free")
                            ? "Entry Free"
                            : event.isEarlyBird
                            ? "Early Bird · Till Jan 10"
                            : "Pay at Venue"}
                        </span>
                        {event.groupDiscount && (
                          <div className="text-[11px] font-bold text-[#15803D] mt-1">
                            Group ({event.groupDiscount.minQty}+): ₹{event.groupDiscount.pricePerStudent.toLocaleString("en-IN")}/person
                          </div>
                        )}
                      </div>

                      <div className="w-auto lg:w-full">
                        <Link
                          href={`/events/${event.id}?book=true`}
                          className="inline-flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-full bg-[#C2410C] hover:bg-[#a3360a] text-white font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-xs cursor-pointer group"
                        >
                          <Ticket className="w-4 h-4 text-white" />
                          <span>Book Now</span>
                          <ChevronRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {displayedEvents.length === 0 && (
          <div className="p-12 text-center bg-white rounded-3xl border border-amber-200 text-slate-600 font-medium">
            No events found in this category. Check other tabs or open the Events Calendar.
          </div>
        )}
      </section>

      {/* 05 — CUSTOM CAMPUS & CORPORATE WORKSHOPS */}
      <section className="max-w-[1240px] mx-auto w-full px-4 sm:px-6 mt-16 sm:mt-24">
        <div className="p-8 sm:p-12 rounded-[28px] bg-[#0C2444] text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-xl">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#F97316] mb-2 block">
              INSTITUTIONAL &amp; CAMPUS GAME LABS
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mb-3">
              Want to Host a Private City Runners Session?
            </h3>
            <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed">
              We bring City Runners and our applied games directly to your school, college department, university lab, or organization with certified systems facilitators.
            </p>
          </div>

          <a
            href="https://wa.me/918237132553?text=Hi%20Bharat%20Play%20team!%20We%20would%20like%20to%20inquire%20about%20hosting%20a%20private%20City%20Runners%20game%20session."
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 inline-flex items-center gap-3 bg-[#C2410C] hover:bg-[#a3360a] text-white px-8 py-4 rounded-full font-mono text-xs font-bold uppercase tracking-widest transition-all shadow-md shrink-0"
          >
            <span>REQUEST A SESSION</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </main>
  );
}
