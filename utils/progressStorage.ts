import { PROGRESS_STORAGE_KEY } from "@/data/gameConfig";
import { levels } from "@/data/levels";
import type { ArtifactId, CharacterClassId, LevelProgress, MasteryConcept, PlayerUpgrades, RewardId } from "@/types/game";

export const defaultUpgrades: PlayerUpgrades = {
  manaBonus: 0,
  maxHpBonus: 0,
  attackDamageBonus: 0,
  startingCorruptionReduction: 0,
  shieldBonus: 0,
  unlockedBlockIds: [],
};

export const defaultMastery: Record<MasteryConcept, number> = {
  Sequence: 0,
  Conditions: 0,
  Loops: 0,
  Debugging: 0,
  Variables: 0,
  Arrays: 0,
  Searching: 0,
  Sorting: 0,
};

export const defaultProgress: LevelProgress = {
  completedLevelIds: [],
  unlockedLevelIds: [1],
  bestScores: {},
  bestStars: {},
  achievementIds: [],
  claimedRewardLevelIds: [],
  selectedClassId: undefined,
  unlockedArtifactIds: ["amuletCleanCode", "loopRing", "shieldCompiler"],
  equippedArtifactIds: [],
  mastery: defaultMastery,
  storyChoices: {},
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
      bestStars: parsed.bestStars ?? {},
      achievementIds: parsed.achievementIds ?? [],
      claimedRewardLevelIds: parsed.claimedRewardLevelIds ?? [],
      selectedClassId: parsed.selectedClassId,
      unlockedArtifactIds: parsed.unlockedArtifactIds?.length ? parsed.unlockedArtifactIds : defaultProgress.unlockedArtifactIds,
      equippedArtifactIds: parsed.equippedArtifactIds ?? [],
      mastery: {
        ...defaultMastery,
        ...parsed.mastery,
      },
      storyChoices: parsed.storyChoices ?? {},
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
    mastery: increaseMastery(progress.mastery, levelId),
    unlockedArtifactIds: unlockArtifactForLevel(progress.unlockedArtifactIds, levelId),
  };
}

export function saveStars(progress: LevelProgress, levelId: number, stars: number): LevelProgress {
  return {
    ...progress,
    bestStars: {
      ...progress.bestStars,
      [levelId]: Math.max(progress.bestStars[levelId] ?? 0, stars),
    },
  };
}

export function unlockAchievements(progress: LevelProgress, achievementIds: LevelProgress["achievementIds"]): LevelProgress {
  return {
    ...progress,
    achievementIds: Array.from(new Set([...progress.achievementIds, ...achievementIds])),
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

export function selectClass(progress: LevelProgress, classId: CharacterClassId): LevelProgress {
  return {
    ...progress,
    selectedClassId: classId,
  };
}

export function equipArtifacts(progress: LevelProgress, artifactIds: ArtifactId[]): LevelProgress {
  return {
    ...progress,
    equippedArtifactIds: artifactIds.filter((artifactId) => progress.unlockedArtifactIds.includes(artifactId)).slice(0, 3),
  };
}

export function applyStoryChoice(progress: LevelProgress, levelId: number, choiceId: string): LevelProgress {
  const upgrades = { ...progress.upgrades };

  if (choiceId === "cleanLibrary") {
    upgrades.startingCorruptionReduction += 5;
  }

  if (choiceId === "studyBugs") {
    progress = {
      ...progress,
      unlockedArtifactIds: Array.from(new Set([...progress.unlockedArtifactIds, "debugLantern"])),
    };
  }

  if (choiceId === "corruptedPower") {
    upgrades.attackDamageBonus += 1;
    upgrades.startingCorruptionReduction -= 5;
  }

  return {
    ...progress,
    upgrades,
    storyChoices: {
      ...progress.storyChoices,
      [levelId]: choiceId,
    },
  };
}

function increaseMastery(mastery: Record<MasteryConcept, number>, levelId: number) {
  const nextMastery = { ...mastery };
  const concept = masteryConceptForLevel(levelId);

  if (concept) {
    nextMastery[concept] = Math.min(100, nextMastery[concept] + 15);
  }

  return nextMastery;
}

function masteryConceptForLevel(levelId: number): MasteryConcept | null {
  const map: Record<number, MasteryConcept> = {
    1: "Sequence",
    2: "Conditions",
    3: "Loops",
    4: "Conditions",
    5: "Debugging",
    6: "Arrays",
    7: "Sorting",
    8: "Searching",
    9: "Debugging",
    10: "Debugging",
  };

  return map[levelId] ?? null;
}

function unlockArtifactForLevel(currentArtifacts: ArtifactId[], levelId: number) {
  const rewardMap: Record<number, ArtifactId> = {
    3: "debugLantern",
    6: "syntaxBlade",
  };
  const artifactId = rewardMap[levelId];

  return artifactId ? Array.from(new Set([...currentArtifacts, artifactId])) : currentArtifacts;
}
