interface TechTagProps {
  label: string;
}

export default function TechTag({ label }: TechTagProps) {
  return (
    <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-body bg-[#F5F5F0] text-[#78716C] border border-[#E7E5E4]">
      {label}
    </span>
  );
}
