import type { CharacterClass } from "@/types/game";

export const characterClasses: CharacterClass[] = [
  {
    id: "logicKnight",
    name: "Logic Knight",
    description: "Conditional spells deal +2 damage.",
  },
  {
    id: "loopDruid",
    name: "Loop Druid",
    description: "Loop spells cost 1 less mana.",
  },
  {
    id: "debugMage",
    name: "Debug Mage",
    description: "cleanseBug() reduces extra corruption.",
  },
  {
    id: "syntaxRogue",
    name: "Syntax Rogue",
    description: "attack() deals +1 damage, but mistakes add more corruption.",
  },
];
