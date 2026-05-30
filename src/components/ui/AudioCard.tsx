import { Music } from "lucide-react";
import { MusicEntry } from "@/types";

interface AudioCardProps {
  entry: MusicEntry;
}

export default function AudioCard({ entry }: AudioCardProps) {
  return (
    <article className="flex gap-4 p-4 rounded-xl border border-[#E7E5E4] bg-[#F5F5F0] hover:shadow-sm hover:scale-[1.01] transition-all duration-200">
      {/* Album art */}
      <div className="shrink-0 w-16 h-16 rounded-lg bg-[#E7E5E4] flex items-center justify-center overflow-hidden">
        {entry.coverUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={entry.coverUrl}
            alt={`${entry.title} by ${entry.artist}`}
            className="w-full h-full object-cover"
          />
        ) : (
          <Music size={20} className="text-[#78716C]" />
        )}
      </div>

      <div className="flex flex-col justify-center gap-1 min-w-0">
        <p className="font-heading font-medium text-[#1C1917] text-sm truncate">
          {entry.title}
        </p>
        <p className="text-xs text-[#78716C] truncate">{entry.artist}</p>
        {entry.note && (
          <p className="text-xs text-[#78716C]/80 italic leading-relaxed mt-1 line-clamp-2">
            {entry.note}
          </p>
        )}
      </div>
    </article>
  );
}
