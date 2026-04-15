import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Audio,
  Loop,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { generateMotionPath, getPositionAtFrame } from "./motion";
import type { CharacterConfig } from "./characters";

const BUZZ_LOOP_FRAMES = 30 * 60;

interface BugSceneProps {
  character: CharacterConfig;
  bgColor: string;
  speed: number; // 0.5 ~ 2.0
}

export const BugScene: React.FC<BugSceneProps> = ({
  character,
  bgColor,
  speed,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Generate enough path for accelerated playback
  const totalPathFrames = Math.ceil(durationInFrames * 2.5);
  const segments = useMemo(
    () => generateMotionPath(totalPathFrames),
    [totalPathFrames]
  );

  // Apply speed multiplier to the frame index
  const scaledFrame = Math.round(frame * speed);
  const scaledPrev = Math.max(0, Math.round((frame - 1) * speed));

  const curr = useMemo(
    () => getPositionAtFrame(segments, scaledFrame),
    [segments, scaledFrame]
  );
  const prev = useMemo(
    () => getPositionAtFrame(segments, scaledPrev),
    [segments, scaledPrev]
  );

  const { x, y, rotation, eyeDir, trail } = curr;
  const dx = x - prev.x;
  const dy = y - prev.y;
  const moveSpeed = Math.sqrt(dx * dx + dy * dy);
  const buzzVolume = Math.min(1, 0.3 + moveSpeed * 0.08);

  const Character = character.component;

  // Wing flap speed scales with movement speed
  const flapRate = speed > 1.2 ? 4 : 6;

  return (
    <AbsoluteFill style={{ backgroundColor: bgColor }}>
      <Loop durationInFrames={BUZZ_LOOP_FRAMES}>
        <Audio src={character.audioFile} volume={buzzVolume} />
      </Loop>

      <svg width="1280" height="720" viewBox="0 0 1280 720">
        {trail.length > 1 && (
          <polyline
            points={[{ x, y }, ...trail].map((p) => `${p.x},${p.y}`).join(" ")}
            fill="none"
            stroke={character.trailColor}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="6 4"
          />
        )}
        <Character
          x={x}
          y={y}
          size={character.defaultSize}
          rotation={rotation}
          flapPhase={(frame % flapRate) / flapRate}
          eyeDirection={eyeDir}
        />
      </svg>
    </AbsoluteFill>
  );
};
