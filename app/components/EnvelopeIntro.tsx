"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import CoupleBackgroundOverlays from "./CoupleBackgroundOverlays";

type Phase = "idle" | "vibrating" | "cracking" | "opening" | "done";

interface Props {
  onOpened: () => void;
}

export default function EnvelopeIntro({ onOpened }: Props) {
  const [phase, setPhase] = useState<Phase>("idle");
  const reduceMotion = useReducedMotion();

  const handleSealClick = useCallback(() => {
    if (phase !== "idle") return;
    setPhase("vibrating");
  }, [phase]);

  useEffect(() => {
    if (phase === "vibrating") {
      const t = setTimeout(() => setPhase("cracking"), 600);
      return () => clearTimeout(t);
    }
    if (phase === "cracking") {
      const t = setTimeout(() => setPhase("opening"), 650);
      return () => clearTimeout(t);
    }
    if (phase === "opening") {
      const t = setTimeout(() => {
        setPhase("done");
        onOpened();
      }, 2400);
      return () => clearTimeout(t);
    }
  }, [phase, onOpened]);

  const flapTopAnim =
    phase === "opening" || phase === "done"
      ? { rotateX: -172, y: -6, transition: { duration: 1.6, ease: [0.22, 1, 0.36, 1] } }
      : { rotateX: 0, y: 0 };

  const flapBottomAnim =
    phase === "opening" || phase === "done"
      ? {
          rotateX: 172,
          y: 6,
          transition: { duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.25 },
        }
      : { rotateX: 0, y: 0 };

  const coupleAnim =
    phase === "opening" || phase === "done"
      ? {
          opacity: 1,
          scale: 1,
          transition: { duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: 0.35 },
        }
      : { opacity: 0, scale: 0.88 };

  return (
    <div
      className="relative h-full w-full overflow-hidden bg-champagne-100"
      style={{ perspective: "2200px" }}
    >
      <BackgroundAtmosphere />

      <motion.div
        className="absolute inset-0 overflow-hidden"
        style={{ zIndex: 1 }}
        animate={coupleAnim}
        initial={{ opacity: 0, scale: 0.88 }}
      >
        <CoupleImage />
        <CoupleBackgroundOverlays />
      </motion.div>

      <motion.div
        className="absolute inset-x-0 bottom-0 origin-bottom"
        style={{
          zIndex: 2,
          transformStyle: "preserve-3d",
          height: "55%",
        }}
        animate={flapBottomAnim}
        initial={{ rotateX: 0, y: 0 }}
      >
        <Image
          src="/assets/envelope-bottom.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="select-none object-cover object-top drop-shadow-envelope"
          draggable={false}
        />
      </motion.div>

      <motion.div
        className="absolute inset-x-0 top-0 origin-top"
        style={{
          zIndex: 3,
          transformStyle: "preserve-3d",
          height: "55%",
        }}
        animate={flapTopAnim}
        initial={{ rotateX: 0, y: 0 }}
      >
        <Image
          src="/assets/envelope-top.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="select-none object-cover object-bottom drop-shadow-envelope"
          draggable={false}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink-900/15" />
      </motion.div>

      <div
        className="pointer-events-none absolute left-1/2 top-1/2 z-[5] -translate-x-1/2 -translate-y-1/2"
        style={{
          width: "clamp(140px, 30cqw, 240px)",
          aspectRatio: "1 / 1",
          marginTop: "40px",
        }}
      >
        <AnimatePresence>
          {phase !== "cracking" && phase !== "opening" && phase !== "done" && (
            <motion.button
              key="seal"
              type="button"
              onClick={handleSealClick}
              aria-label="Otvori pozivnicu"
              className={`group pointer-events-auto relative h-full w-full cursor-pointer rounded-full ${
                phase === "vibrating" ? "seal-vibrate seal-shine" : ""
              }`}
              initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
              animate={{
                opacity: 1,
                scale: 1,
                rotate: 0,
                transition: { duration: 1.2, ease: "easeOut", delay: 0.3 },
              }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.25 } }}
              whileHover={reduceMotion ? undefined : { scale: 1.04 }}
              whileTap={reduceMotion ? undefined : { scale: 0.96 }}
            >
              <span className="pointer-events-none absolute inset-0 -z-10 animate-flicker rounded-full bg-gold/30 blur-2xl" />
              <Image
                src="/assets/seal.png"
                alt="Vosak pečat"
                fill
                priority
                sizes="140px"
                className="select-none object-contain drop-shadow-seal"
                draggable={false}
              />
              <span className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-br from-white/0 via-white/0 to-transparent transition-all duration-700 group-hover:from-white/25" />
            </motion.button>
          )}

          {phase === "cracking" && <SealCrack key="crack" />}
        </AnimatePresence>
      </div>

      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{
          opacity: phase === "idle" || phase === "vibrating" ? 1 : 0,
          y: 0,
        }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="pointer-events-none absolute inset-x-0 top-0 z-[6] flex flex-col items-center px-4 pt-10 sm:pt-14"
      >
        <p className="text-[0.62rem] sm:text-xs tracking-[0.55em] uppercase text-ink-500/85">
          Pozivnica
        </p>
        <div className="gold-divider mt-3 w-24" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{
          opacity: phase === "idle" || phase === "vibrating" ? 1 : 0,
          y: 0,
        }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[6] flex flex-col items-center px-4 pb-10 text-center sm:pb-14"
      >
        <p className="font-serif italic text-ink-500 text-lg sm:text-xl">
          Dodirnite pečat
        </p>
        <p className="mt-1 text-[0.6rem] sm:text-[0.65rem] tracking-[0.45em] uppercase text-ink-400/80">
          da otvorite pozivnicu
        </p>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          className="mx-auto mt-4 h-5 w-[1px] bg-gradient-to-b from-gold/70 to-transparent"
        />
      </motion.div>

      <div className="grain-overlay" />
    </div>
  );
}

