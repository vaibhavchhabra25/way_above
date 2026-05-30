interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  align?: "left" | "center";
  dark?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  align = "left",
  dark = false,
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-3 ${alignClass}`}>
      <span
        className={`text-xs font-body font-semibold uppercase tracking-[0.18em] ${
          dark ? "text-[#A8A29E]" : "text-[#5C8A5E]"
        }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`font-heading text-4xl sm:text-5xl font-semibold leading-tight ${
          dark ? "text-[#FAFAF9]" : "text-[#1C1917]"
        }`}
      >
        {title}
      </h2>
    </div>
  );
}
