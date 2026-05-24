import type { AchievementId, GameState, LevelProgress, LearningSummary } from "@/types/game";

export function calculateStars(state: GameState) {
  let stars = 1;

  if (state.turn <= 4 && state.hero.hp >= Math.ceil(state.hero.maxHp * 0.4)) {
    stars += 1;
  }

  if (state.corruption <= 25 && state.hintCount <= 1) {
    stars += 1;
  }

  return Math.min(3, stars);
}

export function createLearningSummary(state: GameState): LearningSummary {
  return {
    didWell: state.enemy.hp <= 0 ? "You completed the battle plan and resolved the level objective." : "You tested a strategy and learned what the enemy punishes.",
    mistakes: state.corruption > state.startingCorruption
      ? "Corruption increased, so one or more choices made the spellbook unstable."
      : "No major corruption mistakes were detected.",
    explanation: `${state.concept} is practiced by choosing blocks that solve the objective, not only by dealing damage.`,
  };
}

export function getEarnedAchievements(state: GameState, progress: LevelProgress): AchievementId[] {
  const achievements: AchievementId[] = [];

  if (state.levelId === 1) achievements.push("firstSpell");
  if (state.loopSpellUses > 0) achievements.push("loopMaster");
  if (state.bugsRemaining === 0 && state.levelId >= 5) achievements.push("bugHunter");
  if (state.corruption <= state.startingCorruption) achievements.push("cleanCodeMage");
  if (new Set([...progress.completedLevelIds, state.levelId]).size >= 5) achievements.push("algorithmApprentice");

  return achievements;
}
