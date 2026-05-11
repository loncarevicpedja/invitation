"use client";

import { motion } from "framer-motion";
import { useCallback } from "react";
import { Calendar, Phone } from "./icons";

const PHONE_NUMBER = "+381 64 0866536";
const PHONE_TEL = "+381640866536";

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

function formatICSDate(d: Date) {
  return (
    d.getUTCFullYear().toString() +
    pad(d.getUTCMonth() + 1) +
    pad(d.getUTCDate()) +
    "T" +
    pad(d.getUTCHours()) +
    pad(d.getUTCMinutes()) +
    pad(d.getUTCSeconds()) +
    "Z"
  );
}

function buildICS() {
  const start = new Date(Date.UTC(2026, 7, 1, 8, 0, 0));
  const end = new Date(Date.UTC(2026, 7, 1, 9, 0, 0));
  const stamp = new Date();

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//T&P Wedding//RSVP Reminder//SR",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:rsvp-tp-2026-08-01@wedding`,
    `DTSTAMP:${formatICSDate(stamp)}`,
    `DTSTART:${formatICSDate(start)}`,
    `DTEND:${formatICSDate(end)}`,
    "SUMMARY:Potvrditi dolazak i broj gostiju",
    "DESCRIPTION:Potvrditi dolazak na venčanje T & P (05.09.2026.) porukom na +381 64 0866536.",
    "LOCATION:T & P · Venčanje",
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    "DESCRIPTION:Potvrditi dolazak i broj gostiju",
    "TRIGGER:-PT0M",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  return lines.join("\r\n");
}

export default function RSVP() {
  const handleDownloadICS = useCallback(() => {
    const ics = buildICS();
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Potvrda-dolaska-T&P.ics";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }, []);

  return (
    <section className="relative isolate overflow-hidden py-28 sm:py-40">
      <div className="absolute inset-0 -z-10 paper-surface" />
      <div className="grain-overlay" />
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 35%, rgba(212,176,106,0.18), transparent 60%)",
        }}
      />

      <div className="mx-auto w-full max-w-2xl px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-4 text-[0.62rem] sm:text-xs tracking-[0.55em] uppercase text-ink-500/80">
            <span className="h-px w-10 bg-gold/60" />
            <span>Potvrda dolaska</span>
            <span className="h-px w-10 bg-gold/60" />
          </div>
          <h2
            className="mt-6 font-script gold-text"
            style={{ fontSize: "clamp(3.5rem, 9vw, 6rem)", lineHeight: 1 }}
          >
            RSVP
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease: "easeOut", delay: 0.15 }}
          className="glass-card relative mt-12 overflow-hidden rounded-3xl px-7 py-10 text-center sm:px-12 sm:py-14"
        >
          <div className="pointer-events-none absolute -top-16 -left-16 h-48 w-48 rounded-full bg-gold/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-12 h-56 w-56 rounded-full bg-gold/15 blur-3xl" />

          <p className="font-serif italic text-ink-700 text-base sm:text-lg leading-relaxed text-balance">
            Vaš dolazak možete potvrditi do
          </p>
          <p
            className="mt-2 font-serif tracking-[0.18em] text-ink-900"
            style={{ fontSize: "clamp(1.6rem, 5vw, 2.2rem)" }}
          >
            01.08.2026.
          </p>
          <p className="mt-4 font-serif italic text-ink-700 text-base sm:text-lg leading-relaxed text-balance">
            godine porukom na broj:
          </p>

          <a
            href={`tel:${PHONE_TEL}`}
            className="luxury-button luxury-button-light mt-6 !text-sm !tracking-[0.18em] !uppercase"
          >
            <Phone className="h-4 w-4" />
            {PHONE_NUMBER}
          </a>

          <div className="gold-divider mx-auto my-10 w-40" />

          <button
            type="button"
            onClick={handleDownloadICS}
            className="luxury-button luxury-button-light !text-[0.7rem]"
          >
            <Calendar className="h-4 w-4" />
            Dodaj podsetnik u kalendar
          </button>

          <p className="mt-4 font-serif italic text-ink-400 text-xs">
            Preuzima .ics fajl · podsetnik za 01.08.2026.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
