import { Bee } from "./Bee";
import { Fly } from "./Fly";
import type { CharacterConfig } from "./types";

export const characters: CharacterConfig[] = [
  {
    id: "bee",
    name: "蜜蜂",
    emoji: "🐝",
    component: Bee,
    audioFile: "/audio/bee-buzz.mp3",
    trailColor: "rgba(180, 160, 80, 0.35)",
    defaultSize: 24,
  },
  {
    id: "fly",
    name: "苍蝇",
    emoji: "🪰",
    component: Fly,
    audioFile: "/audio/fly-buzz.mp3",
    trailColor: "rgba(100, 100, 100, 0.3)",
    defaultSize: 20,
  },
];

export type { CharacterProps, CharacterConfig } from "./types";
