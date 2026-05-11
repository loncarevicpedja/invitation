"use client";

import { motion } from "framer-motion";
import {
  Bride,
  Car,
  Champagne,
  Church,
  House,
  MapPin,
  Rings,
  Tradition,
} from "./icons";

type EventItem = {
  time: string;
  title: string;
  mapsUrl: string;
  icon: React.ComponentType<{ className?: string }>;
};

const EVENTS: EventItem[] = [
  {
    time: "10:00",
    title: "Skup svatova kod porodične kuće na Šestovu",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=%C5%A0estovo",
    icon: House,
  },
  {
    time: "11:00",
    title: "Polazak svatova po mladu",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=%C5%A0estovo",
    icon: Car,
  },
  {
    time: "11:30",
    title: "Dolazak kod mladine kuće",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=mladina+ku%C4%87a",
    icon: Bride,
  },
  {
    time: "14:00",
    title: "Crkveno venčanje u Crkvi Svetog Nikole",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Crkva+Svetog+Nikole",
    icon: Church,
  },
  {
    time: "15:30",
    title: "Građansko venčanje u dvorištu crkve",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Crkva+Svetog+Nikole",
    icon: Rings,
  },
  {
    time: "16:30",
    title: "Povratak kod porodične kuće radi običaja",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=%C5%A0estovo",
    icon: Tradition,
  },
  {
    time: "18:00",
    title: "Početak proslave u svečanoj sali",
    mapsUrl: "https://maps.app.goo.gl/9riRropDyftBGLnZ9",
    icon: Champagne,
  },
];

export default function Timeline() {
  return (
    <section className="relative isolate overflow-hidden py-28 sm:py-40">
      <div className="absolute inset-0 -z-10 paper-surface" />
      <div className="grain-overlay" />

      <div className="mx-auto w-full max-w-3xl px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mb-20 text-center"
        >
          <div className="flex items-center justify-center gap-4 text-[0.62rem] sm:text-xs tracking-[0.55em] uppercase text-ink-500/80">
            <span className="h-px w-10 bg-gold/60" />
            <span>Program dana</span>
            <span className="h-px w-10 bg-gold/60" />
          </div>
          <h2
            className="mt-6 font-script gold-text"
            style={{ fontSize: "clamp(3.5rem, 9vw, 6rem)", lineHeight: 1 }}
          >
            Naš dan
          </h2>
          <p className="mt-4 font-serif italic text-ink-500 text-base sm:text-lg">
            Subota · 05. septembar 2026.
          </p>
        </motion.div>

        <div className="relative">
          <div className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-gold/55 to-transparent sm:block" />

          <div className="pointer-events-none absolute left-[1.45rem] top-0 h-full w-px bg-gradient-to-b from-transparent via-gold/55 to-transparent sm:hidden" />

          <ul className="flex flex-col gap-10 sm:gap-14">
            {EVENTS.map((event, i) => (
              <TimelineRow key={event.time + i} event={event} index={i} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function TimelineRow({
  event,
  index,
}: {
  event: EventItem;
  index: number;
}) {
  const isLeft = index % 2 === 0;
  const Icon = event.icon;

  return (
    <li className="relative sm:grid sm:grid-cols-2 sm:gap-12">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{
          duration: 1,
          ease: [0.22, 1, 0.36, 1],
          delay: 0.05 * index,
        }}
        className={`relative pl-14 sm:pl-0 ${
          isLeft ? "sm:col-start-1" : "sm:col-start-2"
        }`}
      >
        <div className="absolute left-0 top-1.5 sm:hidden">
          <NodeDot />
        </div>

        <div
          className={`hidden sm:flex absolute top-3 ${
            isLeft ? "right-[-3.05rem]" : "left-[-3.05rem]"
          }`}
        >
          <NodeDot />
        </div>

        <article className="glass-card relative overflow-hidden rounded-2xl px-6 py-6 sm:px-7 sm:py-7">
          <div className="pointer-events-none absolute inset-0 opacity-50">
            <div className="absolute -top-12 -right-10 h-32 w-32 rounded-full bg-gold/15 blur-3xl" />
          </div>

          <div className="relative flex items-start gap-5">
            <div className="flex h-12 w-12 flex-none items-center justify-center rounded-full border border-gold/45 bg-champagne-100/50 text-ink-700 shadow-inner">
              <Icon className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <p className="font-serif text-[0.7rem] tracking-[0.4em] uppercase text-ink-400">
                {event.time}
              </p>
              <h3 className="mt-1 font-serif text-lg sm:text-xl text-ink-900 leading-snug text-balance">
                {event.title}
              </h3>
              <a
                href={event.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="luxury-button luxury-button-light mt-5"
              >
                <MapPin className="h-3.5 w-3.5" />
                Vidi lokaciju
              </a>
            </div>
          </div>
        </article>
      </motion.div>

      <div className="hidden sm:block" />
    </li>
  );
}

function NodeDot() {
  return (
    <span className="relative flex h-4 w-4 items-center justify-center">
      <span className="absolute inset-0 rounded-full bg-gold/30 blur-md" />
      <span className="relative h-2.5 w-2.5 rounded-full bg-gold shadow-[0_0_0_3px_rgba(246,241,232,0.85)]" />
    </span>
  );
}
