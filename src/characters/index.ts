import { Bee } from "./Bee";
import { Fly } from "./Fly";
import { Butterfly } from "./Butterfly";
import { Dragonfly } from "./Dragonfly";
import { Ladybug } from "./Ladybug";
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
  {
    id: "butterfly",
    name: "蝴蝶",
    emoji: "🦋",
    component: Butterfly,
    audioFile: "/audio/butterfly-flutter.mp3",
    trailColor: "rgba(220, 140, 180, 0.3)",
    defaultSize: 26,
  },
  {
    id: "dragonfly",
    name: "蜻蜓",
    emoji: "🪻",
    component: Dragonfly,
    audioFile: "/audio/dragonfly-buzz.mp3",
    trailColor: "rgba(80, 180, 170, 0.3)",
    defaultSize: 22,
  },
  {
    id: "ladybug",
    name: "瓢虫",
    emoji: "🐞",
    component: Ladybug,
    audioFile: "/audio/ladybug-buzz.mp3",
    trailColor: "rgba(200, 80, 80, 0.3)",
    defaultSize: 22,
  },
];

export type { CharacterProps, CharacterConfig } from "./types";
