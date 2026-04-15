import React from "react";
import type { CharacterProps } from "./types";

export const Bee: React.FC<CharacterProps> = ({
  x,
  y,
  size,
  rotation = 0,
  flapPhase = 0,
  eyeDirection = { x: 0, y: 0 },
}) => {
  const bodyW = size * 2;
  const bodyH = size * 1.4;
  const wingAngle = -20 + Math.sin(flapPhase * Math.PI * 2) * 50;
  const wingAngle2 = -20 + Math.sin(flapPhase * Math.PI * 2 + 0.3) * 50;
  const maxPupilOffset = size * 0.06;
  const pupilDx = eyeDirection.x * maxPupilOffset;
  const pupilDy = eyeDirection.y * maxPupilOffset;

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotation})`}>
      {/* Wings */}
      <ellipse
        cx={-size * 0.15} cy={-bodyH * 0.35}
        rx={size * 0.7} ry={size * 0.4}
        fill="rgba(200, 220, 255, 0.55)"
        stroke="rgba(140, 170, 210, 0.5)" strokeWidth={1}
        transform={`rotate(${-wingAngle}, ${-size * 0.15}, ${-bodyH * 0.35})`}
      />
      <ellipse
        cx={size * 0.15} cy={-bodyH * 0.35}
        rx={size * 0.7} ry={size * 0.4}
        fill="rgba(200, 220, 255, 0.55)"
        stroke="rgba(140, 170, 210, 0.5)" strokeWidth={1}
        transform={`rotate(${wingAngle2}, ${size * 0.15}, ${-bodyH * 0.35})`}
      />
      {/* Body */}
      <ellipse cx={0} cy={0} rx={bodyW * 0.5} ry={bodyH * 0.5} fill="#FFD036" />
      {/* Stripes */}
      <ellipse cx={0} cy={-bodyH * 0.12} rx={bodyW * 0.48} ry={bodyH * 0.09} fill="#2a2a2a" />
      <ellipse cx={0} cy={bodyH * 0.15} rx={bodyW * 0.46} ry={bodyH * 0.09} fill="#2a2a2a" />
      {/* Tail */}
      <ellipse cx={0} cy={bodyH * 0.42} rx={bodyW * 0.28} ry={bodyH * 0.14} fill="#2a2a2a" />
      <polygon points={`0,${bodyH * 0.55} ${-size * 0.06},${bodyH * 0.48} ${size * 0.06},${bodyH * 0.48}`} fill="#1a1a1a" />
      {/* Face */}
      <ellipse cx={0} cy={-bodyH * 0.3} rx={bodyW * 0.35} ry={bodyH * 0.2} fill="#FFE066" />
      {/* Eyes */}
      <circle cx={-size * 0.22} cy={-bodyH * 0.3} r={size * 0.14} fill="white" />
      <circle cx={-size * 0.22 + pupilDx} cy={-bodyH * 0.3 + pupilDy} r={size * 0.07} fill="#222" />
      <circle cx={size * 0.22} cy={-bodyH * 0.3} r={size * 0.14} fill="white" />
      <circle cx={size * 0.22 + pupilDx} cy={-bodyH * 0.3 + pupilDy} r={size * 0.07} fill="#222" />
      {/* Antennae */}
      <path d={`M ${-size * 0.12} ${-bodyH * 0.48} Q ${-size * 0.3} ${-bodyH * 0.85} ${-size * 0.38} ${-bodyH * 0.9}`}
        stroke="#2a2a2a" strokeWidth={1.5} fill="none" strokeLinecap="round" />
      <circle cx={-size * 0.38} cy={-bodyH * 0.9} r={2.5} fill="#2a2a2a" />
      <path d={`M ${size * 0.12} ${-bodyH * 0.48} Q ${size * 0.3} ${-bodyH * 0.85} ${size * 0.38} ${-bodyH * 0.9}`}
        stroke="#2a2a2a" strokeWidth={1.5} fill="none" strokeLinecap="round" />
      <circle cx={size * 0.38} cy={-bodyH * 0.9} r={2.5} fill="#2a2a2a" />
      {/* Blush */}
      <ellipse cx={-size * 0.35} cy={-bodyH * 0.2} rx={size * 0.08} ry={size * 0.05} fill="rgba(255, 150, 130, 0.4)" />
      <ellipse cx={size * 0.35} cy={-bodyH * 0.2} rx={size * 0.08} ry={size * 0.05} fill="rgba(255, 150, 130, 0.4)" />
      {/* Smile */}
      <path d={`M ${-size * 0.1} ${-bodyH * 0.2} Q 0 ${-bodyH * 0.12} ${size * 0.1} ${-bodyH * 0.2}`}
        stroke="#555" strokeWidth={1.2} fill="none" strokeLinecap="round" />
    </g>
  );
};
