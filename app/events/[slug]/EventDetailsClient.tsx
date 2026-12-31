"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Ticket,
  Share2,
  ExternalLink,
  Send,
  Download,
  Compass,
  Copy,
  Check,
  Navigation,
  Mail,
  X,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Play,
  Camera,
  Video as VideoIcon,
  Maximize2,
  Utensils,
  Loader2,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
  Lock,
  ShieldCheck,
  CreditCard,
  Lightbulb,
  MonitorOff,
  Dices,
  Cpu,
  GraduationCap,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ScheduledEvent } from "../../data/events";
import { CashfreeCheckout } from "../../checkout/CheckoutClient";

// Cashfree Payment Gateway SDK loader
const loadCashfreeSdk = async (): Promise<CashfreeCheckout | null> => {
  if (typeof window === "undefined") return null;
  if (window.Cashfree) return window.Cashfree;

  return new Promise<CashfreeCheckout | null>((resolve) => {
    const existing = document.querySelector('script[src*="cashfree.js"]');
    if (existing) {
      if (window.Cashfree) {
        resolve(window.Cashfree);
      } else {
        existing.addEventListener("load", () => resolve(window.Cashfree || null));
        setTimeout(() => resolve(window.Cashfree || null), 1500);
      }
      return;
    }

    const script = document.createElement("script");
    script.src = "https://sdk.cashfree.com/js/v3/cashfree.js";
    script.async = true;
    script.onload = () => resolve(window.Cashfree || null);
    script.onerror = () => {
      console.warn("Failed to load Cashfree JS SDK");
      resolve(null);
    };
    document.head.appendChild(script);
  });
};

interface EventDetailsClientProps {
  event: ScheduledEvent;
  otherEvents: ScheduledEvent[];
}

