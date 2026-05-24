export type Screen = "landing" | "tutorial" | "map" | "docs" | "battle" | "victory" | "defeat" | "reward";

export type Phase =
  | "sequence"
  | "condition"
  | "loop"
  | "combined"
  | "debugging"
  | "arrays"
  | "sorting"
  | "algorithm";

export type GameOutcome = "battle" | "victory" | "defeat";

export type CodeBlockId =
  | "attack"
  | "shield"
  | "heal"
  | "ifAttack"
  | "repeatAttack"
  | "powerAttack"
  | "weakenEnemy"
  | "cleanseBug"
  | "setDamageVariable"
  | "ifHeroLowHeal"
  | "repeatWhileEnemyAlive"
  | "fixEachBug"
  | "arrayPushSpell"
  | "sortRunes"
  | "findWeakness";

export type Difficulty = "Beginner" | "Apprentice" | "Adept" | "Advanced" | "Final";

export type SuccessCondition =
  | "sequenceAttackTwice"
  | "shieldBeforeAttack"
  | "loopFinisher"
  | "conditionalHeal"
  | "cleanseBug"
  | "arrayCasting"
  | "sortRunes"
  | "finalAlgorithm";

export type WinConditionType =
  | "defeatEnemy"
  | "surviveTurns"
  | "keepCorruptionBelow"
  | "useLoopAtLeast"
  | "winWithoutHeal"
  | "fixAllBugs"
  | "defeatInTurns"
  | "conditionBeforeAttack"
  | "sortSpellCorrectly"
  | "finalAlgorithm";

export type RewardId =
  | "increaseMana"
  | "increaseMaxHp"
  | "unlockPowerAttack"
  | "increaseAttackDamage"
  | "reduceStartingCorruption"
  | "improveShield";

export type Combatant = {
  name: string;
  hp: number;
  maxHp: number;
};

export type Enemy = {
  name: string;
  hp: number;
  damage: number;
  icon: string;
  description: string;
  specialName: string;
  specialMechanic: string;
  intention: string;
  introLog: string;
  attackLog: string;
};

export type CodeBlock = {
  id: CodeBlockId;
  label: string;
  description: string;
  manaCost: number;
  affinity: "ember" | "ward" | "life" | "logic" | "loop" | "bug" | "array" | "sort" | "arcane";
};

export type BattleLogEntry = {
  id: number;
  message: string;
  tone: "system" | "hero" | "enemy" | "mentor" | "success" | "danger";
};

export type GameState = {
  levelId: number;
  levelTitle: string;
  concept: string;
  objective: string;
  availableBlocks: CodeBlockId[];
  commandLimit?: number;
  manaPerTurn: number;
  currentMana: number;
  maxBlocksPerTurn: number;
  corruption: number;
  startingCorruption: number;
  enemyIntention: string;
  attackDamageBonus: number;
  shieldBonus: number;
  hero: Combatant;
  enemy: Combatant;
  enemyData: Enemy;
  shield: number;
  phase: Phase;
  turn: number;
  score: number;
  hintCount: number;
  loopSpellUses: number;
  usedHeal: boolean;
  conditionBeforeAttack: boolean;
  comboMessage?: string;
  weaknessFound: boolean;
  bugsRemaining: number;
  runesSorted: boolean;
  spellArraySize: number;
  damageModifier: number;
  selectedBlocks: CodeBlockId[];
  log: BattleLogEntry[];
  feedback: "idle" | "hero-cast" | "enemy-hit" | "hero-hit" | "victory" | "defeat";
};

export type Level = {
  id: number;
  title: string;
  description: string;
  concept: string;
  phase: Phase;
  difficulty: Difficulty;
  enemy: Enemy;
  objective: string;
  availableBlocks: CodeBlockId[];
  manaPerTurn: number;
  maxBlocksPerTurn: number;
  enemySpecialAbility: string;
  winCondition: {
    type: WinConditionType;
    requiredValue?: number;
    description: string;
  };
  rewardOptions: RewardId[];
  requiredConcept: string;
  successCondition: SuccessCondition;
  mentorHints: string[];
  bugs?: number;
};

export type LevelProgress = {
  completedLevelIds: number[];
  unlockedLevelIds: number[];
  bestScores: Record<number, number>;
  claimedRewardLevelIds: number[];
  upgrades: PlayerUpgrades;
};

export type PlayerUpgrades = {
  manaBonus: number;
  maxHpBonus: number;
  attackDamageBonus: number;
  startingCorruptionReduction: number;
  shieldBonus: number;
  unlockedBlockIds: CodeBlockId[];
};

export type DocumentationSection = {
  id: string;
  title: string;
  explanation: string;
  codeExample: string;
  gameExplanation: string;
  battleUse: string;
};

export type SpellResult = {
  state: GameState;
  outcome: GameOutcome;
};
