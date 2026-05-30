"use client";

import { motion } from "framer-motion";
import NiceAvatar from "react-nice-avatar";

/**
 * Section characters using react-nice-avatar for the avatar,
 * with custom SVG environment animations layered behind each one.
 *
 * Animation rule: only the WHOLE avatar floats (y). Environment
 * elements animate independently. No body-part rotations.
 */

/** Shared float for all avatars */
const FLOAT = {
  animate: { y: [0, -7, 0] },
  transition: { duration: 3.5, repeat: Infinity, ease: "easeInOut" as const },
};

const AVATAR_SIZE = 120;

/** Shared base props — warm brown skin + dark hair */
const BASE_AVATAR = {
  sex: "man" as const,
  faceColor: "#D4A574",
  earSize: "small" as const,
  hairColor: "#2C1A0E",
  hairStyle: "thick" as const,
  eyeStyle: "oval" as const,
  noseStyle: "short" as const,
  mouthStyle: "smile" as const,
  isGradient: false,
};

/* ═══════════════════════════════════════════════
   1. HERO — Explorer: beanie hat, twinkling stars
═══════════════════════════════════════════════ */
export function ExplorerCharacter() {
  const stars = [
    { cx: 22, cy: 30, r: 3.5, color: "#C4785A", delay: 0 },
    { cx: 160, cy: 18, r: 2.5, color: "#7C9CB8", delay: 0.5 },
    { cx: 172, cy: 65, r: 4,   color: "#5C8A5E", delay: 1 },
    { cx: 14,  cy: 80, r: 2,   color: "#C4785A", delay: 1.5 },
    { cx: 148, cy: 44, r: 2.5, color: "#D4A574", delay: 0.8 },
  ];

  return (
    <div className="relative" style={{ width: 190, height: 220 }}>
      {/* Environment SVG */}
      <svg
        className="absolute inset-0"
        viewBox="0 0 190 220"
        width={190}
        height={220}
        aria-hidden="true"
        style={{ overflow: "visible" }}
      >
        {/* Twinkling stars */}
        {stars.map((s, i) => (
          <motion.circle
            key={i}
            cx={s.cx} cy={s.cy} r={s.r} fill={s.color}
            animate={{ opacity: [0.2, 1, 0.2], r: [s.r * 0.7, s.r, s.r * 0.7] }}
            transition={{ duration: 2 + i * 0.3, repeat: Infinity, delay: s.delay, ease: "easeInOut" }}
          />
        ))}
        {/* Horizon + ground */}
        <line x1={10} y1={202} x2={180} y2={202} stroke="#E7E5E4" strokeWidth={2} />
        <path d="M10 202 Q95 190 180 202" fill="#E7E5E4" />
        {/* Wind streaks */}
        {[100, 116, 132].map((y, i) => (
          <motion.line
            key={i}
            x1={-20} y1={y} x2={20} y2={y}
            stroke="#C4785A" strokeWidth={1.5} strokeLinecap="round" opacity={0.4}
            animate={{ x: [0, 40, 80], opacity: [0, 0.5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.5, ease: "easeOut" }}
          />
        ))}
      </svg>

      {/* Avatar */}
      <motion.div
        className="absolute bottom-3 left-1/2 -translate-x-1/2"
        {...FLOAT}
      >
        <NiceAvatar
          style={{ width: AVATAR_SIZE, height: AVATAR_SIZE }}
          {...BASE_AVATAR}
          hatStyle="beanie"
          hatColor="#C4785A"
          glassesStyle="none"
          shirtStyle="polo"
          shirtColor="#5C8A5E"
          bgColor="#FAFAF9"
        />
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   2. ABOUT — Reader: round glasses, coffee steam
═══════════════════════════════════════════════ */
export function ReaderCharacter() {
  return (
    <div className="relative" style={{ width: 190, height: 220 }}>
      {/* Environment SVG */}
      <svg
        className="absolute inset-0"
        viewBox="0 0 190 220"
        width={190}
        height={220}
        aria-hidden="true"
        style={{ overflow: "visible" }}
      >
        {/* Soft glow behind */}
        <circle cx={95} cy={150} r={72} fill="#C4785A" opacity={0.05} />

        {/* Coffee mug — static to the right */}
        <rect x={140} y={158} width={28} height={32} rx={6} fill="#C4785A" />
        <rect x={136} y={155} width={36} height={7} rx={3.5} fill="#A05A3A" />
        <path d="M168 167 Q178 167 178 178 Q178 189 168 189" stroke="#A05A3A" strokeWidth={3} fill="none" strokeLinecap="round" />

        {/* Steam */}
        {[0, 1, 2].map((i) => (
          <motion.path
            key={i}
            d={`M${146 + i * 6},154 C${144 + i * 6},142 ${150 + i * 6},134 ${146 + i * 6},122`}
            stroke="#A8A29E" strokeWidth={1.8} fill="none" strokeLinecap="round"
            animate={{ opacity: [0, 0.7, 0], y: [0, -10], scaleX: [1, 1.2, 0.8] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.55, ease: "easeOut" }}
          />
        ))}

        {/* Ground */}
        <ellipse cx={95} cy={212} rx={78} ry={12} fill="#D4C4A8" opacity={0.35} />
      </svg>

      {/* Avatar */}
      <motion.div
        className="absolute bottom-3 left-1/2 -translate-x-1/2"
        {...FLOAT}
      >
        <NiceAvatar
          style={{ width: AVATAR_SIZE, height: AVATAR_SIZE }}
          {...BASE_AVATAR}
          hatStyle="none"
          glassesStyle="round"
          shirtStyle="polo"
          shirtColor="#7C9CB8"
          bgColor="#EDE8DF"
        />
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   3. WORK — Coder: square glasses, live code lines
═══════════════════════════════════════════════ */
export function CoderCharacter() {
  return (
    <div className="relative" style={{ width: 200, height: 220 }}>
      {/* Environment SVG */}
      <svg
        className="absolute inset-0"
        viewBox="0 0 200 220"
        width={200}
        height={220}
        aria-hidden="true"
        style={{ overflow: "visible" }}
      >
        {/* Desk */}
        <rect x={18} y={172} width={164} height={9} rx={4} fill="#1A3A1C" opacity={0.6} />
        <rect x={36} y={181} width={7} height={28} rx={3} fill="#1A3A1C" opacity={0.4} />
        <rect x={157} y={181} width={7} height={28} rx={3} fill="#1A3A1C" opacity={0.4} />

        {/* Laptop screen */}
        <rect x={45} y={120} width={110} height={54} rx={5} fill="#0F2010" />
        <rect x={45} y={120} width={110} height={5} rx={5} fill="#1A3A1C" />
        {/* Traffic lights */}
        {(["#C45A5A", "#C4A45A", "#5C8A5E"] as const).map((c, i) => (
          <circle key={i} cx={55 + i * 10} cy={123} r={2.5} fill={c} />
        ))}
        {/* Animated code lines */}
        {[134, 141, 148, 155, 162].map((y, i) => (
          <motion.rect
            key={y} x={52} y={y} height={4} rx={2}
            fill={([" #5C8A5E", "#7C9CB8", "#8EC490", "#A8C4AA", "#5C8A5E"] as const)[i]}
            animate={{ width: [0, ([55, 40, 70, 30, 60] as const)[i], 0] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.35, ease: "easeInOut" }}
          />
        ))}
        {/* Cursor blink */}
        <motion.rect
          x={53} y={134} width={2} height={10} rx={1} fill="#8EC490"
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.7, repeat: Infinity }}
        />
        {/* Laptop base */}
        <rect x={36} y={172} width={128} height={6} rx={3} fill="#1A3A1C" opacity={0.5} />

        {/* Floating code snippets */}
        {[
          { x: 14,  y: 68,  text: "</>", color: "#5C8A5E", delay: 0 },
          { x: 168, y: 52,  text: "{}",  color: "#7C9CB8", delay: 0.7 },
          { x: 8,   y: 116, text: "fn",  color: "#8EC490", delay: 1.3 },
        ].map((t, i) => (
          <motion.text
            key={i} x={t.x} y={t.y} fontSize={12} fill={t.color}
            fontFamily="monospace" fontWeight="bold"
            animate={{ opacity: [0.1, 0.65, 0.1], y: [t.y, t.y - 8, t.y] }}
            transition={{ duration: 3, repeat: Infinity, delay: t.delay, ease: "easeInOut" }}
          >
            {t.text}
          </motion.text>
        ))}
      </svg>

      {/* Avatar */}
      <motion.div
        className="absolute bottom-3 left-1/2 -translate-x-1/2"
        {...FLOAT}
      >
        <NiceAvatar
          style={{ width: AVATAR_SIZE, height: AVATAR_SIZE }}
          {...BASE_AVATAR}
          hatStyle="none"
          glassesStyle="square"
          shirtStyle="hoody"
          shirtColor="#3D6B4F"
          bgColor="#243B26"
        />
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   4. ADVENTURES — Hiker: turban hat, birds fly across
═══════════════════════════════════════════════ */
export function HikerCharacter() {
  return (
    <div className="relative" style={{ width: 200, height: 230 }}>
      {/* Environment SVG */}
      <svg
        className="absolute inset-0"
        viewBox="0 0 200 230"
        width={200}
        height={230}
        aria-hidden="true"
        style={{ overflow: "visible" }}
      >
        {/* Mountains */}
        <polygon points="0,218 60,108 118,218" fill="#D4A07A" opacity={0.35} />
        <polygon points="75,218 145,88 200,218" fill="#C4785A" opacity={0.28} />
        <polygon points="0,218 45,145 90,218" fill="#E8C49A" opacity={0.22} />
        {/* Snow caps */}
        <polygon points="60,108 52,133 68,133" fill="white" opacity={0.4} />
        <polygon points="145,88 135,118 155,118" fill="white" opacity={0.4} />
        {/* Ground */}
        <ellipse cx={100} cy={222} rx={82} ry={14} fill="#D4A07A" opacity={0.35} />

        {/* Birds animate left-to-right */}
        {[
          { startX: -20, y: 52, delay: 0 },
          { startX: -40, y: 38, delay: 0.8 },
          { startX: -10, y: 66, delay: 1.5 },
        ].map((b, i) => (
          <motion.g
            key={i}
            animate={{ x: [b.startX, b.startX + 220], y: [b.y, b.y - 12, b.y], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 5, repeat: Infinity, delay: b.delay, ease: "easeInOut" }}
          >
            <path d="M0,0 Q4,-5 8,0" stroke="#A08060" strokeWidth={1.5} fill="none" strokeLinecap="round" />
            <path d="M8,0 Q12,-5 16,0" stroke="#A08060" strokeWidth={1.5} fill="none" strokeLinecap="round" />
          </motion.g>
        ))}
      </svg>

      {/* Avatar */}
      <motion.div
        className="absolute bottom-3 left-1/2 -translate-x-1/2"
        {...FLOAT}
      >
        <NiceAvatar
          style={{ width: AVATAR_SIZE, height: AVATAR_SIZE }}
          {...BASE_AVATAR}
          hatStyle="turban"
          hatColor="#8B6A40"
          glassesStyle="none"
          shirtStyle="short"
          shirtColor="#C4785A"
          bgColor="#F7EDD8"
        />
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   5. SOUNDS — Guitarist: happy eyes, notes float
═══════════════════════════════════════════════ */
export function GuitaristCharacter() {
  const noteList = [
    { x: 148, y: 120, note: "♪", color: "#C4785A", delay: 0 },
    { x: 168, y: 88,  note: "♫", color: "#7C9CB8", delay: 0.7 },
    { x: 158, y: 54,  note: "♩", color: "#C4785A", delay: 1.3 },
    { x: 178, y: 105, note: "♬", color: "#8EC490", delay: 1.9 },
  ];

  return (
    <div className="relative" style={{ width: 200, height: 230 }}>
      {/* Environment SVG */}
      <svg
        className="absolute inset-0"
        viewBox="0 0 200 230"
        width={200}
        height={230}
        aria-hidden="true"
        style={{ overflow: "visible" }}
      >
        {/* Floor shadow */}
        <ellipse cx={100} cy={222} rx={72} ry={12} fill="#2A2520" opacity={0.5} />

        {/* Floating music notes */}
        {noteList.map((n, i) => (
          <motion.text
            key={i} x={n.x} y={n.y} fontSize={18} fill={n.color}
            animate={{ opacity: [0, 0.9, 0], y: [n.y, n.y - 40], x: [n.x, n.x + 6] }}
            transition={{ duration: 2.8, repeat: Infinity, delay: n.delay, ease: "easeOut" }}
          >
            {n.note}
          </motion.text>
        ))}

        {/* Sound ripples radiating outward */}
        {[1, 2, 3].map((i) => (
          <motion.ellipse
            key={i} cx={100} cy={185} rx={18 + i * 10} ry={10 + i * 5}
            stroke="#C4785A" strokeWidth={1} fill="none"
            animate={{ opacity: [0.4, 0], scale: [0.8, 1.4] }}
            transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.45, ease: "easeOut" }}
            style={{ transformOrigin: "100px 185px" }}
          />
        ))}
      </svg>

      {/* Avatar */}
      <motion.div
        className="absolute bottom-3 left-1/2 -translate-x-1/2"
        {...FLOAT}
      >
        <NiceAvatar
          style={{ width: AVATAR_SIZE, height: AVATAR_SIZE }}
          {...BASE_AVATAR}
          eyeStyle="smile"
          mouthStyle="laugh"
          hatStyle="none"
          glassesStyle="none"
          shirtStyle="hoody"
          shirtColor="#3A2520"
          bgColor="#1C1917"
        />
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   6. CONTACT — Waver: big smile, paper plane arc
═══════════════════════════════════════════════ */
export function WaverCharacter() {
  return (
    <div className="relative" style={{ width: 200, height: 220 }}>
      {/* Environment SVG */}
      <svg
        className="absolute inset-0"
        viewBox="0 0 200 220"
        width={200}
        height={220}
        aria-hidden="true"
        style={{ overflow: "visible" }}
      >
        {/* Soft glow */}
        <circle cx={100} cy={148} r={72} fill="#5C8A5E" opacity={0.07} />
        {/* Ground */}
        <ellipse cx={100} cy={212} rx={78} ry={13} fill="#C8D8C8" opacity={0.5} />

        {/* Paper airplane flies across */}
        <motion.g
          animate={{
            x: [-50, 0, 60, 130, 200],
            y: [70, 50, 35, 50, 20],
            opacity: [0, 1, 1, 1, 0],
            rotate: [-10, -5, 0, 5, 10],
          }}
          transition={{ duration: 4, repeat: Infinity, delay: 0.5, ease: "easeInOut" }}
        >
          <polygon points="0,0 -14,8 0,5" fill="#5C8A5E" />
          <polygon points="0,0 -14,8 -12,2" fill="#3D6B4F" />
        </motion.g>

        {/* Sparkles */}
        {[
          { cx: 158, cy: 80,  delay: 0 },
          { cx: 174, cy: 110, delay: 0.6 },
          { cx: 152, cy: 130, delay: 1.2 },
        ].map((s, i) => (
          <motion.g
            key={i}
            animate={{ opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: s.delay }}
            style={{ transformOrigin: `${s.cx}px ${s.cy}px` }}
          >
            <line x1={s.cx - 5} y1={s.cy} x2={s.cx + 5} y2={s.cy} stroke="#5C8A5E" strokeWidth={1.5} strokeLinecap="round" />
            <line x1={s.cx} y1={s.cy - 5} x2={s.cx} y2={s.cy + 5} stroke="#5C8A5E" strokeWidth={1.5} strokeLinecap="round" />
          </motion.g>
        ))}
      </svg>

      {/* Avatar — gentle sway on top of float */}
      <motion.div
        className="absolute bottom-3 left-1/2 -translate-x-1/2"
        animate={{ y: [0, -7, 0], rotate: [-1.5, 1.5, -1.5] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <NiceAvatar
          style={{ width: AVATAR_SIZE, height: AVATAR_SIZE }}
          {...BASE_AVATAR}
          eyeStyle="circle"
          mouthStyle="laugh"
          hatStyle="none"
          glassesStyle="none"
          shirtStyle="polo"
          shirtColor="#5C8A5E"
          bgColor="#EFF4EE"
        />
      </motion.div>
    </div>
  );
}
