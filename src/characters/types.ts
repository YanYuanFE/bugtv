export interface CharacterProps {
  x: number;
  y: number;
  size: number;
  rotation?: number;
  flapPhase?: number;
  eyeDirection?: { x: number; y: number };
}

export interface CharacterConfig {
  id: string;
  name: string;
  emoji: string;
  component: React.FC<CharacterProps>;
  audioFile: string;
  trailColor: string;
  defaultSize: number;
}
