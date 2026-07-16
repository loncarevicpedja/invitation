"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import EnvelopeIntro from "./components/EnvelopeIntro";
import Hero from "./components/Hero";
import Timeline from "./components/Timeline";
import RSVP from "./components/RSVP";
import Particles from "./components/Particles";

export default function Page() {
  const [opened, setOpened] = useState(false);

  const handleOpened = useCallback(() => {
    setOpened(true);
    if (typeof window !== "undefined") {
      requestAnimationFrame(() => {
        document
          .getElementById("hero")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }, []);

  return (
    <main className="invitation-stage relative overflow-x-hidden">
      <AnimatePresence>
        {!opened && (
          <motion.section
            key="intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="invitation-intro fixed inset-0 z-[60]"
          >
            <div className="invitation-shell invitation-shell--fill h-full w-full">
              <EnvelopeIntro onOpened={handleOpened} />
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <div
        aria-hidden={!opened}
        className={`invitation-shell transition-opacity duration-700 ${
          opened ? "opacity-100" : "opacity-0"
        }`}
      >
        <Particles />
        <Hero />
        <Timeline />
        <RSVP />
        <footer className="relative py-6 text-center text-xs tracking-[0.4em] uppercase text-ink-400/80">
          <div className="gold-divider mx-auto mb-4 w-32" />
          <p className="font-serif italic text-ink-500">
            T &nbsp;·&nbsp; P
          </p>
          <p className="mt-2">05 · 09 · 2026</p>
          <p className="mt-6 text-[0.55rem] normal-case tracking-normal text-ink-400/60">
            Created by KlikMoment ·{" "}
            <a
              href="mailto:klikmoment26@gmail.com"
              className="transition-colors hover:text-ink-500"
            >
              klikmoment26@gmail.com
            </a>
          </p>
        </footer>
      </div>
    </main>
  );
}
