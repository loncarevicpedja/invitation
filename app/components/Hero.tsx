"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import CoupleBackgroundOverlays from "./CoupleBackgroundOverlays";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[100svh] w-full items-center justify-start overflow-hidden pt-12 sm:pt-16"
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src="/assets/couple.jpg"
          alt="T & P"
          fill
          priority
          sizes="(min-width: 1024px) 430px, 100vw"
          className="object-cover object-right"
          style={{ objectPosition: "right center" }}
          onError={(e) => {
            const target = e.currentTarget as HTMLImageElement;
            target.src = "/assets/couple-placeholder.svg";
          }}
        />
        <CoupleBackgroundOverlays />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-3 pb-28 text-center sm:px-6 sm:pb-36">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, ease: "easeOut", delay: 0.2 }}
          className="w-full text-balance font-serif italic text-champagne-100/95 text-[20px] leading-snug"
        >
          Sa neizmernom radošću pozivamo Vas da svojim prisustvom uveličate
          početak našeg zajedničkog života.
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.94, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 2, ease: [0.22, 1, 0.36, 1], delay: 0.8 }}
          className="mt-8 mb-2 flex w-full flex-col items-center overflow-visible font-script gold-text leading-[1.05] tracking-[-0.01em]"
          style={{ fontSize: "clamp(5rem, 22cqw, 11rem)" }}
        >
          <span>Tijana</span>
          <span className="my-1 text-[0.38em] font-serif italic text-champagne-100/80">&amp;</span>
          <span>Predrag</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: "easeOut", delay: 1.6 }}
          className="mt-4 flex flex-col items-center"
        >
          <div className="flex items-center gap-3 text-[0.55rem] sm:text-[0.62rem] tracking-[0.5em] uppercase text-champagne-100/70">
            <span className="h-px w-8 bg-gold/60" />
            <span>Save the date</span>
            <span className="h-px w-8 bg-gold/60" />
          </div>
          <p
            className="mt-3 font-serif tracking-[0.28em] text-champagne-100"
            style={{ fontSize: "clamp(2rem, 6.5cqw, 3.5rem)", lineHeight: 1 }}
          >
            05<span className="text-gold mx-2">·</span>09<span className="text-gold mx-2">·</span>2026
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: "easeOut", delay: 1.95 }}
          className="mt-8 flex flex-col items-center"
        >
          <p className="font-serif italic text-champagne-100/80 text-sm sm:text-base tracking-wider">
            Svečana sala
          </p>
          <p
            className="mt-1 font-serif text-champagne-100"
            style={{ fontSize: "clamp(1.6rem, 4.5cqw, 2.4rem)" }}
          >
            “Exclusive L”
          </p>
          <p className="mt-6 font-serif italic text-champagne-100/75 text-[20px] leading-snug tracking-wide">
            S poštovanjem,
            <br />
            porodica Lončarević
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 2.6 }}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center text-champagne-100/70"
        >
          <span className="text-[0.55rem] tracking-[0.55em] uppercase">Skroluj</span>
          <motion.div
            animate={{ y: [0, 8, 0], opacity: [0.4, 1, 0.4] }}
            transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
            className="mt-6 h-7 w-[1px] bg-gradient-to-b from-gold to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
