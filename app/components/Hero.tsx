"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin } from "./icons";

const MAPS_URL = "https://maps.app.goo.gl/9riRropDyftBGLnZ9";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[100svh] w-full items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src="/assets/couple.jpg"
          alt="T & P"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right"
          onError={(e) => {
            const target = e.currentTarget as HTMLImageElement;
            target.src = "/assets/couple-placeholder.svg";
          }}
        />
        <div className="absolute inset-0 bg-ink-900/30" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/40 via-ink-900/10 to-ink-900/70" />
        <div className="absolute inset-0 bg-vignette" />
        <div className="grain-overlay" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-6 py-24 text-center sm:py-32">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: "easeOut", delay: 0.2 }}
          className="flex items-center gap-4 text-[0.62rem] sm:text-xs tracking-[0.55em] uppercase text-champagne-100/85"
        >
          <span className="h-px w-10 bg-gold/70" />
          <span>Pozivnica</span>
          <span className="h-px w-10 bg-gold/70" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.94, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 2, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
          className="mt-8 mb-8 w-full overflow-visible pb-4 font-script gold-text leading-[1.15] tracking-[-0.01em]"
          style={{ fontSize: "clamp(5.5rem, 19vw, 13rem)" }}
        >
          T <span className="text-champagne-100/80 px-2 align-[0.18em] text-[0.45em] font-serif italic">&amp;</span> P
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, ease: "easeOut", delay: 1.2 }}
          className="mt-10 max-w-xl text-balance font-serif italic text-champagne-100/95"
          style={{ fontSize: "clamp(1.05rem, 2.4vw, 1.35rem)" }}
        >
          Sa neizmernom radošću pozivamo Vas da svojim prisustvom uveličate
          početak našeg zajedničkog života.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: "easeOut", delay: 1.6 }}
          className="mt-12 flex flex-col items-center"
        >
          <div className="flex items-center gap-4 text-[0.62rem] sm:text-xs tracking-[0.55em] uppercase text-champagne-100/70">
            <span className="h-px w-10 bg-gold/60" />
            <span>Save the date</span>
            <span className="h-px w-10 bg-gold/60" />
          </div>
          <p
            className="mt-5 font-serif tracking-[0.3em] text-champagne-100"
            style={{ fontSize: "clamp(2.4rem, 8vw, 4.5rem)", lineHeight: 1 }}
          >
            05<span className="text-gold mx-2">·</span>09<span className="text-gold mx-2">·</span>2026
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: "easeOut", delay: 1.95 }}
          className="mt-12 flex flex-col items-center"
        >
          <p className="font-serif italic text-champagne-100/80 text-sm sm:text-base tracking-wider">
            Svečana sala
          </p>
          <p
            className="mt-1 font-serif text-champagne-100"
            style={{ fontSize: "clamp(1.6rem, 4.5vw, 2.4rem)" }}
          >
            “Exclusive L”
          </p>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="luxury-button mt-6"
          >
            <MapPin className="h-3.5 w-3.5" />
            Vidi u mapama
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 2.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center text-champagne-100/70"
        >
          <span className="text-[0.55rem] tracking-[0.55em] uppercase">Skroluj</span>
          <motion.div
            animate={{ y: [0, 8, 0], opacity: [0.4, 1, 0.4] }}
            transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
            className="mt-3 h-7 w-[1px] bg-gradient-to-b from-gold to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
