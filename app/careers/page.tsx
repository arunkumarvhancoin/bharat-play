"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Clock,
  Compass,
  FileText,
  Globe2,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Rocket,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface RoleItem {
  id: string;
  title: string;
  openings: string;
  department: string;
  summary: string;
  focusAreas: string[];
}

const FOUNDING_ROLES: RoleItem[] = [
  {
    id: "fund-raising",
    title: "Fund Raising",
    openings: "1x Opening",
    department: "Partnerships & Philanthropy",
    summary:
      "Lead grant writing, philanthropic partnerships, CSR collaborations, and impact investor outreach to fuel Bharat Play's 2047 mission.",
    focusAreas: ["CSR & Philanthropy", "Grant Strategy", "Donor Relations"],
  },
  {
    id: "play-experience-designer",
    title: "Play / Experience Designer",
    openings: "1x Opening",
    department: "Game & Learning Design",
    summary:
      "Craft original tabletop simulations, serious games, and experiential learning journeys grounded in urban livability and systems thinking.",
    focusAreas: ["Game Mechanics", "Rapid Prototyping", "Playtesting"],
  },
  {
    id: "facilitator-educator-trainer",
    title: "Facilitator / Educator / Trainer",
    openings: "1x Opening",
    department: "Workshops & Field Facilitation",
    summary:
      "Deliver high-energy game sessions, bootcamps, and workshops for youth, schools, colleges, and civic communities across India.",
    focusAreas: ["Tabletop Facilitation", "Youth & Civic Learning", "Fieldwork"],
  },
  {
    id: "sales-business-development",
    title: "Sales & Business Development",
    openings: "1x Opening",
    department: "Growth & Institutional Outreach",
    summary:
      "Build institutional partnerships with schools, universities, corporates, and civic bodies to scale Bharat Play's programs and games.",
    focusAreas: ["B2B & Institutional", "Client Partnerships", "Revenue Growth"],
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    openings: "1x Opening",
    department: "Brand, Content & Community",
    summary:
      "Shape Bharat Play's digital voice—storytelling, campaigns, social media, and community growth around serious play and livable cities.",
    focusAreas: ["Content & Social", "Campaigns", "Community Building"],
  },
];

const QUALIFICATIONS = [
  "Deep passion for social change, nation-building, and measurable community impact.",
  "Exceptional creativity, out-of-the-box thinking, and an entrepreneurial, roll-up-your-sleeves attitude.",
  "Exceptional character — boldness, courage, and strong work ethics.",
  "Any degree or level of education — non-linear or unconventional pathways (\"jack of many trades\") are warmly welcomed.",
  "Ability to learn, unlearn, and upskill quickly on the go, thriving in VUCA environments.",
  "Prior experience or training in social work, social impact, development, or philanthropy is an advantage.",
  "Understanding of global frameworks such as SDGs, SENDAI, Planetary Boundaries, and Urban Livability is desirable.",
  "Strong people and social skills, with willingness to travel for fieldwork and engage directly with communities.",
];