function CoupleImage() {
  return (
    <div className="relative h-full w-full">
      <Image
        src="/assets/couple.jpg"
        alt="T & P"
        fill
        priority
        sizes="100vw"
        className="object-cover object-right"
        style={{ objectPosition: "right center" }}
      />
    </div>
  );
}

function BackgroundAtmosphere() {
  return (
    <div className="pointer-events-none absolute inset-0">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(140% 90% at 50% 0%, rgba(212,176,106,0.18), transparent 55%), radial-gradient(120% 80% at 50% 100%, rgba(63,53,40,0.25), transparent 65%)",
        }}
      />
      <div className="absolute inset-0 paper-surface opacity-90" />
      <div className="absolute inset-0 bg-vignette" />
      <div className="grain-overlay" />
    </div>
  );
}

function SealCrack() {
  const shards = [
    { rotate: -18, x: -36, y: -14, scale: 0.9, delay: 0 },
    { rotate: 24, x: 38, y: -20, scale: 0.95, delay: 0.04 },
    { rotate: -8, x: -22, y: 26, scale: 0.85, delay: 0.06 },
    { rotate: 32, x: 30, y: 28, scale: 0.9, delay: 0.08 },
    { rotate: -42, x: -52, y: 8, scale: 0.7, delay: 0.05 },
    { rotate: 56, x: 56, y: 4, scale: 0.7, delay: 0.07 },
  ];
  return (
    <motion.div
      key="crack"
      className="absolute inset-0"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.25 }}
    >
      {shards.map((s, i) => (
        <motion.div
          key={i}
          className="absolute inset-0"
          initial={{ x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }}
          animate={{
            x: s.x,
            y: s.y,
            rotate: s.rotate,
            scale: s.scale,
            opacity: 0,
          }}
          transition={{
            duration: 0.55,
            ease: [0.65, 0, 0.35, 1],
            delay: s.delay,
          }}
          style={{
            clipPath:
              i === 0
                ? "polygon(50% 50%, 0% 0%, 45% 0%)"
                : i === 1
                ? "polygon(50% 50%, 55% 0%, 100% 0%, 100% 35%)"
                : i === 2
                ? "polygon(50% 50%, 0% 35%, 0% 100%, 40% 100%)"
                : i === 3
                ? "polygon(50% 50%, 100% 40%, 100% 100%, 55% 100%)"
                : i === 4
                ? "polygon(50% 50%, 0% 100%, 45% 100%, 45% 60%)"
                : "polygon(50% 50%, 55% 60%, 55% 100%, 100% 100%)",
          }}
        >
          <Image
            src="/assets/seal.png"
            alt=""
            fill
            sizes="200px"
            className="object-contain"
            draggable={false}
          />
        </motion.div>
      ))}
      <motion.div
        className="absolute inset-0 rounded-full bg-gold/40 blur-2xl"
        initial={{ opacity: 0.6, scale: 1 }}
        animate={{ opacity: 0, scale: 1.6 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      />
    </motion.div>
  );
}
