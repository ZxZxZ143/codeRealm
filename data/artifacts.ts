import type { Artifact } from "@/types/game";

export const artifacts: Artifact[] = [
  {
    id: "amuletCleanCode",
    name: "Amulet of Clean Code",
    description: "Start each battle with 10 less corruption.",
  },
  {
    id: "loopRing",
    name: "Loop Ring",
    description: "The first loop spell each turn costs 1 less mana.",
  },
  {
    id: "shieldCompiler",
    name: "Shield Compiler",
    description: "shield() blocks +1 extra damage.",
  },
  {
    id: "debugLantern",
    name: "Debug Lantern",
    description: "cleanseBug() removes extra corruption.",
  },
  {
    id: "syntaxBlade",
    name: "Syntax Blade",
    description: "attack() deals +1 damage.",
  },
];