export default function EventDetailsClient({ event, otherEvents }: EventDetailsClientProps) {
  const isNov14Event = event.id === "childrens-day-play-workshop" || event.date.includes("11-14");
  const isBootcamp = event.id === "game-design-bootcamp";
  const [activeBootcampTab, setActiveBootcampTab] = useState<"why-join" | "video" | "location" | "faq">("why-join");
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const cleanEventTitle = (() => {
    let t = event.title;
    if (t.includes(":")) {
      t = t.split(":")[0];
    } else if (t.includes("·")) {
      t = t.split("·")[0];
    } else if (t.includes("×")) {
      t = t.split("×")[0];
    }
    return t.trim();
  })();
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [attendeesCount, setAttendeesCount] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isEnquiring, setIsEnquiring] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isPaidConfirmed, setIsPaidConfirmed] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [activeMediaIndex, setActiveMediaIndex] = useState<number | null>(null);
  const [mediaFilter, setMediaFilter] = useState<"all" | "photos" | "videos">("all");

  // On page mount / browser back: restore draft and check URL query
  useEffect(() => {
    if (typeof window === "undefined") return;

    const timer = setTimeout(() => {
      try {
        const saved = localStorage.getItem("bp_attendee_draft");
        if (saved) {
          const d = JSON.parse(saved);
          if (d.name) setName(d.name);
          if (d.email) setEmail(d.email);
          if (d.phone) setPhone(d.phone);
          if (d.slot && event.slots.includes(d.slot)) setSelectedSlot(d.slot);
          if (d.attendeesCount) setAttendeesCount(d.attendeesCount);
        }
      } catch {}

      const params = new URLSearchParams(window.location.search);
      const orderIdParam = params.get("order_id");
      if (orderIdParam) {
        setIsBookingOpen(true);
        setIsSubmitting(true);
        fetch(`/api/cashfree/verify-payment?order_id=${encodeURIComponent(orderIdParam)}`)
          .then((res) => res.json())
          .then((data) => {
            setIsSubmitting(false);
            try {
              window.history.replaceState({}, "", window.location.pathname);
            } catch {}
            if (data.isPaid) {
              setIsPaidConfirmed(true);
              setIsSubmitted(true);
              setSubmitError(null);
            } else {
              setSubmitError(
                "Payment was not completed or was cancelled. Your seat is not reserved yet. Please review your details and try again."
              );
            }
          })
          .catch(() => {
            setIsSubmitting(false);
          });
      } else if (params.get("open_booking") === "true" || params.get("book") === "true") {
        setIsBookingOpen(true);
      }
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const eventMedia = event.media && event.media.length > 0 ? event.media : [];

  const filteredMedia = eventMedia.filter((item) => {
    if (mediaFilter === "photos") return item.type === "image";
    if (mediaFilter === "videos") return item.type === "video";
    return true;
  });

  // Calculate pricing
  const basePerPax = parseInt(event.price.replace(/[^0-9]/g, "")) || 649;
  const isGroupDiscountApplied = Boolean(
    event.groupDiscount && attendeesCount >= event.groupDiscount.minQty
  );
  const perPax =
    isGroupDiscountApplied && event.groupDiscount
      ? event.groupDiscount.pricePerStudent
      : basePerPax;
  const isFreeEvent = event.price.toLowerCase().includes("free");
  const totalPayableAmount = isNov14Event
    ? attendeesCount * 649
    : isFreeEvent
    ? 0
    : attendeesCount * perPax;

  // Validate form
  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!name.trim()) errs.name = "Please enter your name";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = "Please enter a valid email address";
    }
    const cleanPhone = phone.replace(/[^0-9]/g, "");
    if (!cleanPhone || cleanPhone.length < 10) {
      errs.phone = "Please enter a valid 10-digit mobile number";
    }
    if (!selectedSlot || !selectedSlot.trim()) {
      errs.slot = "Please select your preferred slot";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // WhatsApp Enquiry Flow - Requires Entered Details & Saves Directly to CRM First
  const handleEnquireNow = async () => {
    if (!validate() || isSubmitting || isEnquiring) return;

    setIsEnquiring(true);
    setSubmitError(null);

    // Persist draft to local storage
    try {
      localStorage.setItem(
        "bp_attendee_draft",
        JSON.stringify({ name, email, phone, slot: selectedSlot, attendeesCount })
      );
    } catch {}

    const cleanPhone = phone.replace(/[^0-9]/g, "").slice(-10);
    const activeSlot = selectedSlot || event.slots[0] || "Standard Slot";
    const orderId = `bp_enq_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

    // Save lead/enquiry to CRM in the background (non-blocking for instant UX)
    fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        fullName: name.trim(),
        email: email.trim().toLowerCase(),
        phone: cleanPhone,
        members: attendeesCount === 1 ? "1 Member (Solo)" : `${attendeesCount} Members (Group)`,
        slot: activeSlot,
        totalPayable: totalPayableAmount,
        paymentStatus: "NOT PAID",
        orderId,
        eventTitle: `${event.title} (${event.formattedDate})`,
        source: `Event WhatsApp Enquiry - ${event.title}`,
        orderType: "event_booking",
      }),
    }).catch((crmErr) => console.warn("CRM lead sync notice on enquiry:", crmErr));
    setIsEnquiring(false);

    const venueDisplay = `${event.venue}${
      event.city && !event.venue.toLowerCase().includes(event.city.toLowerCase())
        ? `, ${event.city}`
        : ""
    }`;
    const attendeesLabel =
      attendeesCount === 1 ? "1 Person (Solo)" : `${attendeesCount} Participants (Group)`;

    const lines: string[] = [
      `*Hi Bharat Play Team!*`,
      ``,
      `I'm interested in the *${event.title}* session and wanted to know more about the game experience and what we will be exploring.`,
      ``,
      `*SESSION OF INTEREST*`,
      `• *Event:* ${event.title}`,
      `• *Game:* ${event.game}`,
      `• *Date:* ${event.formattedDate}`,
      `• *Time:* ${event.time}`,
      `• *Slot:* ${activeSlot}`,
      `• *Venue:* ${venueDisplay}`,
      ``,
      `*ATTENDEES*`,
      `• *Planning For:* ${attendeesLabel}`,
      ``,
      `*MY DETAILS*`,
      `• *Name:* ${name.trim()}`,
      `• *Phone:* ${cleanPhone}`,
      `• *Email:* ${email.trim()}`,
      ``,
      `Could you tell me more about how the game plays, the challenges we'll tackle, and who this session is best suited for?`,
    ];

    const waText = lines.join("\r\n");
    const waUrl = `https://api.whatsapp.com/send?phone=918237132553&text=${encodeURIComponent(waText)}`;
    
    // Switch modal to the confirmed enquiry receipt showing NOT PAID
    setIsPaidConfirmed(false);
    setIsSubmitted(true);

    if (typeof window !== "undefined") {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }
  };

  // Cashfree Direct Online Payment Flow
  const handleCashfreePayNow = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError(null);

    // Save draft
    try {
      localStorage.setItem(
        "bp_attendee_draft",
        JSON.stringify({ name, email, phone, slot: selectedSlot, attendeesCount })
      );
    } catch {}

    // If entry is FREE, no payment gateway is needed -> directly confirm registration & sync CRM in background
    if (isFreeEvent || totalPayableAmount <= 0) {
      const cleanPhone = phone.replace(/[^0-9]/g, "").slice(-10);
      const activeSlot = selectedSlot || event.slots[0] || "Standard Slot";
      const orderId = `bp_free_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

      fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          fullName: name.trim(),
          email: email.trim().toLowerCase(),
          phone: cleanPhone,
          members: attendeesCount === 1 ? "1 Member (Solo)" : `${attendeesCount} Members (Group)`,
          slot: activeSlot,
          totalPayable: 0,
          paymentStatus: "PAID",
          orderId,
          eventTitle: `${event.title} (${event.formattedDate})`,
          source: `Free Event Registration - ${event.title}`,
          orderType: "event_booking",
        }),
      }).catch((err) => console.warn("Free registration CRM sync notice:", err));

      setIsPaidConfirmed(true);
      setIsSubmitted(true);
      setIsSubmitting(false);
      return;
    }

    try {
      const cleanPhone = phone.replace(/[^0-9]/g, "").slice(-10);
      const exactReturnUrl =
        typeof window !== "undefined"
          ? `${window.location.origin}/events/${event.id}?order_id={order_id}`
          : undefined;

      const orderPayload = {
        orderType: "event_booking",
        eventId: event.id,
        eventSlug: event.id,
        eventTitle: event.title,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: cleanPhone,
        attendeesCount: attendeesCount,
        slot: selectedSlot || event.slots[0] || "Standard Slot",
        amount: totalPayableAmount,
        returnUrl: exactReturnUrl,
        notes: `Event: ${event.title} | Slot: ${selectedSlot} | Attendees: ${attendeesCount}`,
      };

      const res = await fetch("/api/cashfree/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderPayload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to initialize payment gateway");
      }

      const { paymentSessionId, orderId, cashfreeEnv, paymentUrl } = data;
      const CashfreeFactory = await loadCashfreeSdk();

      if (paymentSessionId && CashfreeFactory) {
        try {
          const cashfree = CashfreeFactory({
            mode: cashfreeEnv === "production" ? "production" : "sandbox",
          });

          cashfree
            .checkout({
              paymentSessionId,
              redirectTarget: "_modal",
            })
            .then(async (result: any) => {
              setIsSubmitting(false);

              if (result?.error) {
                setSubmitError(
                  result.error.message ||
                    "Payment was cancelled. Your seat is not reserved yet. Please review your details and click below to try again."
                );
              } else {
                try {
                  const vRes = await fetch(
                    `/api/cashfree/verify-payment?order_id=${encodeURIComponent(orderId)}`
                  );
                  const vData = await vRes.json();
                  if (vData.isPaid) {
                    setIsPaidConfirmed(true);
                    setIsSubmitted(true);
                    setSubmitError(null);
                  } else {
                    setSubmitError(
                      "Payment could not be verified yet. If money was debited, our team will confirm your seat promptly."
                    );
                  }
                } catch {
                  setIsSubmitted(true);
                }
              }
            })
            .catch((checkoutErr: any) => {
              console.warn("Cashfree checkout error:", checkoutErr);
              setIsSubmitting(false);
              if (paymentUrl) {
                window.location.href = paymentUrl;
              } else {
                setSubmitError("Failed to open payment modal. Please try again.");
              }
            });
          return;
        } catch (modalErr) {
          console.warn("Cashfree modal launch error:", modalErr);
        }
      }

      if (paymentUrl) {
        window.location.href = paymentUrl;
        return;
      }

      throw new Error("Unable to open payment gateway session");
    } catch (err: any) {
      console.error("Cashfree event payment error:", err);
      setIsSubmitting(false);
      setSubmitError(err.message || "Failed to connect to payment gateway. Please try again or use Enquire Now.");
    }
  };

  const downloadCalendarFile = () => {
    const startTimeFormatted = event.date.replace(/-/g, "") + "T103000Z";
    const endTimeFormatted = event.date.replace(/-/g, "") + "T133000Z";

    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Bharat Play//Event Schedule//EN",
      "BEGIN:VEVENT",
      `UID:${event.id}-${Date.now()}@bharatplay.com`,
      `DTSTAMP:${startTimeFormatted}`,
      `DTSTART:${startTimeFormatted}`,
      `DTEND:${endTimeFormatted}`,
      `SUMMARY:${event.title} - Bharat Play`,
      `DESCRIPTION:${event.description} Slot: ${selectedSlot}`,
      `LOCATION:${event.venueAddress || event.venue}`,
      "STATUS:CONFIRMED",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute("download", `${event.id}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    }
  };

  const handleCopyAddress = () => {
    const fullAddress = `${event.venue}, ${event.venueAddress || ""}, ${event.city}`;
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(fullAddress);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2200);
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `${event.title} · Bharat Play`,
          text: `Join us for ${event.title}! Screen-free serious games & tabletop systems thinking on ${event.formattedDate} at ${event.venue}.`,
          url: window.location.href,
        });
      } catch {
        // User dismiss or unsupported
      }
    } else {
      handleCopyLink();
    }
  };

  // Share Links
  const currentUrl = typeof window !== "undefined" ? window.location.href : `https://bharatplay.com/events/${event.id}`;
  const encodedUrl = encodeURIComponent(currentUrl);
  const shareMessage = [
    `🎲 *Join me for ${event.title}!*`,
    ``,
    `Experience screen-free serious tabletop games & hands-on systems thinking with Bharat Play:`,
    ``,
    `📅 *Date:* ${event.formattedDate}`,
    `⏰ *Time:* ${event.time}`,
    `📍 *Venue:* ${event.venue}${event.city && !event.venue.toLowerCase().includes(event.city.toLowerCase()) ? `, ${event.city}` : ""}`,
    `🎟️ *Pass:* ${event.price}`,
    ``,
    `Reserve your spot here:`,
    `👉 ${currentUrl}`,
  ].join("\n");
  const encodedShareMessage = encodeURIComponent(shareMessage);

  const whatsappShareUrl = `https://api.whatsapp.com/send?text=${encodedShareMessage}`;
  const twitterShareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(`Excited for ${event.title} with @BharatPlay! Hands-on serious tabletop gaming on ${event.formattedDate}. Reserve your pass:`)}&url=${encodedUrl}`;
  const linkedinShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
  const telegramShareUrl = `https://t.me/share/url?url=${encodedUrl}&text=${encodeURIComponent(`${event.title} - Bharat Play Session`)}`;
  const emailShareUrl = `mailto:?subject=${encodeURIComponent(`Invitation: ${event.title} (${event.formattedDate})`)}&body=${encodeURIComponent(`Hi,\n\nI thought you'd love to join this session with Bharat Play:\n\n${event.title}\nDate: ${event.formattedDate} (${event.time})\nVenue: ${event.venue}\nAddress: ${event.venueAddress || event.venue + ", " + event.city}\n\nCheck out the full details and reserve your spot here:\n${currentUrl}\n\nHope to see you there!`)}`;

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-slate-800 pt-24 sm:pt-28 md:pt-32 pb-28 lg:pb-20 selection:bg-orange-500 selection:text-white">
      {/* Subtle Warm Background Glow */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[850px] h-[450px] bg-gradient-to-b from-orange-100/50 via-amber-50/30 to-transparent rounded-full blur-3xl opacity-75" />
      </div>

      {/* Top Bar: Breadcrumb + Action Controls */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-3 relative z-10">
        <div className="flex items-center justify-between gap-4 flex-wrap pb-3 border-b border-amber-200/60 font-mono text-xs uppercase tracking-wider text-slate-500">
          <div className="flex items-center gap-2 flex-wrap">
            <Link href="/" className="hover:text-orange-600 transition-colors">
              HOME
            </Link>
            <span className="text-amber-300">/</span>
            <button
              type="button"
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.dispatchEvent(new CustomEvent("open-events-calendar"));
                }
              }}
              className="hover:text-orange-600 transition-colors cursor-pointer"
            >
              EVENTS
            </button>
            <span className="text-amber-300">/</span>
            <span className="text-orange-600 font-bold truncate max-w-[200px] sm:max-w-none">
              {event.title}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.dispatchEvent(new CustomEvent("open-events-calendar"));
                }
              }}
              className="hidden sm:inline-flex items-center gap-1 text-slate-600 hover:text-orange-600 text-xs font-bold transition-colors cursor-pointer"
            >
              <span>All Sessions →</span>
            </button>

            <button
              type="button"
              onClick={() => setIsShareOpen(true)}
              className="inline-flex items-center gap-1.5 text-slate-600 hover:text-orange-600 text-xs font-bold transition-colors cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>SHARE</span>
            </button>
          </div>
        </div>
      </div>

      {/* =================================================================== */}
      {/* 2-COLUMN BALANCED DASHBOARD: Eliminates Excessive Scrolling        */}
      {/* =================================================================== */}
      <main className="max-w-[1240px] mx-auto px-4 sm:px-6 relative z-10 mt-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          
          {/* =============================================================== */}
          {/* LEFT COLUMN: HERO, HIGHLIGHTS & LOCATION GUIDE (7 COLS)         */}
          {/* =============================================================== */}
          <div className="lg:col-span-7 space-y-6">

            {/* 1. HERO CARD */}
            <section
              className="bg-white rounded-[24px] border-2 border-[#C2410C] p-6 sm:p-8 relative overflow-hidden"
              style={{ boxShadow: "8px 8px 0px #C2410C" }}
            >
              {/* Eyebrow Header (Clean, No AI Pills, No Unneeded Tags) */}
              <div className="flex items-center gap-2 text-xs font-mono text-slate-500 uppercase tracking-wider mb-3">
                {event.city && (
                  <>
                    <span className="font-bold text-[#0C2444]">{event.city}</span>
                    <span className="text-slate-300">/</span>
                  </>
                )}
                <span>{event.formattedDate.split(",")[0]}</span>
                {event.status === "conducted" && (
                  <>
                    <span className="text-slate-300">/</span>
                    <span className="text-slate-600 font-bold">Concluded</span>
                  </>
                )}
              </div>

              {/* Big Partner Collaboration Header (Above title so text flows naturally below) */}
              {event.collaborator && (
                <div className="mb-5 pb-5 border-b border-slate-100 flex items-center gap-4 relative z-10">
                  {event.collaborator.url ? (
                    <a
                      href={event.collaborator.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Visit ${event.collaborator.name} website`}
                      className="group/partner-badge flex items-center gap-3.5 sm:gap-4 p-1.5 sm:p-2 -m-1.5 sm:-m-2 rounded-2xl hover:bg-slate-50/80 transition-all cursor-pointer"
                    >
                      <div className="p-2 sm:p-2.5 bg-white border-2 border-slate-200/90 rounded-2xl shadow-xs shrink-0 group-hover/partner-badge:border-[#C2410C] group-hover/partner-badge:shadow-sm transition-all">
                        <img
                          src={event.collaborator.logo}
                          alt={event.collaborator.name}
                          className="h-12 sm:h-16 md:h-20 w-auto max-w-[180px] sm:max-w-[240px] object-contain transition-transform group-hover/partner-badge:scale-105"
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 mb-1">
                          <span className="w-2 h-2 rounded-full bg-[#C2410C] animate-pulse" />
                          <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider text-[#C2410C]">
                            OFFICIAL COLLABORATION
                          </span>
                        </div>
                        <span className="text-sm sm:text-base md:text-lg font-black text-slate-900 group-hover/partner-badge:text-[#C2410C] transition-colors block leading-tight">
                          In Collaboration with {event.collaborator.name} ↗
                        </span>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-center gap-3.5 sm:gap-4">
                      <div className="p-2 sm:p-2.5 bg-white border-2 border-slate-200/90 rounded-2xl shadow-xs shrink-0">
                        <img
                          src={event.collaborator.logo}
                          alt={event.collaborator.name}
                          className="h-12 sm:h-16 md:h-20 w-auto max-w-[180px] sm:max-w-[240px] object-contain"
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 mb-1">
                          <span className="w-2 h-2 rounded-full bg-[#C2410C] animate-pulse" />
                          <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider text-[#C2410C]">
                            OFFICIAL COLLABORATION
                          </span>
                        </div>
                        <span className="text-sm sm:text-base md:text-lg font-black text-slate-900 block leading-tight">
                          In Collaboration with {event.collaborator.name}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Headline / Title */}
              <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight leading-tight mb-3 relative z-10">
                {event.title}
              </h1>

              {/* Tagline / Brief Description */}
              <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed mb-6 relative z-10">
                {event.description}
              </p>

              {/* 4 Details Boxes — Clean Structured Boxes, No Word Truncation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-slate-100 relative z-10">
                <div className="p-3 sm:p-3.5 rounded-xl bg-[#FAF8F5] border border-amber-200/60 flex flex-col justify-center">
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                    DATE
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-900 block mt-1 leading-snug">
                    {event.formattedDate}
                  </span>
                </div>

                <div className="p-3 sm:p-3.5 rounded-xl bg-[#FAF8F5] border border-amber-200/60 flex flex-col justify-center">
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                    TIME
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-900 block mt-1 leading-snug">
                    {event.duration || event.time}
                  </span>
                </div>

                <div className="p-3 sm:p-3.5 rounded-xl bg-[#FAF8F5] border border-amber-200/60 flex flex-col justify-center">
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                    AGE
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-900 block mt-1 leading-snug">
                    {event.ageGroup || "All Ages"}
                  </span>
                </div>

                <div className="p-3 sm:p-3.5 rounded-xl bg-[#FAF8F5] border border-amber-200/60 flex flex-col justify-center">
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                    VENUE
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-900 block mt-1 leading-snug">
                    {event.venue}
                  </span>
                </div>
              </div>

              {/* Highlighted Sunday / Session Dates Strip */}
              {event.sessionDates && event.sessionDates.length > 0 && (
                <div className="mt-4 p-3 rounded-xl bg-amber-50/90 border border-amber-300/80 flex flex-wrap items-center gap-1.5 relative z-10">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#C2410C] text-white font-mono text-[10px] font-bold uppercase tracking-wider mr-1">
                    {event.scheduleHighlight || "Sundays Only"}
                  </span>
                  {event.sessionDates.map((d) => (
                    <span
                      key={d}
                      className="px-2.5 py-0.5 rounded-md bg-white border border-amber-300 text-[#0C2444] font-mono text-xs font-bold shadow-2xs"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              )}

              {/* Special Venue Privilege (Discount on Games) */}
              {event.venueDiscount && (
                <div className="mt-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 font-medium relative z-10">
                  🎁 {event.venueDiscount}
                </div>
              )}

              {/* Early Bird Notice */}
              {event.isEarlyBird && (
                <div className="mt-4 p-3.5 rounded-xl bg-orange-50 border-2 border-orange-300 text-xs sm:text-sm text-orange-950 font-semibold relative z-10">
                  🎟️ {event.priceNote || "Early bird reservations open. Limited cohort capacity."}
                </div>
              )}
            </section>

            {/* COMPACT TABS FOR BOOTCAMP SECTIONS + PARENT FAQ */}
            {isBootcamp && (
              <div className="bg-white rounded-2xl border-2 border-[#0C2444] p-2 shadow-[4px_4px_0px_#0C2444] flex flex-wrap items-center gap-1.5">
                {[
                  { id: "why-join" as const, label: "Why Join" },
                  { id: "video" as const, label: "Video Walkthrough" },
                  { id: "location" as const, label: "Location & Venue" },
                  { id: "faq" as const, label: "Parent FAQ" },
                ].map((tab) => {
                  const isActive = activeBootcampTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveBootcampTab(tab.id)}
                      className={`flex-1 min-w-[115px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#0C2444] text-white shadow-xs"
                          : tab.id === "faq"
                          ? "bg-orange-50 text-[#C2410C] hover:bg-orange-100 border border-orange-200"
                          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                      }`}
                    >
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* 1B. VISUAL BENEFITS & OUTCOMES FOR PARENTS (Game Design Bootcamp) */}
            {isBootcamp && activeBootcampTab === "why-join" && (
              <section
                className="bg-white rounded-[24px] border-2 border-[#C2410C] p-6 sm:p-8 relative overflow-hidden"
                style={{ boxShadow: "8px 8px 0px #C2410C" }}
              >
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-amber-200/70">
                  <div>
                    <span className="text-xs font-mono font-bold uppercase tracking-[0.16em] text-[#C2410C] block mb-1">
                      FOR PARENTS &amp; LEARNERS · AGES 10–16
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                      Why Join &amp; Where It Leads
                    </h2>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-full bg-[#FFF7ED] border border-amber-300 font-mono text-xs font-bold text-[#9A3412]">
                    4 Sundays · Screen-Free
                  </span>
                </div>

                {/* Visual 3-Step Journey Diagram */}
                <div className="mb-7 p-5 rounded-2xl bg-[#FAF8F5] border border-amber-200/80">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                    {/* Step 1: Tabletop Play */}
                    <div className="flex-1 flex items-center sm:flex-col sm:text-center gap-3.5 sm:gap-2.5">
                      <div className="w-13 h-13 rounded-2xl bg-[#FFF7ED] border-2 border-[#C2410C] text-[#C2410C] flex items-center justify-center shrink-0 shadow-[3px_3px_0px_#C2410C]">
                        <Dices className="w-6 h-6 stroke-[1.9]" />
                      </div>
                      <div>
                        <div className="font-display text-sm sm:text-base font-bold text-slate-900">
                          Screen-Free Play
                        </div>
                        <div className="text-xs sm:text-sm text-slate-600">
                          Cards, boards &amp; tokens
                        </div>
                      </div>
                    </div>

                    <ArrowRight className="hidden sm:block w-5 h-5 text-amber-500 shrink-0" />

                    {/* Step 2: Human + AI Skills */}
                    <div className="flex-1 flex items-center sm:flex-col sm:text-center gap-3.5 sm:gap-2.5">
                      <div className="w-13 h-13 rounded-2xl bg-amber-50 border-2 border-[#B45309] text-[#B45309] flex items-center justify-center shrink-0 shadow-[3px_3px_0px_#B45309]">
                        <Lightbulb className="w-6 h-6 stroke-[1.9]" />
                      </div>
                      <div>
                        <div className="font-display text-sm sm:text-base font-bold text-slate-900">
                          Human + AI Skills
                        </div>
                        <div className="text-xs sm:text-sm text-slate-600">
                          Creativity &amp; teamwork
                        </div>
                      </div>
                    </div>

                    <ArrowRight className="hidden sm:block w-5 h-5 text-emerald-600 shrink-0" />

                    {/* Step 3: Future Pathways */}
                    <div className="flex-1 flex items-center sm:flex-col sm:text-center gap-3.5 sm:gap-2.5">
                      <div className="w-13 h-13 rounded-2xl bg-emerald-50 border-2 border-[#15803D] text-[#15803D] flex items-center justify-center shrink-0 shadow-[3px_3px_0px_#15803D]">
                        <Compass className="w-6 h-6 stroke-[1.9]" />
                      </div>
                      <div>
                        <div className="font-display text-sm sm:text-base font-bold text-slate-900">
                          Future Pathways
                        </div>
                        <div className="text-xs sm:text-sm text-slate-600">
                          College &amp; career clarity
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Why Join: Aligned 2-Column Visual Cards */}
                <div className="mb-7">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-slate-500 mb-3.5">
                    WHY JOIN THE BOOTCAMP
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {[
                      {
                        title: "Develops Creativity",
                        desc: "Turn everyday city observations into original playable games.",
                        icon: <Lightbulb className="w-5 h-5" />,
                        badgeClass: "bg-[#FFF7ED] border-amber-300 text-[#C2410C]",
                      },
                      {
                        title: "Screen-Free Learning",
                        desc: "Hands-on sketching, card crafting, and physical board building.",
                        icon: <MonitorOff className="w-5 h-5" />,
                        badgeClass: "bg-emerald-50 border-emerald-300 text-[#15803D]",
                      },
                      {
                        title: "Play-Based & Interactive",
                        desc: "Fun, high-energy table playtesting with peers and facilitators.",
                        icon: <Dices className="w-5 h-5" />,
                        badgeClass: "bg-amber-50 border-amber-300 text-[#B45309]",
                      },
                      {
                        title: "Future Human Skills",
                        desc: "Builds empathy, negotiation, systems thinking, and teamwork.",
                        icon: <Users className="w-5 h-5" />,
                        badgeClass: "bg-emerald-50 border-emerald-300 text-[#15803D]",
                      },
                      {
                        title: "Relevant for the AI Era",
                        desc: "Learn to use AI as a creative art co-pilot while sharpening uniquely human judgment.",
                        spanFull: true,
                        icon: <Cpu className="w-5 h-5" />,
                        badgeClass: "bg-[#FFF7ED] border-[#FDBA74] text-[#C2410C]",
                      },
                    ].map((item) => (
                      <div
                        key={item.title}
                        className={`p-4 rounded-2xl bg-[#FAF8F5] border border-amber-200/80 hover:border-amber-300 transition-colors flex items-start gap-3.5 ${
                          item.spanFull ? "sm:col-span-2" : ""
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${item.badgeClass}`}>
                          {item.icon}
                        </div>
                        <div>
                          <h4 className="font-display text-base font-bold text-slate-900 leading-snug">
                            {item.title}
                          </h4>
                          <p className="text-sm text-slate-600 leading-relaxed mt-0.5">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* How It Helps Learners: 2 Equal-Height Visual Outcome Cards */}
                <div className="pt-5 border-t border-amber-200/70">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-slate-500 mb-3.5">
                    HOW IT HELPS LEARNERS
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="p-5 rounded-2xl bg-emerald-50/60 border-2 border-emerald-300/80 flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-[#15803D] text-white flex items-center justify-center shrink-0 shadow-xs">
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-display text-base font-bold text-slate-900 leading-snug">
                          Discover Higher-Ed Programs
                        </h4>
                        <p className="text-sm text-slate-700 leading-relaxed mt-1">
                          Early exposure to design, urban studies, behavioral science, and game technology.
                        </p>
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-[#FFF7ED] border-2 border-[#FDBA74] flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-[#C2410C] text-white flex items-center justify-center shrink-0 shadow-xs">
                        <Compass className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-display text-base font-bold text-slate-900 leading-snug">
                          Identify Future Career Pathways
                        </h4>
                        <p className="text-sm text-slate-700 leading-relaxed mt-1">
                          Connect play to high-impact roles in systems design, policy, and product.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* 1C. BOOTCAMP OVERVIEW VIDEO SECTION */}
            {isBootcamp && activeBootcampTab === "video" && (
              <section
                id="bootcamp-video"
                className="bg-white rounded-[24px] border-2 border-[#0C2444] p-6 sm:p-8 relative overflow-hidden"
                style={{ boxShadow: "8px 8px 0px #0C2444" }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-100">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="w-2 h-2 rounded-full bg-[#C2410C] animate-pulse" />
                      <span className="text-xs font-mono font-bold uppercase tracking-[0.16em] text-[#C2410C]">
                        INSIDE THE BOOTCAMP · VIDEO OVERVIEW
                      </span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                      What Happens in the Bootcamp
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      See how students decode existing games, rapidly prototype, playtest, and pitch their original games across 4 Sundays.
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-orange-50 border border-orange-200 font-mono text-xs font-bold text-[#C2410C] inline-flex items-center gap-1.5">
                    <VideoIcon className="w-3.5 h-3.5" />
                    Bootcamp Walkthrough
                  </span>
                </div>

                <div className="rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 shadow-sm">
                  <video
                    src="/bootcamp.mp4"
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full max-h-[520px] object-contain bg-black"
                  >
                    Your browser does not support the video tag.
                  </video>
                </div>
              </section>
            )}

            {/* 1D. PARENT FAQ SECTION (Game Design Bootcamp) */}
            {isBootcamp && activeBootcampTab === "faq" && (
              <section
                id="parent-faq"
                className="bg-white rounded-[24px] border-2 border-[#0C2444] p-6 sm:p-8 relative overflow-hidden shadow-[6px_6px_0px_#0C2444] sm:shadow-[8px_8px_0px_#0C2444]"
              >
                <div className="pb-4 mb-5 border-b border-slate-200">
                  <span className="text-xs font-mono font-bold uppercase tracking-[0.16em] text-[#C2410C] block mb-1">
                    FREQUENTLY ASKED QUESTIONS
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                    Parent &amp; Learner FAQ
                  </h2>
                </div>

                <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl overflow-hidden bg-white">
                  {[
                    {
                      q: "Is my child going to be glued to a laptop?",
                      a: (
                        <>
                          <p>
                            Not at all. The heart of this bootcamp is <strong>tabletop and hands-on</strong>. They play <strong>physical games, explore Indian cities</strong> through critical lenses, and turn them into creative playful artefacts using simple everyday materials.
                          </p>
                          <p className="mt-2">
                            We use AI only as a <strong>creative partner</strong> for art and visuals—and a PC/printer right at the end for their <strong>poster and video reel</strong>.
                          </p>
                        </>
                      ),
                    },
                    {
                      q: "My child is quiet. Will they feel left out?",
                      a: (
                        <>
                          <p>
                            Shy kids often <strong>thrive the most</strong> here. They work in <strong>small teams of 2–3</strong>, where every voice shapes the game.
                          </p>
                          <p className="mt-2">
                            Because they are not giving a stiff speech—just collaborate with peers, co-create creative games, and walk our jury through a game they <strong>built themselves—confidence grows naturally</strong>.
                          </p>
                        </>
                      ),
                    },
                    {
                      q: "Is it just a certificate, or something real?",
                      a: (
                        <>
                          <p className="mb-2">They walk away with a tangible portfolio:</p>
                          <ul className="space-y-1 list-disc pl-5">
                            <li>Design their first original creative game.</li>
                            <li>Custom boards, cards, tokens &amp; AI-assisted art</li>
                            <li>Design journal, poster &amp; video reel</li>
                            <li>Jury feedback &amp; Participation Certificate</li>
                            <li>In short, take home a world of confidence in making higher educational choices.</li>
                          </ul>
                        </>
                      ),
                    },
                    {
                      q: "How does this program help children in their educational journey?",
                      a: (
                        <>
                          <p className="mb-2">
                            In a world run by AI, only distinctive character &amp; human capabilities set people apart. Throughout this program, they build:
                          </p>
                          <ul className="space-y-1 list-disc pl-5 mb-2">
                            <li>Natural curiosity</li>
                            <li>Critical observation ability</li>
                            <li>Instinct to solve problems</li>
                            <li>Reasoning to frame problem statements</li>
                          </ul>
                          <p>
                            Together, these traits help them discover interests across disciplines and make the right choice in higher education.
                          </p>
                        </>
                      ),
                    },
                    {
                      q: "Does my child need any prior coding or game design experience?",
                      a: (
                        <p>
                          No prior coding, art, or design experience is required. The bootcamp is designed for students aged <strong>10–16 years</strong> and guides them step-by-step from decoding existing award-winning games to prototyping, playtesting, and pitching their own original game.
                        </p>
                      ),
                    },
                    {
                      q: "What if my child misses one of the 4 Sunday sessions?",
                      a: (
                        <p>
                          Since teams collaborate across the 4 Sundays (<strong>Jan 24, Jan 31, Feb 7 &amp; Feb 14, 2027</strong>), our facilitators will help catch your child up with their team and share session highlights so they stay on track for Jury Pitch Day on Feb 14.
                        </p>
                      ),
                    },
                    {
                      q: "Do students need to bring laptops or materials?",
                      a: (
                        <p>
                          All physical prototyping materials—boards, cards, tokens, markers, and craft supplies—are provided at <strong>VIBGYOR Space, Anna Nagar</strong>. Students only need to bring their curiosity and a water bottle.
                        </p>
                      ),
                    },
                    {
                      q: "How do the Early Bird and Group discounts work?",
                      a: (
                        <p>
                          Registrations completed by <strong>Jan 10</strong> enjoy the Early Bird fee of <strong>₹2,700 / person</strong> (regular ₹3,600). If you register a group of <strong>3 or more members</strong>, the Early Bird group rate of <strong>₹2,200 / person</strong> (regular ₹2,700) is applied automatically when you select 3+ seats in the booking form.
                        </p>
                      ),
                    },
                  ].map((item, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div key={idx} className="transition-colors">
                        <button
                          type="button"
                          onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className={`w-full flex items-center justify-between gap-4 px-5 py-4 text-left transition-colors cursor-pointer ${
                            isOpen ? "bg-[#FAF8F5]" : "hover:bg-slate-50"
                          }`}
                        >
                          <span className="font-display text-sm sm:text-base font-bold text-slate-900 leading-snug">
                            {item.q}
                          </span>
                          <ChevronDown
                            className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                              isOpen ? "rotate-180 text-[#C2410C]" : ""
                            }`}
                          />
                        </button>

                        {isOpen && (
                          <div className="px-5 pb-5 pt-1 text-sm text-slate-700 leading-relaxed bg-[#FAF8F5]">
                            {item.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* 2. PHOTOS & VIDEOS SECTION (Only shown if event has actual media) */}
            {eventMedia.length > 0 && (
              <section
                id="photos-and-videos"
                className="bg-white rounded-[24px] border border-amber-200/80 p-6 sm:p-7 shadow-xs relative overflow-hidden"
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-100">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                      <span className="text-xs font-bold uppercase tracking-wider text-orange-600 font-mono">
                        LIVE FOOTAGE &amp; GALLERY
                      </span>
                    </div>
                    <h2 className="font-display text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                      PHOTOS &amp; VIDEOS
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
                      Authentic moments, live tabletop gameplay, and participant action from our sessions.
                    </p>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    {event.linkedinUrl && (
                      <a
                        href={event.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0A66C2] hover:bg-[#084e96] text-white text-xs font-bold shadow-xs transition-all"
                      >
                        <VideoIcon className="w-3.5 h-3.5" />
                        <span>LinkedIn Video</span>
                        <ExternalLink className="w-3 h-3 opacity-80" />
                      </a>
                    )}

                    {event.instagramUrl && (
                      <a
                        href={event.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#C2410C] hover:bg-[#a3360a] text-white text-xs font-bold shadow-xs transition-all"
                      >
                        <Camera className="w-3.5 h-3.5" />
                        <span>Instagram Post</span>
                        <ExternalLink className="w-3 h-3 opacity-80" />
                      </a>
                    )}

                    {/* Filter Pills - Solid Matte */}
                    <div className="inline-flex rounded-xl bg-slate-100 p-1 text-xs font-bold font-mono">
                      <button
                        type="button"
                        onClick={() => setMediaFilter("all")}
                        className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                          mediaFilter === "all"
                            ? "bg-[#0C2444] text-white shadow-2xs"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        All ({eventMedia.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setMediaFilter("photos")}
                        className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                          mediaFilter === "photos"
                            ? "bg-[#0C2444] text-white shadow-2xs"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        Photos ({eventMedia.filter((m) => m.type === "image").length})
                      </button>
                      {eventMedia.some((m) => m.type === "video") && (
                        <button
                          type="button"
                          onClick={() => setMediaFilter("videos")}
                          className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                            mediaFilter === "videos"
                              ? "bg-[#0C2444] text-white shadow-2xs"
                              : "text-slate-600 hover:text-slate-900"
                          }`}
                        >
                          Videos ({eventMedia.filter((m) => m.type === "video").length})
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Media Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {filteredMedia.map((item, idx) => {
                    const originalIndex = eventMedia.findIndex((m) => m.url === item.url);
                    const isVideo = item.type === "video";

                    return (
                      <div
                        key={idx}
                        onClick={() => setActiveMediaIndex(originalIndex >= 0 ? originalIndex : idx)}
                        className="group relative aspect-square rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 cursor-pointer shadow-2xs hover:shadow-md transition-all hover:scale-[1.02]"
                      >
                        {isVideo ? (
                          <div className="relative w-full h-full bg-slate-950 flex items-center justify-center">
                            {item.poster ? (
                              <img
                                src={item.poster}
                                alt={item.title}
                                className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                              />
                            ) : (
                              <video
                                src={item.url}
                                className="w-full h-full object-cover opacity-75"
                                preload="metadata"
                                muted
                              />
                            )}

                            {/* Glowing Play Icon Overlay */}
                            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 flex items-center justify-center transition-colors">
                              <div className="w-12 h-12 rounded-full bg-orange-600/95 group-hover:bg-orange-500 group-hover:scale-110 text-white flex items-center justify-center shadow-lg transition-all">
                                <Play className="w-5 h-5 ml-0.5 fill-white" />
                              </div>
                            </div>

                            <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-xs text-white text-[10px] font-mono font-bold flex items-center gap-1">
                              <VideoIcon className="w-3 h-3 text-red-400" />
                              <span>VIDEO</span>
                            </span>
                          </div>
                        ) : (
                          <div className="relative w-full h-full">
                            <img
                              src={item.url}
                              alt={item.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2.5">
                              <span className="text-[11px] text-white font-medium truncate block">
                                {item.title}
                              </span>
                            </div>

                            <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-xs text-white text-[10px] font-mono font-bold flex items-center gap-1">
                              <Camera className="w-3 h-3 text-amber-300" />
                              <span>PHOTO</span>
                            </span>
                          </div>
                        )}

                        {/* Expand Icon */}
                        <div className="absolute top-2 right-2 w-7 h-7 rounded-lg bg-black/50 text-white opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                          <Maximize2 className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Instagram Session Caption / Attribution */}
                <div className="mt-4 p-3.5 rounded-xl bg-orange-50/70 border border-orange-200/60 flex items-start gap-3">
                  <div className="text-xs text-slate-700 leading-relaxed">
                    <strong className="text-slate-900 block font-semibold mb-0.5">
                      Live from Bharat Play Experience Sessions
                    </strong>
                    <p className="text-slate-600">
                      Featuring real tabletop game setups, participant collaborations, and live debrief sessions across Chennai and partner institutions.
                    </p>
                  </div>
                </div>
              </section>
            )}

            {/* 3. LOCATION & VENUE GUIDE (Compact & Clear with Map) */}
            {(!isBootcamp || activeBootcampTab === "location") && (
            <section
              id="location-guide"
              className="bg-white rounded-[24px] border-2 border-[#12352B] p-6 sm:p-7 relative overflow-hidden"
              style={{ boxShadow: "8px 8px 0px #12352B" }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-4 border-b border-slate-200">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 font-mono">
                      LOCATION &amp; VENUE
                    </span>
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                    {event.venue}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {copiedAddress ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-700 font-bold">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-slate-500" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>

                  {event.mapUrl && (
                    <a
                      href={event.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#0C2444] hover:bg-[#12352B] text-white text-xs font-bold transition-colors shadow-2xs"
                    >
                      <Navigation className="w-3.5 h-3.5 text-amber-300" />
                      <span>Google Maps</span>
                      <ExternalLink className="w-3 h-3 opacity-75" />
                    </a>
                  )}
                </div>
              </div>

              <div className="space-y-3.5">
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  📍 <strong className="text-slate-900">{event.venue}</strong> — {event.venueAddress}
                </p>

                {/* Conditional Map or Venue TBA Notice */}
                {event.venue.toLowerCase().includes("announced") ? (
                  <div className="p-5 rounded-2xl bg-amber-50/80 border border-amber-200 text-slate-800 space-y-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-amber-900">
                      <MapPin className="w-4 h-4 text-[#C2410C]" />
                      <span>Venue To Be Announced Closer to the Date</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      The finalized venue will be shared directly with all registered participants via WhatsApp and email closer to the session date.
                    </p>
                    <div className="pt-2 text-xs font-mono font-semibold text-[#0C2444] flex items-center gap-1.5">
                      <span>✓ Priority attendees receive the exact Google Maps location pin and arrival instructions first.</span>
                    </div>
                  </div>
                ) : (
                  /* Embedded Map */
                  <div className="w-full h-52 sm:h-60 rounded-2xl overflow-hidden border border-slate-200 relative shadow-inner bg-slate-100">
                    <iframe
                      title="Event Location Google Map"
                      src={`https://maps.google.com/maps?q=${encodeURIComponent((event.venueAddress || event.venue) + ", " + event.city)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full"
                    />
                    <div className="absolute top-2.5 right-2.5 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full shadow-md border border-slate-200 text-[11px] font-bold text-slate-800 flex items-center gap-1.5 pointer-events-none">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                      <span>{event.venue} · {event.city}</span>
                    </div>
                  </div>
                )}

                <div className="pt-1 flex items-center justify-between flex-wrap gap-2 text-xs">
                  {event.mapUrl ? (
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent((event.venueAddress || event.venue) + " " + event.city)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-emerald-800 hover:text-emerald-950 font-bold underline"
                    >
                      <Compass className="w-3.5 h-3.5" />
                      <span>Get Turn-by-Turn Directions</span>
                    </a>
                  ) : (
                    <span className="text-slate-500 font-mono text-[11px]">
                      Directions sent with venue announcement
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => setIsShareOpen(true)}
                    className="text-slate-500 hover:text-slate-800 font-semibold"
                  >
                    Share event →
                  </button>
                </div>
              </div>
            </section>
            )}

          </div>

          {/* =============================================================== */}
          {/* RIGHT COLUMN: STICKY BOOKING CARD & PASS WIDGET (5 COLS)        */}
          {/* =============================================================== */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            
            {/* PHYSICAL OFFSET NAVY BOOKING CARD */}
            <div
              className="bg-white rounded-[24px] border-2 border-[#0C2444] p-6 sm:p-7 relative overflow-hidden"
              style={{ boxShadow: "10px 10px 0px #0C2444" }}
            >
              {/* Top Header Strip */}
              <div className="flex items-start justify-between pb-4 border-b border-slate-100 mb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                      ADMISSION
                    </span>
                    {event.isEarlyBird && (
                      <span className="px-2 py-0.5 rounded-full bg-[#C2410C] text-white font-mono text-[10px] font-bold uppercase tracking-wider">
                        EARLY BIRD · TILL JAN 10
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 flex flex-wrap items-baseline gap-2">
                    <span className="font-display text-2xl sm:text-3xl font-black text-[#0C2444]">
                      {event.price}
                    </span>
                    {event.regularPrice && (
                      <span className="font-display text-base sm:text-lg font-bold text-slate-400 line-through">
                        {event.regularPrice}
                      </span>
                    )}
                  </div>
                </div>

                <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center text-xl shrink-0">
                  🎟️
                </div>
              </div>

              {event.groupDiscount && (
                <div className="mb-4 p-3.5 rounded-2xl bg-[#FFF7ED] border-2 border-[#FDBA74] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-700">Individual (Early Bird)</span>
                    <span className="font-display font-black text-[#0C2444]">
                      {event.price.replace(" / Student", "")}
                      {event.regularPrice && (
                        <span className="ml-1.5 text-slate-400 line-through font-semibold">
                          {event.regularPrice}
                        </span>
                      )}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-2 border-t border-amber-200/80">
                    <span className="font-bold text-[#C2410C]">
                      Group ({event.groupDiscount.minQty}+ members)
                    </span>
                    <span className="font-display font-black text-[#15803D]">
                      ₹{event.groupDiscount.pricePerStudent.toLocaleString("en-IN")} / person
                      <span className="ml-1.5 text-slate-400 line-through font-semibold">
                        ₹2,700
                      </span>
                    </span>
                  </div>
                </div>
              )}

              {/* Key Event Snapshot Details */}
              <div className="space-y-3 mb-5 text-xs">
                {/* Date */}
                <div className="flex items-start gap-3 p-3 rounded-xl bg-[#FAF8F5] border border-amber-200/50">
                  <Calendar className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-800 block">{event.formattedDate}</span>
                    <span className="text-slate-500 text-[11px]">{event.time}</span>
                  </div>
                </div>

                {/* Venue */}
                <div className="flex items-start gap-3 p-3 rounded-xl bg-[#FAF8F5] border border-amber-200/50">
                  <MapPin className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-800 block leading-snug">{event.venue}</span>
                    <span className="text-slate-500 text-[11px] block mt-0.5">{event.venueAddress || event.city}</span>
                  </div>
                </div>

                {/* Capacity */}
                <div className="flex items-start gap-3 p-3 rounded-xl bg-[#FAF8F5] border border-amber-200/50">
                  <Users className="w-4 h-4 text-[#0C2444] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-800 block">{event.capacity}</span>
                    <span className="text-slate-500 text-[11px]">Limited seats for curated gameplay</span>
                  </div>
                </div>

                {/* Collaboration Partner */}
                {event.collaborator && (
                  <div className="p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-3 shadow-2xs">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-slate-50 border border-slate-200 p-1 flex items-center justify-center shrink-0">
                        <img
                          src={event.collaborator.logo}
                          alt={event.collaborator.name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                          Collaborated with
                        </span>
                        <span className="text-xs font-bold text-slate-900 block truncate">
                          {event.collaborator.name}
                        </span>
                      </div>
                    </div>
                    {event.collaborator.url && (
                      <a
                        href={event.collaborator.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] font-bold text-[#C2410C] hover:underline shrink-0"
                      >
                        Visit ↗
                      </a>
                    )}
                  </div>
                )}
              </div>

              {/* Available Slots Preview */}
              <div className="mb-5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block font-mono mb-2">
                  Session Slots:
                </span>
                <div className="space-y-1.5">
                  {event.slots.map((slot, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <span className="font-medium truncate">{slot}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Primary Action Button - Solid Matte Saffron */}
              {event.status === "conducted" ? (
                <div className="space-y-3">
                  <div className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-slate-100 border border-slate-300 text-slate-600 font-display text-sm font-bold uppercase tracking-wider">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>THIS EVENT HAS CONCLUDED</span>
                  </div>
                  <Link
                    href="/checkout?game=city-runners"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#C2410C] hover:bg-[#a3360a] text-white font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-xs"
                  >
                    <span>BUY CITY RUNNERS BOARD GAME</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitting(false);
                      setIsBookingOpen(true);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-full bg-[#C2410C] hover:bg-[#a3360a] text-white font-display text-base font-bold shadow-md shadow-orange-500/20 hover:scale-[1.01] active:scale-[0.98] transition-all cursor-pointer"
                  >
                    <Ticket className="w-5 h-5 text-white" />
                    <span>BOOK NOW</span>
                  </button>

                  {/* Sub-text reassurance */}
                  <div className="mt-3 text-center">
                    <p className="text-[11px] text-slate-500 flex items-center justify-center gap-1.5 font-mono">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Instant online reservation &amp; seat confirmation
                    </p>
                  </div>
                </>
              )}

              {/* Payment & Food & Beverages Info Callout for 14th Nov Event (Text only) */}
              {isNov14Event && (
                <div className="mt-4 p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-950">
                  <div className="flex items-center justify-between gap-1.5 font-bold mb-1.5 text-brand-navy">
                    <div className="flex items-center gap-1.5">
                      <Utensils className="w-3.5 h-3.5 text-[#15803D]" />
                      <span className="uppercase tracking-wider font-mono text-[11px]">Pricing &amp; Payment:</span>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white font-mono text-[10px] font-black uppercase tracking-wider">
                      💵 PAY AT VENUE
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-700 leading-snug">
                    Price is <strong>INR 649 / pax</strong> (₹500 workshop + <strong>₹149 redeemed on Food &amp; Beverages at cafe</strong>). <strong>Pay at the venue upon arrival</strong> (UPI, Cards, Cash accepted at cafe). Click <strong>&quot;RESERVE YOUR SEAT&quot;</strong> above to confirm directly via WhatsApp!
                  </p>
                </div>
              )}

              {/* Secondary Action Row: Share + Calendar */}
              <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsShareOpen(true)}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5 text-orange-500" />
                  <span>Share Event</span>
                </button>

                <button
                  type="button"
                  onClick={downloadCalendarFile}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[#0C2444]" />
                  <span>Add Calendar</span>
                </button>
              </div>
            </div>


          </div>

        </div>

        {/* =============================================================== */}
        {/* OTHER UPCOMING SESSIONS (If available)                          */}
        {/* =============================================================== */}
        {otherEvents && otherEvents.length > 0 && (
          <div className="mt-12 pt-8 border-t border-amber-200/60">
            <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
              <div>
                <span className="text-[11px] font-mono font-bold uppercase text-orange-600 block mb-0.5">
                  COMMUNITY SCHEDULE
                </span>
                <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                  Other Upcoming Sessions (Aligned by Time)
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <Link
                  href="/events"
                  className="text-xs font-bold text-[#0C2444] hover:text-orange-600 uppercase font-mono transition-colors"
                >
                  All Events Schedule →
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    if (typeof window !== "undefined") {
                      window.dispatchEvent(new CustomEvent("open-events-calendar"));
                    }
                  }}
                  className="text-xs font-bold text-orange-600 hover:text-orange-700 uppercase font-mono cursor-pointer"
                >
                  Calendar View
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {otherEvents.map((other) => (
                <Link
                  key={other.id}
                  href={`/events/${other.id}`}
                  className="p-4 rounded-2xl bg-white border border-amber-200/80 hover:border-[#0C2444] transition-all hover:-translate-y-0.5 shadow-2xs group flex flex-col justify-between"
                >
                  <div>
                    {/* Aligned Time & Date Header */}
                    <div className="flex items-center justify-between gap-1.5 mb-2.5">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#0C2444] text-white text-[10px] font-mono font-bold">
                        <Clock className="w-3 h-3 text-amber-300" />
                        <span>{other.time}</span>
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-orange-600 font-mono">
                        {other.formattedDate.split(",")[0]}
                      </span>
                    </div>

                    <h4 className="font-display text-sm font-bold text-slate-900 group-hover:text-orange-600 transition-colors leading-snug mb-1">
                      {other.title}
                    </h4>

                    <div className="text-[11px] font-medium text-slate-500 mb-1.5 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-orange-500 shrink-0" />
                      <span className="truncate">{other.venue}</span>
                    </div>

                    <p className="text-xs text-slate-500 line-clamp-2">
                      {other.description}
                    </p>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="font-bold text-[#0C2444]">
                      {other.price.includes("649") ? "₹649" : other.price}
                    </span>
                    <span className="text-orange-600 font-semibold group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                      Reserve Seat <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* =================================================================== */}
      {/* BOOKING MODAL: Themed in Navy Blue (#0C2444)                        */}
      {/* =================================================================== */}
      <AnimatePresence>
        {isBookingOpen && (
          <div
            className="fixed inset-0 z-[120] flex items-center justify-center p-2.5 sm:p-6 overflow-y-auto"
            data-lenis-prevent
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                if (!isSubmitted) setIsBookingOpen(false);
              }}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm cursor-pointer"
            />

            {/* Modal Container: Navy Blue Outline & Responsive Hard Shadow */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: "spring", duration: 0.35, bounce: 0.15 }}
              data-lenis-prevent
              onWheel={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto overscroll-contain bg-[#FAF8F5] border-2 border-[#0C2444] rounded-[22px] sm:rounded-[26px] z-10 shadow-xl sm:[box-shadow:12px_12px_0px_#0C2444]"
            >
              {!isSubmitted ? (
                /* ========================================================= */
                /* STEP 1: NAVY BLUE REGISTRATION FORM                       */
                /* ========================================================= */
                <div>
                  {/* Navy Blue Header */}
                  <div className="px-4 py-3.5 sm:px-6 sm:py-4 bg-gradient-to-r from-[#0C2444] via-[#13335c] to-[#0C2444] text-white flex items-center justify-between">
                    <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 pr-3">
                      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white/10 text-sky-300 flex items-center justify-center shrink-0">
                        <Ticket className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-sky-200 block">
                          {event.badge?.toLowerCase().includes("early bird")
                            ? "EARLY BIRD RESERVATION"
                            : event.price.toLowerCase().includes("free")
                            ? "FREE REGISTRATION"
                            : "SEAT RESERVATION"}
                        </span>
                        <h3 className="font-display text-base sm:text-xl font-bold tracking-tight text-white leading-tight truncate">
                          {cleanEventTitle}
                        </h3>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsBookingOpen(false)}
                      className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-lg transition-colors cursor-pointer shrink-0"
                      aria-label="Close modal"
                    >
                      &times;
                    </button>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleCashfreePayNow} className="p-4 sm:p-6 space-y-3.5 sm:space-y-4">
                    {/* Full Name - John Doe placeholder */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                        Your Full Name <span className="text-[#0C2444] font-bold">*</span>
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
                        }}
                        placeholder="e.g. John Doe"
                        className={`w-full px-4 py-3 rounded-xl border text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none transition-all ${
                          errors.name
                            ? "border-red-400 bg-red-50/40"
                            : "border-sky-200 focus:border-[#0C2444] focus:ring-4 focus:ring-sky-100 bg-white"
                        }`}
                      />
                      {errors.name && (
                        <p className="text-xs text-red-600 mt-1">{errors.name}</p>
                      )}
                    </div>

                    {/* Email ID & Phone Number */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Email ID <span className="text-[#0C2444] font-bold">*</span>
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
                          }}
                          placeholder="name@example.com"
                          className={`w-full px-4 py-3 rounded-xl border text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none transition-all ${
                            errors.email
                              ? "border-red-400 bg-red-50/40"
                              : "border-sky-200 focus:border-[#0C2444] focus:ring-4 focus:ring-sky-100 bg-white"
                          }`}
                        />
                        {errors.email && (
                          <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                          Phone Number <span className="text-[#0C2444] font-bold">*</span>
                        </label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (errors.phone) setErrors((prev) => ({ ...prev, phone: "" }));
                          }}
                          placeholder="10-digit mobile"
                          className={`w-full px-4 py-3 rounded-xl border text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none transition-all ${
                            errors.phone
                              ? "border-red-400 bg-red-50/40"
                              : "border-sky-200 focus:border-[#0C2444] focus:ring-4 focus:ring-sky-100 bg-white"
                          }`}
                        />
                        {errors.phone && (
                          <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    {/* How Many Members Are Coming */}
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                          How Many Members Are Coming? <span className="text-[#0C2444] font-bold">*</span>
                        </label>
                        <span className="text-xs font-bold text-[#0C2444]">
                          {attendeesCount} {attendeesCount === 1 ? "Member (Solo)" : "Members"}
                        </span>
                      </div>

                      {/* Quick Selector Pills + Stepper Counter */}
                      <div className="flex items-center gap-2">
                        <div className="flex-1 grid grid-cols-4 gap-1.5">
                          {[1, 2, 3, 4].map((num) => (
                            <button
                              key={num}
                              type="button"
                              onClick={() => setAttendeesCount(num)}
                              className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                attendeesCount === num
                                  ? "bg-[#0C2444] text-white shadow-xs"
                                  : "bg-white border border-slate-200 text-slate-700 hover:border-[#0C2444]/40 hover:bg-sky-50/50"
                              }`}
                            >
                              {num === 1 ? "1 (Solo)" : `${num}`}
                            </button>
                          ))}
                        </div>

                        {/* Stepper for 5+ or granular adjustments */}
                        <div className="flex items-center gap-1.5 bg-white border border-slate-200 rounded-xl p-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => setAttendeesCount((prev) => Math.max(1, prev - 1))}
                            disabled={attendeesCount <= 1}
                            className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 font-bold text-sm flex items-center justify-center transition-colors cursor-pointer"
                            aria-label="Decrease members"
                          >
                            -
                          </button>
                          <span className="w-7 text-center text-xs font-bold text-[#0C2444]">
                            {attendeesCount}
                          </span>
                          <button
                            type="button"
                            onClick={() => setAttendeesCount((prev) => Math.min(25, prev + 1))}
                            disabled={attendeesCount >= 25}
                            className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 font-bold text-sm flex items-center justify-center transition-colors cursor-pointer"
                            aria-label="Increase members"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1">
                        Bringing friends or team members? We&apos;ll reserve seats together for your group!
                      </p>
                    </div>

                    {/* Booking Slot Selection */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                        Choose Your Slot <span className="text-[#0C2444] font-bold">*</span>
                      </label>
                      <div className="space-y-2">
                        {event.slots.map((slot, i) => (
                          <label
                            key={i}
                            className={`flex items-center gap-3 p-3 rounded-xl border text-xs cursor-pointer transition-all ${
                              selectedSlot === slot
                                ? "bg-sky-50/90 border-2 border-[#0C2444] text-[#0C2444] font-bold shadow-xs"
                                : "bg-white border-slate-200 text-slate-700 hover:border-[#0C2444]/50"
                            }`}
                          >
                            <input
                              type="radio"
                              name="event-slot"
                              checked={selectedSlot === slot}
                              onChange={() => {
                                setSelectedSlot(slot);
                                if (errors.slot) {
                                  setErrors((prev) => ({ ...prev, slot: "" }));
                                }
                              }}
                              className="text-[#0C2444] accent-[#0C2444] focus:ring-blue-500"
                            />
                            <span>{slot}</span>
                          </label>
                        ))}
                      </div>
                      {errors.slot && (
                        <p className="text-xs text-red-600 mt-1">{errors.slot}</p>
                      )}
                    </div>

                    {/* Pricing Breakdown & Free Entry / Gateway Reassurance */}
                    {isFreeEvent ? (
                      <div className="p-3.5 sm:p-4 rounded-2xl bg-[#FAFDF9] border-2 border-emerald-500/70 shadow-xs flex items-center justify-between gap-3">
                        <div>
                          <span className="text-[10px] sm:text-[11px] uppercase tracking-wider font-mono text-emerald-800 font-bold block">
                            REGISTRATION FEE
                          </span>
                          <span className="font-display text-xl sm:text-2xl text-emerald-700 font-black">
                            FREE ENTRY
                          </span>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-mono text-[10px] sm:text-xs font-bold border border-emerald-300">
                          ✓ No Payment Needed
                        </span>
                      </div>
                    ) : (
                      <div className="p-4 rounded-2xl bg-[#FAFDF9] border-2 border-emerald-500/70 shadow-xs space-y-2.5">
                        <div className="flex items-center justify-between font-bold text-slate-900 border-b border-emerald-100 pb-2">
                          <span className="text-[11px] sm:text-xs uppercase tracking-wider font-mono text-emerald-800 font-bold">
                            Total Payable ({attendeesCount} {attendeesCount === 1 ? "seat" : "seats"}):
                          </span>
                          <div className="flex items-center gap-2">
                            {isGroupDiscountApplied && (
                              <span className="font-display text-sm text-slate-400 font-bold line-through">
                                ₹{basePerPax * attendeesCount}
                              </span>
                            )}
                            <span className="font-display text-lg sm:text-xl text-[#0C2444] font-black">
                              ₹{totalPayableAmount}
                            </span>
                            <span className="px-2 py-0.5 rounded-md bg-emerald-600 text-white font-mono text-[10px] font-black uppercase tracking-wider">
                              SECURE CHECKOUT
                            </span>
                          </div>
                        </div>

                        {event.groupDiscount && (
                          isGroupDiscountApplied ? (
                            <p className="text-[11px] text-emerald-800 font-semibold">
                              ✓ Group Early Bird applied ({event.groupDiscount.minQty}+ members): ₹{event.groupDiscount.pricePerStudent.toLocaleString("en-IN")} / person (Reg. ₹2,700)
                            </p>
                          ) : (
                            <p className="text-[11px] text-amber-800 font-semibold">
                              💡 Add {event.groupDiscount.minQty - attendeesCount} more to unlock the {event.groupDiscount.minQty}+ group Early Bird rate of ₹{event.groupDiscount.pricePerStudent.toLocaleString("en-IN")} / person
                            </p>
                          )
                        )}

                        <p className="text-[11px] text-emerald-900 font-semibold flex items-center gap-1.5">
                          <Lock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>Pay online instantly via UPI, Cards &amp; NetBanking or enquire directly.</span>
                        </p>

                        {isNov14Event && (
                          <p className="text-[11px] text-slate-600 leading-relaxed">
                            ✨ ₹{attendeesCount * 500} workshop + <strong className="text-emerald-700">₹{attendeesCount * 149} redeemable on Food &amp; Beverages at cafe</strong>!
                          </p>
                        )}
                      </div>
                    )}

                    {/* Error Banner if Any */}
                    {submitError && (
                      <div className="p-3 rounded-xl bg-rose-50 border border-rose-300 text-rose-700 text-xs font-medium flex items-start gap-2">
                        <span className="text-base leading-none shrink-0">⚠️</span>
                        <span>{submitError}</span>
                      </div>
                    )}

                    {/* TWO BUTTONS: 
                        IF FREE: REGISTER NOW & ENQUIRE
                        IF PAID: PAY ₹{totalPayableAmount} NOW & ENQUIRE NOW
                    */}
                    <div className="pt-2 space-y-2.5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <button
                          type="submit"
                          disabled={isSubmitting || isEnquiring}
                          className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-display text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-md shadow-orange-500/25 active:scale-[0.99] disabled:opacity-60 cursor-pointer"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 className="w-4 h-4 text-white animate-spin shrink-0" />
                              <span>{isFreeEvent ? "REGISTERING..." : "PROCESSING..."}</span>
                            </>
                          ) : isFreeEvent ? (
                            <>
                              <Ticket className="w-4 h-4 text-amber-200" />
                              <span>REGISTER NOW</span>
                            </>
                          ) : (
                            <>
                              <Lock className="w-4 h-4 text-amber-200" />
                              <span>PAY ₹{totalPayableAmount} NOW</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={handleEnquireNow}
                          disabled={isSubmitting || isEnquiring}
                          className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-full bg-white hover:bg-slate-50 text-[#0C2444] border-2 border-[#0C2444] font-display text-xs sm:text-sm font-bold uppercase tracking-wider transition-all active:scale-[0.99] disabled:opacity-60 cursor-pointer shadow-xs"
                        >
                          {isEnquiring ? (
                            <>
                              <Loader2 className="w-4 h-4 text-[#25D366] animate-spin shrink-0" />
                              <span>SAVING &amp; OPENING...</span>
                            </>
                          ) : (
                            <>
                              <MessageCircle className="w-4 h-4 text-[#25D366]" />
                              <span>{isFreeEvent ? "ENQUIRE" : "ENQUIRE NOW"}</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="flex items-center justify-center gap-2 text-[10px] sm:text-[11px] font-mono text-slate-500 text-center">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>
                          {isFreeEvent
                            ? "Free Entry · Instant seat confirmation"
                            : "Instant seat confirmation · 100% Secure Encrypted Online Checkout"}
                        </span>
                      </div>
                    </div>
                  </form>
                </div>
              ) : (
                /* ========================================================= */
                /* STEP 2: CLEAN THANK YOU POP-UP SCREEN                     */
                /* ========================================================= */
                <div className="p-6 sm:p-8 text-center bg-white relative">
                  {/* Top Right Close Button */}
                  <button
                    type="button"
                    onClick={() => {
                      setIsBookingOpen(false);
                      setIsSubmitted(false);
                    }}
                    className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center text-lg transition-colors cursor-pointer"
                    aria-label="Close thank you popup"
                  >
                    &times;
                  </button>

                  <motion.div
                    initial={{ scale: 0, rotate: -25 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", duration: 0.5, bounce: 0.35 }}
                    className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-3.5 border-2 shadow-md text-2xl sm:text-3xl ${
                      isPaidConfirmed
                        ? "bg-emerald-100 text-[#15803D] border-emerald-500"
                        : "bg-amber-100 text-amber-800 border-amber-500"
                    }`}
                  >
                    {isPaidConfirmed ? "🎉" : "📋"}
                  </motion.div>

                  <span
                    className={`inline-block px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-2 font-mono ${
                      isFreeEvent || isPaidConfirmed
                        ? "bg-emerald-50 border border-emerald-200 text-[#15803D]"
                        : "bg-amber-50 border border-amber-300 text-amber-800"
                    }`}
                  >
                    {isFreeEvent
                      ? "FREE SEAT CONFIRMED · REGISTERED"
                      : isPaidConfirmed
                      ? "SEAT RESERVATION CONFIRMED · PAID"
                      : "ENQUIRY RECORDED · NOT PAID"}
                  </span>

                  <h3 className="font-display text-2xl sm:text-3xl font-black text-slate-900 mb-2">
                    {isFreeEvent
                      ? `Registration Confirmed, ${name}! 🎉`
                      : isPaidConfirmed
                      ? `Thank You, ${name}! 🎉`
                      : `Enquiry Details Received, ${name}!`}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto mb-5 leading-relaxed">
                    {isFreeEvent
                      ? "Your free seat has been officially registered! We look forward to hosting you for an engaging tabletop experience."
                      : isPaidConfirmed
                      ? "Your online payment has been verified and your seat is officially confirmed. We look forward to hosting you for an unforgettable tabletop experience!"
                      : "Your enquiry details have been recorded with our team. Since online payment was not made, your status is NOT PAID. You can pay at the venue upon arrival or complete online payment anytime."}
                  </p>

                  {/* Ticket Receipt Summary */}
                  <div className="bg-[#FAFDF9] border border-emerald-200/90 rounded-2xl p-4 sm:p-5 mb-5 text-left text-xs space-y-2.5 shadow-xs">
                    <div className="flex justify-between items-center pb-2 border-b border-emerald-100">
                      <span className="text-slate-400 uppercase font-semibold text-[11px]">Event</span>
                      <span className="font-bold text-slate-900 text-right truncate max-w-[200px] sm:max-w-xs">{cleanEventTitle}</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 uppercase font-semibold text-[11px]">Slot</span>
                      <span className="font-bold text-[#0C2444] text-right">{selectedSlot}</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 uppercase font-semibold text-[11px]">Members</span>
                      <span className="font-bold text-[#0C2444] text-right">
                        {attendeesCount} {attendeesCount === 1 ? "Member (Solo)" : `Members (Group of ${attendeesCount})`}
                      </span>
                    </div>

                    {isNov14Event && (
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400 uppercase font-semibold text-[11px]">Amount</span>
                        <span className="font-bold text-[#15803D] text-right">
                          ₹{attendeesCount * 649} (₹{attendeesCount * 500} + ₹{attendeesCount * 149} Food &amp; Beverages)
                        </span>
                      </div>
                    )}

                    {isFreeEvent && (
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400 uppercase font-semibold text-[11px]">Fee</span>
                        <span className="font-bold text-emerald-700 text-right">
                          FREE ENTRY (No Payment Required)
                        </span>
                      </div>
                    )}

                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 uppercase font-semibold text-[11px]">Date &amp; Time</span>
                      <span className="font-bold text-slate-900 text-right">{event.formattedDate} ({event.time})</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 uppercase font-semibold text-[11px]">Venue</span>
                      <span className="font-bold text-slate-900 text-right truncate max-w-[200px]">{event.venue}</span>
                    </div>

                    {event.collaborator && (
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400 uppercase font-semibold text-[11px]">Collaborator</span>
                        <span className="font-bold text-slate-900 text-right flex items-center gap-1.5">
                          <img
                            src={event.collaborator.logo}
                            alt={event.collaborator.name}
                            className="h-3.5 w-auto object-contain"
                          />
                          <span>{event.collaborator.name}</span>
                        </span>
                      </div>
                    )}

                    <div className="flex justify-between items-center pt-2 border-t border-emerald-100">
                      <span className="text-slate-400 uppercase font-semibold text-[11px]">Attendee</span>
                      <span className="font-bold text-slate-900">{name} ({phone})</span>
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t border-emerald-100">
                      <span className="text-slate-400 uppercase font-semibold text-[11px]">Payment Status</span>
                      {isPaidConfirmed ? (
                        <span className="font-mono text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-300 px-2.5 py-0.5 rounded-md">
                          ✓ PAID (₹{totalPayableAmount})
                        </span>
                      ) : (
                        <span className="font-mono text-xs font-bold text-amber-800 bg-amber-50 border border-amber-300 px-2.5 py-0.5 rounded-md">
                          ● NOT PAID (Enquiry / Pay at Venue)
                        </span>
                      )}
                    </div>
                  </div>

                  {!isPaidConfirmed && totalPayableAmount > 0 && (
                    <div className="mb-4">
                      <button
                        type="button"
                        onClick={() => {
                          setIsSubmitted(false);
                        }}
                        className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#C2410C] hover:bg-[#a3360a] text-white font-display text-xs font-bold uppercase tracking-wider transition-all shadow-xs cursor-pointer"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>Pay ₹{totalPayableAmount} Online Now</span>
                      </button>
                    </div>
                  )}

                  {/* Close Button Only */}
                  <button
                    type="button"
                    onClick={() => {
                      setIsBookingOpen(false);
                      setIsSubmitted(false);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#0C2444] hover:bg-[#13335c] active:scale-[0.99] text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-md shadow-[#0C2444]/20 transition-all cursor-pointer"
                  >
                    <span>Close</span>
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =================================================================== */}
      {/* SHARE EVENT MODAL                                                   */}
      {/* =================================================================== */}
      <AnimatePresence>
        {isShareOpen && (
          <div
            className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
            data-lenis-prevent
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsShareOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm cursor-pointer"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: "spring", duration: 0.35, bounce: 0.15 }}
              className="relative w-full max-w-md bg-white border-2 border-[#C2410C] rounded-[26px] z-10 overflow-hidden shadow-2xl"
              style={{ boxShadow: "12px 12px 0px #C2410C" }}
            >
              {/* Header */}
              <div className="px-6 py-5 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 text-white flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-sm text-white flex items-center justify-center text-lg shadow-xs">
                    <Share2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-orange-100 block">
                      INVITE FRIENDS &amp; PEERS
                    </span>
                    <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-white leading-tight">
                      Share Event
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsShareOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center text-lg transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  &times;
                </button>
              </div>

              {/* Event Preview Strip */}
              <div className="bg-amber-50/80 px-6 py-3 border-b border-amber-200/60 text-xs">
                <span className="font-bold text-slate-800 block truncate">{event.title}</span>
                <span className="text-slate-500">
                  {event.formattedDate} · {event.venue}
                </span>
              </div>

              {/* Share Channels */}
              <div className="p-6 space-y-4">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Share directly to your favorite app:
                </p>

                <div className="grid grid-cols-2 gap-2.5">
                  {/* WhatsApp */}
                  <a
                    href={whatsappShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 text-emerald-950 font-bold text-xs transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-xl bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-xs">
                      <Send className="w-4 h-4" />
                    </div>
                    <div className="truncate">
                      <span className="block font-bold">WhatsApp</span>
                      <span className="text-[10px] text-emerald-700 font-normal">Chat or Status</span>
                    </div>
                  </a>

                  {/* LinkedIn */}
                  <a
                    href={linkedinShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#0A66C2]/10 hover:bg-[#0A66C2]/20 border border-[#0A66C2]/30 text-blue-950 font-bold text-xs transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-xl bg-[#0A66C2] text-white flex items-center justify-center shrink-0 shadow-xs">
                      <ExternalLink className="w-4 h-4" />
                    </div>
                    <div className="truncate">
                      <span className="block font-bold">LinkedIn</span>
                      <span className="text-[10px] text-blue-700 font-normal">Network Post</span>
                    </div>
                  </a>

                  {/* X / Twitter */}
                  <a
                    href={twitterShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 p-3 rounded-2xl bg-slate-900/10 hover:bg-slate-900/20 border border-slate-900/30 text-slate-900 font-bold text-xs transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0 shadow-xs font-black text-xs">
                      𝕏
                    </div>
                    <div className="truncate">
                      <span className="block font-bold">X (Twitter)</span>
                      <span className="text-[10px] text-slate-600 font-normal">Post to feed</span>
                    </div>
                  </a>

                  {/* Telegram */}
                  <a
                    href={telegramShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#229ED9]/10 hover:bg-[#229ED9]/20 border border-[#229ED9]/30 text-sky-950 font-bold text-xs transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-xl bg-[#229ED9] text-white flex items-center justify-center shrink-0 shadow-xs">
                      <Send className="w-4 h-4" />
                    </div>
                    <div className="truncate">
                      <span className="block font-bold">Telegram</span>
                      <span className="text-[10px] text-sky-700 font-normal">Send to Group</span>
                    </div>
                  </a>
                </div>

                {/* Email & System Share */}
                <div className="flex gap-2">
                  <a
                    href={emailShareUrl}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200/80 text-amber-900 font-semibold text-xs transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-amber-700" />
                    <span>Email Invitation</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleNativeShare}
                    className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 font-semibold text-xs transition-colors cursor-pointer"
                    title="Share via device apps"
                  >
                    <Share2 className="w-3.5 h-3.5 text-slate-600" />
                    <span>More Apps</span>
                  </button>
                </div>

                {/* Copy Link Input Bar */}
                <div className="pt-2">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    Or Copy Event Link
                  </label>
                  <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white border border-slate-200 shadow-inner">
                    <input
                      type="text"
                      readOnly
                      value={currentUrl}
                      className="flex-1 px-2.5 py-1 text-xs text-slate-600 bg-transparent focus:outline-none select-all truncate"
                    />
                    <button
                      type="button"
                      onClick={handleCopyLink}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                        copiedLink
                          ? "bg-emerald-600 text-white"
                          : "bg-[#0C2444] hover:bg-[#12352B] text-white"
                      }`}
                    >
                      {copiedLink ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =================================================================== */}
      {/* MEDIA LIGHTBOX MODAL: FULL-RES PHOTOS & VIDEO PLAYER                */}
      {/* =================================================================== */}
      <AnimatePresence>
        {activeMediaIndex !== null && eventMedia[activeMediaIndex] && (
          <div
            className="fixed inset-0 z-[140] flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md"
            data-lenis-prevent
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setActiveMediaIndex(null)}
              className="absolute top-4 right-4 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center text-xl transition-colors cursor-pointer"
              aria-label="Close media preview"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Prev Button */}
            {eventMedia.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveMediaIndex((prev) => (prev !== null ? (prev - 1 + eventMedia.length) % eventMedia.length : 0));
                }}
                className="absolute left-3 sm:left-6 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Previous media"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            {/* Next Button */}
            {eventMedia.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveMediaIndex((prev) => (prev !== null ? (prev + 1) % eventMedia.length : 0));
                }}
                className="absolute right-3 sm:right-6 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Next media"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}

            {/* Main Media Preview Container */}
            <div
              className="relative max-w-4xl w-full flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full flex items-center justify-center overflow-hidden rounded-2xl bg-black/60 shadow-2xl max-h-[75vh]">
                {eventMedia[activeMediaIndex].type === "video" ? (
                  <video
                    src={eventMedia[activeMediaIndex].url}
                    controls
                    autoPlay
                    playsInline
                    className="max-h-[75vh] w-auto max-w-full rounded-2xl"
                  />
                ) : (
                  <img
                    src={eventMedia[activeMediaIndex].url}
                    alt={eventMedia[activeMediaIndex].title}
                    className="max-h-[75vh] w-auto max-w-full object-contain rounded-2xl"
                  />
                )}
              </div>

              {/* Caption & Counter */}
              <div className="w-full mt-4 flex items-center justify-between text-white px-2 text-xs sm:text-sm font-medium">
                <div>
                  <h4 className="font-bold text-white text-sm sm:text-base leading-tight">
                    {eventMedia[activeMediaIndex].title}
                  </h4>
                  {eventMedia[activeMediaIndex].caption && (
                    <p className="text-slate-300 text-xs mt-0.5">
                      {eventMedia[activeMediaIndex].caption}
                    </p>
                  )}
                </div>

                <span className="font-mono text-xs text-slate-400 bg-white/10 px-3 py-1 rounded-full shrink-0">
                  {activeMediaIndex + 1} / {eventMedia.length}
                </span>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>



      {/* Floating Bottom Sticky Bar on Mobile */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 p-3.5 flex items-center justify-between shadow-2xl">
        <div>
          <span className="text-[11px] font-bold text-emerald-800 uppercase block">
            {event.formattedDate.split(",")[0]} · {event.time}
          </span>
          <span className="font-display text-sm font-bold text-slate-900">
            {event.price}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsShareOpen(true)}
            className="p-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
            aria-label="Share"
          >
            <Share2 className="w-4 h-4 text-orange-500" />
          </button>

          <button
            type="button"
            onClick={() => {
              setIsSubmitting(false);
              setIsBookingOpen(true);
            }}
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#C2410C] hover:bg-[#a3360a] text-white font-bold text-xs shadow-md transition-all cursor-pointer"
          >
            <Ticket className="w-4 h-4 text-white" />
            <span>BOOK NOW</span>
          </button>
        </div>
      </div>
    </div>
  );
}
