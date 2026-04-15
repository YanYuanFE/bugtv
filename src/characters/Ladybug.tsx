import React from "react";
import type { CharacterProps } from "./types";

export const Ladybug: React.FC<CharacterProps> = ({
  x,
  y,
  size,
  rotation = 0,
  flapPhase = 0,
  eyeDirection = { x: 0, y: 0 },
}) => {
  const s = size;
  // Small wings peek out when moving
  const wingPeek = Math.sin(flapPhase * Math.PI * 2) * 18;
  const pupilOff = s * 0.05;
  const px = eyeDirection.x * pupilOff;
  const py = eyeDirection.y * pupilOff;

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotation})`}>
      {/* Inner wings (translucent, peek out) */}
      <ellipse
        cx={-s * 0.4} cy={-s * 0.05}
        rx={s * 0.7} ry={s * 0.3}
        fill="rgba(200, 180, 160, 0.3)"
        stroke="rgba(160, 140, 120, 0.3)" strokeWidth={0.5}
        transform={`rotate(${-15 - wingPeek}, 0, 0)`}
      />
      <ellipse
        cx={s * 0.4} cy={-s * 0.05}
        rx={s * 0.7} ry={s * 0.3}
        fill="rgba(200, 180, 160, 0.3)"
        stroke="rgba(160, 140, 120, 0.3)" strokeWidth={0.5}
        transform={`rotate(${15 + wingPeek}, 0, 0)`}
      />

      {/* Shell (red dome) */}
      <ellipse cx={0} cy={s * 0.05} rx={s * 0.85} ry={s * 0.8} fill="#E23636" />

      {/* Shell center line */}
      <line x1={0} y1={-s * 0.7} x2={0} y2={s * 0.8} stroke="#1a1a1a" strokeWidth={1.5} />

      {/* Spots */}
      <circle cx={-s * 0.35} cy={-s * 0.2} r={s * 0.15} fill="#1a1a1a" />
      <circle cx={s * 0.35} cy={-s * 0.2} r={s * 0.15} fill="#1a1a1a" />
      <circle cx={-s * 0.25} cy={s * 0.3} r={s * 0.13} fill="#1a1a1a" />
      <circle cx={s * 0.25} cy={s * 0.3} r={s * 0.13} fill="#1a1a1a" />
      <circle cx={-s * 0.45} cy={s * 0.1} r={s * 0.1} fill="#1a1a1a" />
      <circle cx={s * 0.45} cy={s * 0.1} r={s * 0.1} fill="#1a1a1a" />

      {/* Head */}
      <circle cx={0} cy={-s * 0.7} r={s * 0.35} fill="#1a1a1a" />

      {/* Eyes */}
      <circle cx={-s * 0.16} cy={-s * 0.75} r={s * 0.12} fill="white" />
      <circle cx={-s * 0.16 + px} cy={-s * 0.75 + py} r={s * 0.06} fill="#222" />
      <circle cx={s * 0.16} cy={-s * 0.75} r={s * 0.12} fill="white" />
      <circle cx={s * 0.16 + px} cy={-s * 0.75 + py} r={s * 0.06} fill="#222" />

      {/* Antennae */}
      <path
        d={`M ${-s * 0.1} ${-s * 0.95} Q ${-s * 0.2} ${-s * 1.25} ${-s * 0.3} ${-s * 1.2}`}
        stroke="#1a1a1a" strokeWidth={1.3} fill="none" strokeLinecap="round"
      />
      <circle cx={-s * 0.3} cy={-s * 1.2} r={2} fill="#1a1a1a" />
      <path
        d={`M ${s * 0.1} ${-s * 0.95} Q ${s * 0.2} ${-s * 1.25} ${s * 0.3} ${-s * 1.2}`}
        stroke="#1a1a1a" strokeWidth={1.3} fill="none" strokeLinecap="round"
      />
      <circle cx={s * 0.3} cy={-s * 1.2} r={2} fill="#1a1a1a" />

      {/* Legs */}
      {[-1, 1].map((side) => (
        <React.Fragment key={side}>
          <line x1={side * s * 0.5} y1={-s * 0.15} x2={side * s * 0.8} y2={s * 0.1}
            stroke="#1a1a1a" strokeWidth={1} strokeLinecap="round" />
          <line x1={side * s * 0.55} y1={s * 0.15} x2={side * s * 0.85} y2={s * 0.4}
            stroke="#1a1a1a" strokeWidth={1} strokeLinecap="round" />
          <line x1={side * s * 0.45} y1={s * 0.45} x2={side * s * 0.7} y2={s * 0.7}
            stroke="#1a1a1a" strokeWidth={1} strokeLinecap="round" />
        </React.Fragment>
      ))}

      {/* Smile */}
      <path
        d={`M ${-s * 0.08} ${-s * 0.63} Q 0 ${-s * 0.57} ${s * 0.08} ${-s * 0.63}`}
        stroke="#666" strokeWidth={1} fill="none" strokeLinecap="round"
      />
    </g>
  );
};
