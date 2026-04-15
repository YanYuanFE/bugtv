import React from "react";
import type { CharacterProps } from "./types";

export const Dragonfly: React.FC<CharacterProps> = ({
  x,
  y,
  size,
  rotation = 0,
  flapPhase = 0,
  eyeDirection = { x: 0, y: 0 },
}) => {
  const s = size;
  // Fast, shallow flap
  const wingAngle = Math.sin(flapPhase * Math.PI * 2) * 30;
  const wingAngle2 = Math.sin(flapPhase * Math.PI * 2 + 0.5) * 30;
  const pupilOff = s * 0.06;
  const px = eyeDirection.x * pupilOff;
  const py = eyeDirection.y * pupilOff;

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotation})`}>
      {/* Front wings (longer) */}
      <ellipse
        cx={-s * 0.3} cy={-s * 0.15}
        rx={s * 1.4} ry={s * 0.25}
        fill="rgba(180, 220, 255, 0.4)"
        stroke="rgba(100, 160, 220, 0.5)" strokeWidth={0.8}
        transform={`rotate(${-10 - wingAngle}, 0, 0)`}
      />
      <ellipse
        cx={s * 0.3} cy={-s * 0.15}
        rx={s * 1.4} ry={s * 0.25}
        fill="rgba(180, 220, 255, 0.4)"
        stroke="rgba(100, 160, 220, 0.5)" strokeWidth={0.8}
        transform={`rotate(${10 + wingAngle}, 0, 0)`}
      />
      {/* Rear wings (shorter) */}
      <ellipse
        cx={-s * 0.25} cy={s * 0.15}
        rx={s * 1.0} ry={s * 0.2}
        fill="rgba(180, 220, 255, 0.35)"
        stroke="rgba(100, 160, 220, 0.4)" strokeWidth={0.6}
        transform={`rotate(${5 - wingAngle2}, 0, ${s * 0.1})`}
      />
      <ellipse
        cx={s * 0.25} cy={s * 0.15}
        rx={s * 1.0} ry={s * 0.2}
        fill="rgba(180, 220, 255, 0.35)"
        stroke="rgba(100, 160, 220, 0.4)" strokeWidth={0.6}
        transform={`rotate(${-5 + wingAngle2}, 0, ${s * 0.1})`}
      />

      {/* Thorax */}
      <ellipse cx={0} cy={0} rx={s * 0.25} ry={s * 0.3} fill="#2B7A78" />

      {/* Long abdomen (tail) — segmented */}
      {[0, 1, 2, 3, 4].map((i) => (
        <ellipse
          key={i}
          cx={0}
          cy={s * 0.5 + i * s * 0.32}
          rx={s * (0.18 - i * 0.02)}
          ry={s * 0.18}
          fill={i % 2 === 0 ? "#1B5E5B" : "#2B7A78"}
        />
      ))}
      {/* Tail tip */}
      <ellipse cx={0} cy={s * 1.85} rx={s * 0.06} ry={s * 0.1} fill="#1B5E5B" />

      {/* Head */}
      <circle cx={0} cy={-s * 0.35} r={s * 0.28} fill="#2B7A78" />

      {/* Large compound eyes */}
      <circle cx={-s * 0.22} cy={-s * 0.4} r={s * 0.18} fill="#4ECDC4" />
      <circle cx={s * 0.22} cy={-s * 0.4} r={s * 0.18} fill="#4ECDC4" />
      {/* Pupils */}
      <circle cx={-s * 0.22 + px} cy={-s * 0.4 + py} r={s * 0.07} fill="#1a4a48" />
      <circle cx={s * 0.22 + px} cy={-s * 0.4 + py} r={s * 0.07} fill="#1a4a48" />
      {/* Eye highlight */}
      <circle cx={-s * 0.18} cy={-s * 0.44} r={s * 0.04} fill="rgba(255,255,255,0.5)" />
      <circle cx={s * 0.26} cy={-s * 0.44} r={s * 0.04} fill="rgba(255,255,255,0.5)" />
    </g>
  );
};
