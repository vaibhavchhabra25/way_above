"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { useScrollAnimation, fadeUpVariants, staggerContainerVariants } from "@/hooks/useScrollAnimation";
import { ReaderCharacter } from "@/components/ui/SectionCharacter";

const interests = [
  { label: "Agentic AI", icon: "🤖" },
  { label: "Mountain trekking", icon: "⛰️" },
  { label: "Guitar", icon: "🎸" },
  { label: "Film photography", icon: "📷" },
  { label: "Strong coffee", icon: "☕" },
  { label: "Good writing", icon: "📖" },
];

export default function About() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="about" className="relative py-28 px-6 bg-[#EDE8DF] diagonal-lines overflow-hidden">
      {/* Reader character */}
      <div className="absolute bottom-12 right-6 hidden lg:block pointer-events-none opacity-90">
        <ReaderCharacter />
      </div>

      <motion.div
        ref={ref}
        className="max-w-5xl mx-auto relative z-10"
        variants={staggerContainerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <div className="grid md:grid-cols-[1fr_1.7fr] gap-12 md:gap-20 items-start">
          {/* Left */}
          <motion.div
            variants={{ hidden: { opacity: 0, x: -30 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" as const } } }}
            className="flex flex-col gap-8"
          >
            <SectionHeading eyebrow="About" title="A little context." />

            {/* Photo placeholder with decorative frame */}
            <div className="relative w-full max-w-[260px]">
              <div className="absolute -top-2 -left-2 w-full h-full rounded-2xl border-2 border-[#C4785A]/30" />
              <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-[#D6D0C8] border border-[#C8C2B8]">
                <div className="absolute inset-0 bg-gradient-to-br from-[#C4785A]/15 to-[#5C8A5E]/15" />
                <div className="absolute inset-0 flex items-center justify-center text-sm text-[#78716C]">
                  {/* TODO: personal photo */}
                  Photo coming soon
                </div>
              </div>
            </div>

            {/* Interest chips */}
            <div className="flex flex-wrap gap-2">
              {interests.map((item, i) => (
                <motion.span
                  key={item.label}
                  variants={{ hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1, transition: { delay: i * 0.05, duration: 0.3 } } }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-body bg-[#FAFAF9]/70 border border-[#C8C2B8] text-[#78716C]"
                >
                  <span>{item.icon}</span>
                  {item.label}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Right — narrative */}
          <motion.div
            variants={{ hidden: { opacity: 0, x: 30 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" as const, delay: 0.15 } } }}
            className="flex flex-col gap-6 pt-1"
          >
            <p className="font-body text-lg text-[#2C2420] leading-relaxed">
              I&apos;m an AI/ML engineer at Accenture — building things like agentic
              workflows, RAG pipelines, and systems that try to make language
              useful at scale. I studied Artificial Intelligence at IIT Hyderabad,
              which taught me that the most interesting problems sit at the edges
              of what&apos;s clearly defined.
            </p>

            <p className="font-body text-base text-[#6B5E55] leading-relaxed">
              Outside of work, I move around. Not to collect passport stamps, but
              to collect the kind of experiences that don&apos;t compress well into
              words — a quiet hour in an unfamiliar city, a mountain trail that
              asks more of you than you expected. I&apos;m slowly building a map of
              the world I&apos;ve actually moved through.
            </p>

            <p className="font-body text-base text-[#6B5E55] leading-relaxed">
              Music is the other thread. I play guitar — mostly fingerpicking,
              covers of things that move me — and I listen in a way that feels
              closer to reading than background noise. This site is my attempt
              to keep all these threads visible: the technical work, the places,
              the sounds.
            </p>

            {/* Stats row */}
            <motion.div
              variants={fadeUpVariants}
              className="mt-4 grid grid-cols-2 gap-4 pt-6 border-t border-[#C8C2B8]"
            >
              {[
                { label: "Education", value: "B.Tech AI — IIT Hyderabad" },
                { label: "Currently", value: "AI/ML Engineer, Accenture" },
              ].map(({ label, value }) => (
                <div key={label} className="flex flex-col gap-1">
                  <span className="text-[10px] font-body uppercase tracking-[0.18em] text-[#A0948A]">{label}</span>
                  <span className="text-sm font-body font-medium text-[#2C2420]">{value}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
