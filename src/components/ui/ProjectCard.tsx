import { ExternalLink } from "lucide-react";

function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

interface ProjectCardProps {
  name: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  demoUrl?: string;
  period?: string;
  comingSoon?: boolean;
  dark?: boolean;
}

export default function ProjectCard({
  name,
  description,
  tags,
  githubUrl,
  demoUrl,
  period,
  comingSoon = false,
  dark = false,
}: ProjectCardProps) {
  if (comingSoon) {
    return (
      <div className={`rounded-xl border border-dashed p-6 flex flex-col items-center justify-center min-h-[200px] text-center ${
        dark ? "border-white/10 bg-white/5 text-white/30" : "border-[#E7E5E4] bg-[#F5F5F0]/50 text-[#78716C]/60"
      }`}>
        <span className={`text-sm ${dark ? "text-white/40" : "text-[#78716C]"}`}>{name}</span>
        <p className={`text-xs mt-1 ${dark ? "text-white/25" : "text-[#78716C]/50"}`}>{description}</p>
      </div>
    );
  }

  return (
    <article className={`group rounded-xl border p-6 flex flex-col gap-4 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 ${
      dark
        ? "border-white/12 bg-white/6 hover:bg-white/10 hover:border-white/22"
        : "border-[#D6D3D1] bg-[#F5F0E8] hover:shadow-[#C4785A]/10"
    }`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className={`font-heading font-semibold text-lg leading-snug ${dark ? "text-[#E8F0E9]" : "text-[#1C1917]"}`}>
            {name}
          </h3>
          {period && (
            <span className={`text-xs mt-0.5 block ${dark ? "text-[#7A9E7C]" : "text-[#78716C]"}`}>{period}</span>
          )}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub repository for ${name}`}
              className={`transition-colors ${dark ? "text-[#7A9E7C] hover:text-[#A8C4AA]" : "text-[#78716C] hover:text-[#1C1917]"}`}
            >
              <GithubIcon size={18} />
            </a>
          )}
          {demoUrl && (
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live demo for ${name}`}
              className={`transition-colors ${dark ? "text-[#7A9E7C] hover:text-[#A8C4AA]" : "text-[#78716C] hover:text-[#1C1917]"}`}
            >
              <ExternalLink size={18} />
            </a>
          )}
        </div>
      </div>

      <p className={`text-sm leading-relaxed ${dark ? "text-[#8CA88E]" : "text-[#6B5E55]"}`}>{description}</p>

      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-auto">
          {tags.map((tag) => (
            <span
              key={tag}
              className={`px-2.5 py-0.5 rounded-full text-xs font-body border ${
                dark
                  ? "bg-[#5C8A5E]/15 text-[#8EC490] border-[#5C8A5E]/25"
                  : "bg-[#EDE8DF] text-[#6B5E55] border-[#C8C2B8]"
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
