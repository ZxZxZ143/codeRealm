import { PROGRESS_STORAGE_KEY } from "@/data/gameConfig";
import { levels } from "@/data/levels";
import type { LevelProgress, PlayerUpgrades, RewardId } from "@/types/game";

export const defaultUpgrades: PlayerUpgrades = {
  manaBonus: 0,
  maxHpBonus: 0,
  attackDamageBonus: 0,
  startingCorruptionReduction: 0,
  shieldBonus: 0,
  unlockedBlockIds: [],
};

export const defaultProgress: LevelProgress = {
  completedLevelIds: [],
  unlockedLevelIds: [1],
  bestScores: {},
  claimedRewardLevelIds: [],
  upgrades: defaultUpgrades,
};

export function loadProgress(): LevelProgress {
  if (typeof window === "undefined") {
    return defaultProgress;
  }

  try {
    const storedProgress = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!storedProgress) {
      return defaultProgress;
    }

    const parsed = JSON.parse(storedProgress) as Partial<LevelProgress>;
    return {
      completedLevelIds: parsed.completedLevelIds ?? [],
      unlockedLevelIds: parsed.unlockedLevelIds?.length ? parsed.unlockedLevelIds : [1],
      bestScores: parsed.bestScores ?? {},
      claimedRewardLevelIds: parsed.claimedRewardLevelIds ?? [],
      upgrades: {
        ...defaultUpgrades,
        ...parsed.upgrades,
        unlockedBlockIds: parsed.upgrades?.unlockedBlockIds ?? [],
      },
    };
  } catch {
    return defaultProgress;
  }
}

export function saveProgress(progress: LevelProgress) {
  window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
}

export function completeLevel(progress: LevelProgress, levelId: number, score: number): LevelProgress {
  const nextLevelId = levelId + 1;
  const completedLevelIds = Array.from(new Set([...progress.completedLevelIds, levelId]));
  const unlockedLevelIds = Array.from(
    new Set([
      ...progress.unlockedLevelIds,
      levelId,
      ...(levels.some((level) => level.id === nextLevelId) ? [nextLevelId] : []),
    ]),
  );

  return {
    ...progress,
    completedLevelIds,
    unlockedLevelIds,
    bestScores: {
      ...progress.bestScores,
      [levelId]: Math.max(progress.bestScores[levelId] ?? 0, score),
    },
  };
}

export function applyReward(progress: LevelProgress, levelId: number, rewardId: RewardId): LevelProgress {
  if (progress.claimedRewardLevelIds.includes(levelId)) {
    return progress;
  }

  const upgrades = { ...progress.upgrades };

  switch (rewardId) {
    case "increaseMana":
      upgrades.manaBonus += 1;
      break;
    case "increaseMaxHp":
      upgrades.maxHpBonus += 3;
      break;
    case "unlockPowerAttack":
      upgrades.unlockedBlockIds = Array.from(new Set([...upgrades.unlockedBlockIds, "powerAttack"]));
      break;
    case "increaseAttackDamage":
      upgrades.attackDamageBonus += 1;
      break;
    case "reduceStartingCorruption":
      upgrades.startingCorruptionReduction += 10;
      break;
    case "improveShield":
      upgrades.shieldBonus += 1;
      break;
  }

  return {
    ...progress,
    claimedRewardLevelIds: [...progress.claimedRewardLevelIds, levelId],
    upgrades,
  };
}
