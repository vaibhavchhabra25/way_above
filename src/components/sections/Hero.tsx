"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { ExplorerCharacter } from "@/components/ui/SectionCharacter";

const line1 = ["Building", "digital", "worlds."];
const line2 = ["Exploring", "the", "physical", "one."];

const wordVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const, delay: 0.2 + i * 0.08 },
  }),
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 overflow-hidden bg-[#FAFAF9] dot-grid-light">
      {/* Colour orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-[15%] right-[10%] w-[420px] h-[420px] rounded-full bg-[#5C8A5E]/12 blur-[110px]"
          animate={{ scale: [1, 1.08, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[20%] left-[5%] w-[340px] h-[340px] rounded-full bg-[#C4785A]/10 blur-[100px]"
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div
          className="absolute top-[55%] left-[40%] w-[280px] h-[280px] rounded-full bg-[#7C9CB8]/8 blur-[90px]"
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />
      </div>

      {/* Explorer character */}
      <motion.div
        className="absolute bottom-24 right-8 hidden lg:block"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <ExplorerCharacter />
      </motion.div>

      <div className="max-w-5xl mx-auto w-full pt-24 relative z-10">
        {/* Location pulse */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center gap-2 mb-10"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#5C8A5E] animate-pulse" />
          <span className="text-xs font-body uppercase tracking-[0.18em] text-[#78716C]">
            Bengaluru, India
          </span>
        </motion.div>

        {/* Animated word-by-word heading */}
        <h1 className="font-heading font-semibold text-5xl sm:text-7xl md:text-[5.5rem] leading-[1.05] overflow-hidden">
          <span className="flex flex-wrap gap-x-[0.25em]">
            {line1.map((word, i) => (
              <motion.span
                key={word + i}
                custom={i}
                variants={wordVariants}
                initial="hidden"
                animate="visible"
                className={word === "digital" ? "relative" : "text-[#1C1917]"}
              >
                {word === "digital" ? (
                  <>
                    <span className="relative z-10 text-[#1C1917]">{word}</span>
                    <motion.span
                      className="absolute bottom-1 left-0 right-0 h-[10px] bg-[#C4785A]/25 -z-0 rounded-sm"
                      initial={{ scaleX: 0, originX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.5, delay: 0.85, ease: "easeOut" as const }}
                    />
                  </>
                ) : (
                  word
                )}
              </motion.span>
            ))}
          </span>

          <span className="flex flex-wrap gap-x-[0.25em] mt-1">
            {line2.map((word, i) => (
              <motion.span
                key={word + i}
                custom={line1.length + i}
                variants={wordVariants}
                initial="hidden"
                animate="visible"
                className="text-[#78716C]"
              >
                {word}
              </motion.span>
            ))}
          </span>
        </h1>

        {/* Subtext + identity tags */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" as const, delay: 0.9 }}
          className="mt-10 flex flex-col sm:flex-row sm:items-start gap-6"
        >
          <p className="font-body text-base sm:text-lg text-[#78716C] leading-relaxed max-w-md">
            I spend my days teaching machines to think, and my weekends
            reminding myself that some things are better left unoptimized.
          </p>

          <div className="flex flex-wrap gap-2 sm:pt-1">
            {[
              { label: "AI/ML Engineer", color: "bg-[#5C8A5E]/10 text-[#3D6B4F] border-[#5C8A5E]/20" },
              { label: "Traveler", color: "bg-[#C4785A]/10 text-[#8A4A2A] border-[#C4785A]/20" },
              { label: "Guitarist", color: "bg-[#7C9CB8]/10 text-[#4A6B8A] border-[#7C9CB8]/20" },
            ].map(({ label, color }, i) => (
              <motion.span
                key={label}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.1 + i * 0.1, duration: 0.3 }}
                className={`px-3 py-1.5 rounded-full text-xs font-body border ${color}`}
              >
                {label}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#78716C] hover:text-[#5C8A5E] transition-colors z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.5 }}
      >
        <span className="text-[10px] tracking-[0.25em] uppercase font-body">scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={14} strokeWidth={1.5} />
        </motion.div>
      </motion.a>
    </section>
  );
}
