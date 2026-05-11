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
    <main className="relative overflow-x-hidden">
      <AnimatePresence>
        {!opened && (
          <motion.section
            key="intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60]"
          >
            <EnvelopeIntro onOpened={handleOpened} />
          </motion.section>
        )}
      </AnimatePresence>

      <div
        aria-hidden={!opened}
        className={`transition-opacity duration-700 ${
          opened ? "opacity-100" : "opacity-0"
        }`}
      >
        <Particles />
        <Hero />
        <Timeline />
        <RSVP />
        <footer className="relative py-12 text-center text-xs tracking-[0.4em] uppercase text-ink-400/80">
          <div className="gold-divider mx-auto mb-6 w-32" />
          <p className="font-serif italic text-ink-500">
            T &nbsp;·&nbsp; P
          </p>
          <p className="mt-2">05 · 09 · 2026</p>
        </footer>
      </div>
    </main>
  );
}
