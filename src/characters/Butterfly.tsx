import React from "react";
import type { CharacterProps } from "./types";

export const Butterfly: React.FC<CharacterProps> = ({
  x,
  y,
  size,
  rotation = 0,
  flapPhase = 0,
  eyeDirection = { x: 0, y: 0 },
}) => {
  // Slower, wider flap than bee
  const wingAngle = Math.sin(flapPhase * Math.PI * 2) * 40;
  const s = size;
  const pupilOff = size * 0.04;
  const px = eyeDirection.x * pupilOff;
  const py = eyeDirection.y * pupilOff;

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotation})`}>
      {/* Upper wings */}
      <ellipse
        cx={-s * 0.6} cy={-s * 0.3}
        rx={s * 1.1} ry={s * 0.7}
        fill="#FF8FB1" fillOpacity={0.7}
        stroke="#E05A8D" strokeWidth={1}
        transform={`rotate(${-20 - wingAngle}, ${-s * 0.1}, ${-s * 0.1})`}
      />
      <ellipse
        cx={s * 0.6} cy={-s * 0.3}
        rx={s * 1.1} ry={s * 0.7}
        fill="#FF8FB1" fillOpacity={0.7}
        stroke="#E05A8D" strokeWidth={1}
        transform={`rotate(${20 + wingAngle}, ${s * 0.1}, ${-s * 0.1})`}
      />
      {/* Lower wings */}
      <ellipse
        cx={-s * 0.5} cy={s * 0.25}
        rx={s * 0.75} ry={s * 0.5}
        fill="#FFB7CE" fillOpacity={0.6}
        stroke="#E88DAF" strokeWidth={0.8}
        transform={`rotate(${10 - wingAngle * 0.7}, ${-s * 0.1}, ${s * 0.1})`}
      />
      <ellipse
        cx={s * 0.5} cy={s * 0.25}
        rx={s * 0.75} ry={s * 0.5}
        fill="#FFB7CE" fillOpacity={0.6}
        stroke="#E88DAF" strokeWidth={0.8}
        transform={`rotate(${-10 + wingAngle * 0.7}, ${s * 0.1}, ${s * 0.1})`}
      />
      {/* Wing patterns - dots */}
      <circle cx={-s * 0.7} cy={-s * 0.35} r={s * 0.18} fill="#E05A8D" fillOpacity={0.4}
        transform={`rotate(${-20 - wingAngle}, ${-s * 0.1}, ${-s * 0.1})`} />
      <circle cx={s * 0.7} cy={-s * 0.35} r={s * 0.18} fill="#E05A8D" fillOpacity={0.4}
        transform={`rotate(${20 + wingAngle}, ${s * 0.1}, ${-s * 0.1})`} />

      {/* Body */}
      <ellipse cx={0} cy={0} rx={s * 0.2} ry={s * 0.6} fill="#3a3a3a" />
      {/* Head */}
      <circle cx={0} cy={-s * 0.55} r={s * 0.22} fill="#444" />
      {/* Eyes */}
      <circle cx={-s * 0.1} cy={-s * 0.58} r={s * 0.08} fill="white" />
      <circle cx={-s * 0.1 + px} cy={-s * 0.58 + py} r={s * 0.04} fill="#222" />
      <circle cx={s * 0.1} cy={-s * 0.58} r={s * 0.08} fill="white" />
      <circle cx={s * 0.1 + px} cy={-s * 0.58 + py} r={s * 0.04} fill="#222" />
      {/* Antennae */}
      <path
        d={`M ${-s * 0.05} ${-s * 0.72} Q ${-s * 0.25} ${-s * 1.1} ${-s * 0.35} ${-s * 1.05}`}
        stroke="#444" strokeWidth={1.2} fill="none" strokeLinecap="round"
      />
      <circle cx={-s * 0.35} cy={-s * 1.05} r={2} fill="#444" />
      <path
        d={`M ${s * 0.05} ${-s * 0.72} Q ${s * 0.25} ${-s * 1.1} ${s * 0.35} ${-s * 1.05}`}
        stroke="#444" strokeWidth={1.2} fill="none" strokeLinecap="round"
      />
      <circle cx={s * 0.35} cy={-s * 1.05} r={2} fill="#444" />
    </g>
  );
};
