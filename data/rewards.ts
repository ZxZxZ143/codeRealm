import type { RewardId } from "@/types/game";

export const rewardCopy: Record<RewardId, { title: string; description: string }> = {
  increaseMana: {
    title: "+1 Max Mana",
    description: "Start each turn with one extra mana.",
  },
  increaseMaxHp: {
    title: "+3 Max HP",
    description: "Increase hero max HP for future levels.",
  },
  unlockPowerAttack: {
    title: "Unlock powerAttack()",
    description: "Add a stronger attack block to future spellbooks.",
  },
  increaseAttackDamage: {
    title: "+1 Attack Damage",
    description: "Basic and conditional attacks deal one extra damage.",
  },
  reduceStartingCorruption: {
    title: "-10 Starting Corruption",
    description: "Begin future battles with less corruption pressure.",
  },
  improveShield: {
    title: "+1 Shield Power",
    description: "Shield spells block one more damage.",
  },
};
