"use client";

import { motion } from "framer-motion";
import { useCallback, useState } from "react";
import { Calendar, Phone } from "./icons";

const PHONE_NUMBER = "+381 64 0866536";
const PHONE_TEL = "+381640866536";

const inputClassName =
  "w-full rounded-xl border border-gold/45 bg-champagne-100/50 px-4 py-3 font-serif text-base text-ink-900 placeholder:text-ink-400/60 shadow-inner transition focus:border-gold/70 focus:outline-none focus:ring-2 focus:ring-gold/30";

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
  const start = new Date(Date.UTC(2026, 7, 15, 8, 0, 0));
  const end = new Date(Date.UTC(2026, 7, 15, 9, 0, 0));
  const stamp = new Date();

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//T&P Wedding//RSVP Reminder//SR",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:rsvp-tp-2026-08-15@wedding`,
    `DTSTAMP:${formatICSDate(stamp)}`,
    `DTSTART:${formatICSDate(start)}`,
    `DTEND:${formatICSDate(end)}`,
    "SUMMARY:Potvrditi dolazak i broj gostiju",
    "DESCRIPTION:Potvrditi dolazak na venčanje T & P (05.09.2026.)",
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

type FormStatus = "idle" | "loading" | "success" | "error";

export default function RSVP() {
  const [fullName, setFullName] = useState("");
  const [guestCount, setGuestCount] = useState("1");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const parsedGuestCount = Number(guestCount);

    if (!guestCount || !Number.isFinite(parsedGuestCount) || parsedGuestCount < 1) {
      setStatus("error");
      setErrorMessage("Broj gostiju mora biti najmanje 1.");
      return;
    }

    if (parsedGuestCount > 20) {
      setStatus("error");
      setErrorMessage("Maksimalan broj gostiju je 20.");
      return;
    }

    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, guestCount: parsedGuestCount, phone }),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        setStatus("error");
        setErrorMessage(data.error ?? "Došlo je do greške. Pokušajte ponovo.");
        return;
      }

      setStatus("success");
      setFullName("");
      setGuestCount("1");
      setPhone("");
    } catch {
      setStatus("error");
      setErrorMessage("Došlo je do greške. Pokušajte ponovo.");
    }
  };

  return (
    <section className="relative isolate overflow-hidden pt-20 pb-28 sm:pt-28 sm:pb-40">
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
            className="mt-6 overflow-visible pt-1 font-script gold-text leading-[1.15] tracking-[-0.01em]"
            style={{ fontSize: "clamp(3.5rem, 9vw, 6rem)" }}
          >
            Čekamo Vas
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
            Molimo Vas da potvrdite dolazak do
          </p>
          <p
            className="mt-2 font-serif tracking-[0.18em] text-ink-900"
            style={{ fontSize: "clamp(1.6rem, 5vw, 2.2rem)" }}
          >
            15. avgusta 2026.
          </p>
          <p className="mt-4 font-serif italic text-ink-700 text-base sm:text-lg leading-relaxed text-balance">
            pozivom na broj:
          </p>

          <a
            href={`tel:${PHONE_TEL}`}
            className="luxury-button luxury-button-light mt-5 !text-sm !tracking-[0.18em] !uppercase"
          >
            <Phone className="h-4 w-4" />
            {PHONE_NUMBER}
          </a>

          <p className="mt-6 font-serif italic text-ink-700 text-base sm:text-lg leading-relaxed text-balance">
            ili popunjavanjem forme ispod.
          </p>

          {status === "success" ? (
            <div className="mt-8 rounded-2xl border border-gold/40 bg-champagne-100/60 px-5 py-6">
              <p className="font-serif text-lg text-ink-900">
                Hvala! Vaša potvrda je zabeležena.
              </p>
              <p className="mt-2 font-serif italic text-ink-500 text-sm">
                Radujemo se što ćemo proslaviti ovaj dan sa Vama.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-5 text-left">
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-2 block font-serif text-sm tracking-wide text-ink-500"
                >
                  Ime i prezime
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  minLength={3}
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="npr. Marko Petrović"
                  className={inputClassName}
                  disabled={status === "loading"}
                />
              </div>

              <div>
                <label
                  htmlFor="guestCount"
                  className="mb-2 block font-serif text-sm tracking-wide text-ink-500"
                >
                  Broj gostiju
                </label>
                <input
                  id="guestCount"
                  name="guestCount"
                  type="number"
                  required
                  min={1}
                  max={20}
                  value={guestCount}
                  onChange={(e) => {
                    const raw = e.target.value;
                    if (raw === "" || /^\d+$/.test(raw)) {
                      setGuestCount(raw);
                    }
                  }}
                  onBlur={() => {
                    const value = Number(guestCount);
                    if (!guestCount || Number.isNaN(value) || value < 1) {
                      setGuestCount("1");
                    } else if (value > 20) {
                      setGuestCount("20");
                    }
                  }}
                  className={inputClassName}
                  disabled={status === "loading"}
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block font-serif text-sm tracking-wide text-ink-500"
                >
                  Broj telefona
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  inputMode="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+381 64 123 4567"
                  className={inputClassName}
                  disabled={status === "loading"}
                />
              </div>

              {status === "error" && errorMessage && (
                <p className="font-serif text-sm text-red-700/90">{errorMessage}</p>
              )}

              <div className="pt-2 text-center">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="luxury-button luxury-button-light !text-sm !tracking-[0.18em] !uppercase disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "loading" ? "Slanje..." : "Potvrdi dolazak"}
                </button>
              </div>
            </form>
          )}

          <div className="gold-divider mx-auto my-10 w-40" />

          <p className="font-serif text-base sm:text-lg text-ink-800">
            Dodajte sebi podsetnik za potvrdu dolaska
          </p>
          <p className="mt-2 font-serif italic text-ink-500 text-sm">
            Podsetnik za 15. avgust 2026.
          </p>

          <button
            type="button"
            onClick={handleDownloadICS}
            className="luxury-button luxury-button-light mt-6 !text-[0.7rem]"
          >
            <Calendar className="h-4 w-4" />
            Dodaj podsetnik u kalendar
          </button>
        </motion.div>
      </div>
    </section>
  );
}
