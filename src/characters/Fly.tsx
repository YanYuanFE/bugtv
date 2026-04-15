import React from "react";
import type { CharacterProps } from "./types";

export const Fly: React.FC<CharacterProps> = ({
  x,
  y,
  size,
  rotation = 0,
  flapPhase = 0,
  eyeDirection = { x: 0, y: 0 },
}) => {
  const bodyH = size * 1.6;
  const wingAngle = -15 + Math.sin(flapPhase * Math.PI * 2) * 55;
  const wingAngle2 = -15 + Math.sin(flapPhase * Math.PI * 2 + 0.4) * 55;
  const maxPupilOffset = size * 0.08;
  const pupilDx = eyeDirection.x * maxPupilOffset;
  const pupilDy = eyeDirection.y * maxPupilOffset;

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotation})`}>
      {/* Wings — longer and narrower than bee */}
      <ellipse
        cx={-size * 0.2} cy={-size * 0.3}
        rx={size * 0.9} ry={size * 0.3}
        fill="rgba(200, 210, 220, 0.45)"
        stroke="rgba(130, 150, 170, 0.4)" strokeWidth={0.8}
        transform={`rotate(${-wingAngle}, ${-size * 0.2}, ${-size * 0.3})`}
      />
      <ellipse
        cx={size * 0.2} cy={-size * 0.3}
        rx={size * 0.9} ry={size * 0.3}
        fill="rgba(200, 210, 220, 0.45)"
        stroke="rgba(130, 150, 170, 0.4)" strokeWidth={0.8}
        transform={`rotate(${wingAngle2}, ${size * 0.2}, ${-size * 0.3})`}
      />
      {/* Body — dark oval */}
      <ellipse cx={0} cy={0} rx={size * 0.65} ry={bodyH * 0.48} fill="#2d2d2d" />
      {/* Abdomen — slightly larger */}
      <ellipse cx={0} cy={bodyH * 0.25} rx={size * 0.55} ry={bodyH * 0.28} fill="#1a1a1a" />
      {/* Head */}
      <circle cx={0} cy={-bodyH * 0.32} r={size * 0.5} fill="#333" />
      {/* Big compound eyes (red-brown) */}
      <ellipse cx={-size * 0.3} cy={-bodyH * 0.35} rx={size * 0.28} ry={size * 0.32} fill="#8B2500" />
      <ellipse cx={size * 0.3} cy={-bodyH * 0.35} rx={size * 0.28} ry={size * 0.32} fill="#8B2500" />
      {/* Eye highlights */}
      <ellipse
        cx={-size * 0.3 + pupilDx * 0.5} cy={-bodyH * 0.38 + pupilDy * 0.5}
        rx={size * 0.08} ry={size * 0.1}
        fill="rgba(255, 255, 255, 0.35)"
      />
      <ellipse
        cx={size * 0.3 + pupilDx * 0.5} cy={-bodyH * 0.38 + pupilDy * 0.5}
        rx={size * 0.08} ry={size * 0.1}
        fill="rgba(255, 255, 255, 0.35)"
      />
      {/* Proboscis */}
      <line
        x1={0} y1={-bodyH * 0.2}
        x2={0} y2={-bodyH * 0.08}
        stroke="#555" strokeWidth={1.2} strokeLinecap="round"
      />
      {/* Legs (simplified — 3 pairs) */}
      {[-1, 1].map((side) => (
        <React.Fragment key={side}>
          <line x1={side * size * 0.3} y1={-size * 0.1} x2={side * size * 0.7} y2={size * 0.15}
            stroke="#333" strokeWidth={1} strokeLinecap="round" />
          <line x1={side * size * 0.35} y1={size * 0.1} x2={side * size * 0.75} y2={size * 0.35}
            stroke="#333" strokeWidth={1} strokeLinecap="round" />
          <line x1={side * size * 0.3} y1={size * 0.3} x2={side * size * 0.65} y2={size * 0.55}
            stroke="#333" strokeWidth={1} strokeLinecap="round" />
        </React.Fragment>
      ))}
    </g>
  );
};
