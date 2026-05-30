"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/ui/ProjectCard";
import { projects } from "@/lib/data/projects";
import { useScrollAnimation, fadeUpVariants, staggerContainerVariants } from "@/hooks/useScrollAnimation";
import { CoderCharacter } from "@/components/ui/SectionCharacter";

const skillGroups = [
  {
    category: "AI & Machine Learning",
    skills: ["PyTorch", "LangChain", "LangGraph", "RAG Pipelines", "Transformers", "OpenCV", "Agentic Workflows"],
  },
  {
    category: "Languages",
    skills: ["Python", "TypeScript", "JavaScript"],
  },
  {
    category: "Frameworks & Tools",
    skills: ["FastAPI", "Streamlit", "Next.js", "React", "Redis", "Docker", "Git"],
  },
];

export default function TechCanvas() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="work" className="relative py-28 px-6 bg-[#243B26] dot-grid-dark overflow-hidden">
      {/* Glow accents */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[500px] h-[300px] bg-[#5C8A5E]/12 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[250px] bg-[#7FB880]/8 blur-[100px] rounded-full" />
      </div>

      {/* Coder character */}
      <div className="absolute bottom-16 right-6 hidden lg:block pointer-events-none opacity-85">
        <CoderCharacter />
      </div>

      <motion.div
        ref={ref}
        className="max-w-5xl mx-auto flex flex-col gap-16 relative z-10"
        variants={staggerContainerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.div variants={fadeUpVariants}>
          <SectionHeading eyebrow="Work" title="What I work with." dark />
        </motion.div>

        {/* Skills */}
        <motion.div variants={staggerContainerVariants} className="flex flex-col gap-8">
          {skillGroups.map((group) => (
            <motion.div key={group.category} variants={fadeUpVariants}>
              <p className="text-[10px] font-body uppercase tracking-[0.2em] text-[#5C8A5E] mb-3">
                {group.category}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-full text-sm font-body border border-[#5C8A5E]/25 bg-[#5C8A5E]/10 text-[#8EC490] hover:bg-[#5C8A5E]/20 hover:border-[#5C8A5E]/40 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Divider */}
        <motion.div variants={fadeUpVariants} className="flex items-center gap-4">
          <div className="flex-1 h-px bg-white/8" />
          <span className="text-[10px] font-body uppercase tracking-[0.2em] text-[#5C8A5E]">
            Projects
          </span>
          <div className="flex-1 h-px bg-white/8" />
        </motion.div>

        {/* Projects grid */}
        <motion.div
          variants={staggerContainerVariants}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {projects.map((project) => (
            <motion.div key={project.id} variants={fadeUpVariants}>
              <ProjectCard {...project} dark />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