export default function CareersPage() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [applicantPhone, setApplicantPhone] = useState("");
  const [whyExcited, setWhyExcited] = useState("");
  const [whyBestFit, setWhyBestFit] = useState("");

  const openApplyModal = (roleTitle: string) => {
    setSelectedRole(roleTitle);
  };

  const WHATSAPP_NUMBER = "918237132553";

  const handleSubmitWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const role = selectedRole || "Founding Team";
    const text = encodeURIComponent(
      [
        `*BHARAT PLAY — FOUNDING TEAM APPLICATION*`,
        `────────────────────────`,
        `Hello Dr. Balaji Kalluri,`,
        ``,
        `I would like to express my interest in joining the Bharat Play Founding Team.`,
        ``,
        `*Role Applied For:* ${role}`,
        `*Full Name:* ${applicantName.trim()}`,
        `*Email:* ${applicantEmail.trim()}`,
        applicantPhone.trim() ? `*Phone:* ${applicantPhone.trim()}` : null,
        ``,
        `*Why I am excited about Bharat Play:*`,
        `${whyExcited.trim()}`,
        ``,
        `*How I make the best fit for this role:*`,
        `${whyBestFit.trim()}`,
        ``,
        `────────────────────────`,
        `📎 *Resume / CV:* Attached below in this chat.`,
      ]
        .filter((line): line is string => line !== null)
        .join("\n")
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank", "noopener,noreferrer");
  };

  const directWhatsAppUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    [
      `*BHARAT PLAY — FOUNDING TEAM APPLICATION*`,
      `────────────────────────`,
      `Hello Dr. Balaji Kalluri,`,
      ``,
      `I am excited to apply for the Bharat Play Founding Team.`,
      ``,
      `*Role:* `,
      `*Full Name:* `,
      `*Email:* `,
      `*Phone:* `,
      ``,
      `*Why I am excited & how I fit:* `,
      ``,
      `📎 *Resume / CV:* Attached below in this chat.`,
    ].join("\n")
  )}`;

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
      <section className="max-w-[1240px] mx-auto w-full px-4 sm:px-6 mb-14">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200 mb-4"
          >
            <span className="w-2 h-2 rounded-full bg-[#C2410C] animate-pulse" />
            <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#C2410C]">
              WE ARE HIRING · 5 FOUNDING TEAM ROLES
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-[#0C2444] leading-[1.05] mb-5"
          >
            BUILD THE FUTURE OF{" "}
            <span className="text-[#C2410C]">INDIAN CITIES</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-3xl mb-8"
          >
            We are hiring <strong>5 young and energetic Indian citizens</strong> for our
            Founding Team — people with a rare blend of passion to build the nation and
            courage to shape human settlements in India into happier, livable, sustainable,
            and resilient communities.
          </motion.p>

          {/* Key Logistics Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="bg-white rounded-2xl border border-amber-200/80 p-4 shadow-xs flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#C2410C] shrink-0 mt-0.5" />
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  LOCATION
                </span>
                <span className="font-display text-sm font-bold text-[#0C2444]">
                  Chennai (Hybrid / Flexi)
                </span>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-amber-200/80 p-4 shadow-xs flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#C2410C] shrink-0 mt-0.5" />
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  WORK DURATION
                </span>
                <span className="font-display text-sm font-bold text-[#0C2444]">
                  37.5 Hours / Week
                </span>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-amber-200/80 p-4 shadow-xs flex items-start gap-3">
              <Rocket className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  PREFERRED JOINING
                </span>
                <span className="font-display text-sm font-bold text-[#0C2444]">
                  1 Jan 2027 or Earliest
                </span>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-amber-200/80 p-4 shadow-xs flex items-start gap-3">
              <Users className="w-5 h-5 text-[#0C2444] shrink-0 mt-0.5" />
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  APPLICATIONS
                </span>
                <span className="font-display text-sm font-bold text-[#0C2444]">
                  Rolling Basis Until Filled
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — WHY BHARAT PLAY */}
      <section className="max-w-[1240px] mx-auto w-full px-4 sm:px-6 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white rounded-[22px] border border-amber-200/80 p-6 shadow-xs">
            <div className="w-11 h-11 rounded-xl bg-orange-50 border border-orange-200 text-[#C2410C] flex items-center justify-center mb-4">
              <Compass className="w-5 h-5" />
            </div>
            <h2 className="font-display text-lg font-bold text-[#0C2444] mb-2">
              A 2047 Nation-Building Mission
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              This is not another job — it&apos;s a rare opportunity to build a 21st-century
              institution propelling Indian cities into the global Top-10 most livable
              cities by 2047.
            </p>
          </div>

          <div className="bg-white rounded-[22px] border border-amber-200/80 p-6 shadow-xs">
            <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200 text-[#15803D] flex items-center justify-center mb-4">
              <Sparkles className="w-5 h-5" />
            </div>
            <h2 className="font-display text-lg font-bold text-[#0C2444] mb-2">
              Founding Team Equity
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Everyone joining the founding team is valued with stock options alongside
              monthly compensation, giving you true ownership in what we build together.
            </p>
          </div>

          <div className="bg-white rounded-[22px] border border-amber-200/80 p-6 shadow-xs">
            <div className="w-11 h-11 rounded-xl bg-sky-50 border border-sky-200 text-[#0C2444] flex items-center justify-center mb-4">
              <Globe2 className="w-5 h-5" />
            </div>
            <h2 className="font-display text-lg font-bold text-[#0C2444] mb-2">
              Fieldwork &amp; Global Frameworks
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Work hands-on with communities on the ground while applying global frameworks
              such as SDGs, SENDAI, Planetary Boundaries, and Urban Livability.
            </p>
          </div>
        </div>
      </section>

      {/* 04 — OPEN POSITIONS (5 FOUNDING ROLES) */}
      <section id="open-roles" className="max-w-[1240px] mx-auto w-full px-4 sm:px-6 mb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#C2410C] block mb-1.5">
              OPEN POSITIONS
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-[#0C2444] tracking-tight">
              Founding Team Roles (5x)
            </h2>
          </div>
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 font-mono text-xs font-bold text-emerald-800 w-fit">
            <Briefcase className="w-3.5 h-3.5" />
            Rolling Applications Open
          </span>
        </div>

        <div className="space-y-4">
          {FOUNDING_ROLES.map((role) => (
            <div
              key={role.id}
              className="bg-white rounded-[22px] border-2 border-amber-200/80 hover:border-[#C2410C] p-6 sm:p-7 transition-all shadow-xs hover:shadow-md"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#C2410C] text-white font-mono text-[10px] font-bold uppercase tracking-wider">
                      {role.openings}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-mono text-[10px] font-bold uppercase tracking-wider">
                      {role.department}
                    </span>
                    <span className="text-xs font-mono text-slate-500">
                      · Chennai (Hybrid/Flexi) · 37.5 hrs/wk
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-black text-[#0C2444] mb-2">
                    {role.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed max-w-2xl mb-3">
                    {role.summary}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {role.focusAreas.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg bg-[#FAF8F5] border border-amber-200/70 text-xs font-medium text-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="shrink-0">
                  <button
                    type="button"
                    onClick={() => openApplyModal(role.title)}
                    className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0C2444] hover:bg-[#C2410C] text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    <span>Apply Now</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 05 — QUALIFICATIONS & COMPENSATION */}
      <section className="max-w-[1240px] mx-auto w-full px-4 sm:px-6 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Qualifications, Skills, and Personality */}
          <div className="lg:col-span-7 bg-white rounded-[24px] border border-amber-200/80 p-6 sm:p-8 shadow-xs">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#C2410C] block mb-1.5">
              WHO WE&apos;RE LOOKING FOR
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-[#0C2444] mb-5">
              Qualifications, Skills &amp; Personality
            </h2>

            <ul className="space-y-3.5">
              {QUALIFICATIONS.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Compensation & Perks */}
          <div
            className="lg:col-span-5 bg-white rounded-[24px] border-2 border-[#0C2444] p-5 sm:p-8 shadow-[6px_6px_0px_#0C2444] sm:shadow-[8px_8px_0px_#0C2444]"
          >
            <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#C2410C] block mb-1.5">
              COMPENSATION &amp; OWNERSHIP
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-[#0C2444] mb-5">
              What We Offer
            </h2>

            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-amber-200/80">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                  INTERNSHIP (FRESHERS &amp; CAREER RETURNERS)
                </span>
                <div className="font-display text-2xl font-black text-[#0C2444]">
                  ₹10,000 <span className="text-sm font-semibold text-slate-500">/ month</span>
                </div>
                <p className="text-xs text-slate-600 mt-1">
                  For freshers and those resuming after a long career break.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-amber-200/80">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                  EXPERIENCED CANDIDATES
                </span>
                <div className="font-display text-2xl font-black text-[#15803D]">
                  ₹25,000+ <span className="text-sm font-semibold text-slate-500">/ month</span>
                </div>
                <p className="text-xs text-slate-600 mt-1">
                  Starting compensation for experienced founding team members.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-orange-50/80 border border-orange-200 flex items-start gap-3">
                <HeartHandshake className="w-5 h-5 text-[#C2410C] shrink-0 mt-0.5" />
                <div>
                  <span className="font-display text-sm font-bold text-[#0C2444] block">
                    Stock Options for All Founding Members
                  </span>
                  <p className="text-xs text-slate-700 mt-0.5">
                    Everyone joining the founding team will be valued with stock options.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06 — DIRECT APPLICATION CTA */}
      <section className="max-w-[1240px] mx-auto w-full px-4 sm:px-6">
        <div
          className="bg-[#0C2444] text-white rounded-[24px] sm:rounded-[26px] p-6 sm:p-10 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8 shadow-[6px_6px_0px_#C2410C] sm:shadow-[10px_10px_0px_#C2410C]"
        >
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-amber-300 block mb-2">
              READY TO BUILD WITH US?
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-black leading-tight mb-3">
              Express Your Interest to Dr. Balaji Kalluri
            </h2>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-4">
              Send us a message on WhatsApp with your <strong>resume/CV</strong>, why you are
              excited, and how you make the best fit for the role (or write to{" "}
              <a
                href="mailto:director@thebharatplay.com"
                className="underline decoration-amber-400 font-bold text-white hover:text-amber-300"
              >
                director@thebharatplay.com
              </a>
              ).
            </p>
            <p className="text-xs font-mono text-slate-300">
              Rolling deadline until positions are filled · Preferred joining: 1 Jan 2027 or earliest thereafter
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openApplyModal(FOUNDING_ROLES[0].title)}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#C2410C] hover:bg-[#a3360a] text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Apply via WhatsApp</span>
            </button>
            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <FileText className="w-4 h-4" />
              <span>Send Resume on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* APPLICATION MODAL */}
      <AnimatePresence>
        {selectedRole && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 overscroll-contain"
            data-lenis-prevent
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedRole(null)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm cursor-pointer"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              data-lenis-prevent
              onWheel={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto overscroll-contain bg-[#FAF8F5] border-2 border-[#0C2444] rounded-[24px] z-10 shadow-2xl"
            >
              <div className="px-6 py-4 bg-[#0C2444] text-white flex items-center justify-between">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-amber-300 block">
                    BHARAT PLAY FOUNDING TEAM
                  </span>
                  <h3 className="font-display text-lg font-bold">
                    Apply: {selectedRole}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedRole(null)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSubmitWhatsApp} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Role
                  </label>
                  <select
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-800 focus:outline-none focus:border-[#0C2444]"
                  >
                    {FOUNDING_ROLES.map((r) => (
                      <option key={r.id} value={r.title}>
                        {r.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Full Name <span className="text-[#C2410C]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:border-[#0C2444]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Email <span className="text-[#C2410C]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:border-[#0C2444]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={applicantPhone}
                      onChange={(e) => setApplicantPhone(e.target.value)}
                      placeholder="+91 ..."
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:border-[#0C2444]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Why are you excited about Bharat Play? <span className="text-[#C2410C]">*</span>
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={whyExcited}
                    onChange={(e) => setWhyExcited(e.target.value)}
                    placeholder="Share what draws you to our 2047 mission..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:border-[#0C2444]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    How do you make the best fit for this role? <span className="text-[#C2410C]">*</span>
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={whyBestFit}
                    onChange={(e) => setWhyBestFit(e.target.value)}
                    placeholder="Tell us about your skills, experiences, or unconventional path..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:border-[#0C2444]"
                  />
                </div>

                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-2.5 text-xs text-emerald-900">
                  <FileText className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                  <span>
                    <strong>Don&apos;t forget your Resume!</strong> When WhatsApp opens with your pre-filled application, please attach and send your Resume / CV in the same chat.
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#C2410C] hover:bg-[#a3360a] text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Your Application</span>
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
