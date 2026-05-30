"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import AudioCard from "@/components/ui/AudioCard";
import { musicEntries } from "@/lib/data/music";
import { useScrollAnimation, fadeUpVariants, staggerContainerVariants } from "@/hooks/useScrollAnimation";
import { SOCIAL_LINKS } from "@/lib/constants";
import { GuitaristCharacter } from "@/components/ui/SectionCharacter";

function InstagramIcon() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

const genres = [
  { label: "Indie Folk", icon: "🌿" },
  { label: "Post-Rock", icon: "🌊" },
  { label: "Classical Guitar", icon: "🎸" },
  { label: "Alternative", icon: "⚡" },
  { label: "Jazz", icon: "🎷" },
  { label: "Ambient", icon: "🌙" },
];

// Decorative waveform bars
const bars = [4, 8, 12, 7, 14, 9, 5, 11, 6, 13, 8, 10, 4, 7, 12, 9, 6, 14, 8, 5];

export default function SonicSpace() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="sounds" className="relative py-28 px-6 bg-[#1C1917] overflow-hidden">
      {/* Background dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Warm glow from center */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#C4785A]/6 blur-[140px] rounded-full" />
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[250px] bg-[#7C9CB8]/5 blur-[100px] rounded-full" />
      </div>

      {/* Decorative waveform */}
      <div className="absolute bottom-0 left-0 right-0 flex items-end justify-center gap-[3px] px-12 opacity-10 pointer-events-none">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            className="w-2 rounded-t-sm bg-[#C4785A]"
            style={{ height: `${h * 4}px` }}
            animate={{ scaleY: [1, 0.4 + Math.random() * 0.8, 1] }}
            transition={{
              duration: 1.2 + Math.random() * 0.8,
              repeat: Infinity,
              delay: i * 0.06,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Guitarist character */}
      <div className="absolute bottom-16 right-4 hidden lg:block pointer-events-none opacity-80">
        <GuitaristCharacter />
      </div>

      <motion.div
        ref={ref}
        className="max-w-5xl mx-auto flex flex-col gap-16 relative z-10"
        variants={staggerContainerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        {/* Header */}
        <motion.div variants={fadeUpVariants}>
          <SectionHeading eyebrow="Sounds" title="Music is how I think." dark />
          <p className="mt-4 font-body text-base text-[#A8A29E] leading-relaxed max-w-lg">
            Not background noise. Not a playlist algorithm. Something closer to
            how some people read — attentively, looking for something.
          </p>
        </motion.div>

        {/* Guitar / @stringineer card */}
        <motion.div
          variants={fadeUpVariants}
          className="relative rounded-2xl border border-white/10 overflow-hidden"
        >
          {/* Card background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#C4785A]/15 via-[#1C1917] to-[#7C9CB8]/10" />

          <div className="relative p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start">
            <div className="text-5xl shrink-0">🎸</div>
            <div className="flex flex-col gap-3">
              <p className="font-heading font-semibold text-[#FAFAF9] text-xl">
                I play guitar.
              </p>
              <p className="font-body text-sm text-[#A8A29E] leading-relaxed max-w-md">
                Fingerpicking, covers of things I love, the occasional original
                idea. Nothing seriously recorded — just playing because it&apos;s the
                best way I know to be fully in one place for a few minutes.
              </p>
              <p className="font-body text-sm text-[#78716C] leading-relaxed max-w-md">
                I used to post covers on Instagram as{" "}
                <a
                  href={SOCIAL_LINKS.instagramMusic}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C4785A] hover:text-[#D4885A] transition-colors hover:underline underline-offset-2"
                >
                  @stringineer
                </a>{" "}
                — somewhere between engineer and strings. It&apos;s quiet there now,
                but that might change.
              </p>
              <a
                href={SOCIAL_LINKS.instagramMusic}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start mt-1 flex items-center gap-2 px-4 py-2 rounded-lg border border-[#C4785A]/25 bg-[#C4785A]/10 text-[#C4785A] hover:bg-[#C4785A]/20 hover:border-[#C4785A]/40 transition-all text-sm font-body"
              >
                <InstagramIcon />
                @stringineer on Instagram
              </a>
            </div>
          </div>
        </motion.div>

        {/* Genre tags */}
        <motion.div variants={fadeUpVariants}>
          <p className="text-[10px] font-body uppercase tracking-[0.2em] text-[#5C8A5E] mb-4">
            What moves me
          </p>
          <div className="flex flex-wrap gap-2">
            {genres.map((g, i) => (
              <motion.span
                key={g.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.3 + i * 0.07, duration: 0.3 }}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/8 bg-white/4 text-sm font-body text-[#A8A29E] hover:border-white/15 hover:text-[#FAFAF9] transition-colors cursor-default"
              >
                <span>{g.icon}</span>
                {g.label}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Music entries or placeholder */}
        {musicEntries.length > 0 ? (
          <motion.div variants={staggerContainerVariants} className="grid sm:grid-cols-2 gap-3">
            {musicEntries.map((entry) => (
              <motion.div key={entry.id} variants={fadeUpVariants}>
                <AudioCard entry={entry} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            variants={fadeUpVariants}
            className="rounded-xl border border-dashed border-white/10 p-8 text-center"
          >
            <p className="text-sm font-body text-[#4A4540]">
              {/* TODO: Add records and tracks to src/lib/data/music.ts */}
              Records and notes on what I&apos;ve been listening to — coming soon.
            </p>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
