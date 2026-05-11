"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

type Particle = {
  left: string;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
};

export default function Particles() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const particles = useMemo<Particle[]>(() => {
    const seed = 42;
    let s = seed;
    const rand = () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
    return Array.from({ length: 28 }, () => ({
      left: `${rand() * 100}%`,
      size: rand() * 3 + 1.2,
      duration: 12 + rand() * 14,
      delay: rand() * 12,
      drift: (rand() - 0.5) * 60,
      opacity: 0.35 + rand() * 0.4,
    }));
  }, []);

  if (!mounted) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[5] overflow-hidden">
      {particles.map((p, i) => (
        <motion.span
          key={i}
          className="absolute bottom-[-10vh] rounded-full bg-gold/60 blur-[1px]"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            boxShadow: "0 0 12px rgba(212, 176, 106, 0.55)",
          }}
          initial={{ y: 0, x: 0 }}
          animate={{
            y: "-115vh",
            x: [0, p.drift, -p.drift / 2, p.drift / 3, 0],
            opacity: [0, p.opacity, p.opacity, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
