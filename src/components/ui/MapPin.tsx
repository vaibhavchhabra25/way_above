"use client";

import { useState } from "react";
import { TravelPin } from "@/types";

interface MapPinProps {
  location: TravelPin;
  onClick: () => void;
  x: number;
  y: number;
}

export default function MapPin({ location, onClick, x, y }: MapPinProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <g
      transform={`translate(${x}, ${y})`}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      role="button"
      aria-label={`Open ${location.name} journal`}
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onClick()}
      style={{ cursor: "pointer" }}
    >
      {/* Pulse ring */}
      <circle r={10} fill="#5C8A5E" opacity={0.15} />
      {/* Dot */}
      <circle
        r={5}
        fill="#5C8A5E"
        stroke="#FAFAF9"
        strokeWidth={1.5}
        style={{ transition: "r 0.15s ease" }}
      />

      {/* Tooltip */}
      {hovered && (
        <g transform="translate(10, -20)">
          <rect
            x={0}
            y={0}
            rx={4}
            ry={4}
            width={Math.max(location.name.length * 7 + 12, 60)}
            height={22}
            fill="#1C1917"
            opacity={0.85}
          />
          <text
            x={6}
            y={15}
            fontSize={11}
            fill="#FAFAF9"
            fontFamily="var(--font-inter), sans-serif"
          >
            {location.name}
          </text>
        </g>
      )}
    </g>
  );
}
