import { DEFAULT_STARTING_CORRUPTION, HERO_MAX_HP, MAX_CORRUPTION } from "@/data/gameConfig";
import { getLevelById, levels } from "@/data/levels";
import type { ArtifactId, CharacterClassId, CodeBlockId, GameState, Level, PlayerUpgrades, SpellResult } from "@/types/game";
import { createLogEntry, resetLogIds } from "@/utils/battleLog";
import { defaultUpgrades } from "@/utils/progressStorage";
import { getSpellManaCost } from "@/utils/spellCost";
import { applyEnemyCounterAttack, executeSpellBlocks, type SpellRuntime } from "@/utils/spellRunner";
import { calculateStars, createLearningSummary } from "@/utils/postLevel";

type BattleBuild = {
  classId?: CharacterClassId;
  equippedArtifactIds?: ArtifactId[];
};

export function createInitialGameState(level: Level = levels[0], upgrades: PlayerUpgrades = defaultUpgrades, build: BattleBuild = {}): GameState {
  resetLogIds();

  const equippedArtifactIds = build.equippedArtifactIds ?? [];
  const hasArtifact = (artifactId: ArtifactId) => equippedArtifactIds.includes(artifactId);
  const manaPerTurn = level.manaPerTurn + upgrades.manaBonus;
  const heroMaxHp = HERO_MAX_HP + upgrades.maxHpBonus;
  const startingCorruption = Math.max(
    0,
    DEFAULT_STARTING_CORRUPTION - upgrades.startingCorruptionReduction - (hasArtifact("amuletCleanCode") ? 10 : 0),
  );

  return {
    levelId: level.id,
    levelTitle: level.title,
    concept: level.concept,
    objective: level.objective,
    availableBlocks: Array.from(new Set([...level.availableBlocks, ...upgrades.unlockedBlockIds])),
    commandLimit: level.maxBlocksPerTurn,
    manaPerTurn,
    currentMana: manaPerTurn,
    maxBlocksPerTurn: level.maxBlocksPerTurn,
    turnLimit: level.turnLimit,
    turnLimitReached: false,
    corruption: startingCorruption,
    startingCorruption,
    enemyIntention: level.enemy.intention,
    attackDamageBonus: upgrades.attackDamageBonus + (build.classId === "syntaxRogue" ? 1 : 0) + (hasArtifact("syntaxBlade") ? 1 : 0),
    shieldBonus: upgrades.shieldBonus + (hasArtifact("shieldCompiler") ? 1 : 0),
    hero: { name: "Apprentice", hp: heroMaxHp, maxHp: heroMaxHp },
    enemy: { name: level.enemy.name, hp: level.enemy.hp, maxHp: level.enemy.hp },
    enemyData: level.enemy,
    shield: 0,
    phase: level.phase,
    turn: 1,
    score: 0,
    hintCount: 0,
    loopSpellUses: 0,
    usedHeal: false,
    conditionBeforeAttack: false,
    weaknessFound: false,
    bugsRemaining: level.bugs ?? 0,
    runesSorted: false,
    spellArraySize: 0,
    damageModifier: 0,
    classId: build.classId,
    equippedArtifactIds,
    conditionalDamageBonus: build.classId === "logicKnight" ? 2 : 0,
    loopManaDiscount: build.classId === "loopDruid" ? 1 : 0,
    firstLoopDiscount: hasArtifact("loopRing") ? 1 : 0,
    cleanseCorruptionBonus: (build.classId === "debugMage" ? 10 : 0) + (hasArtifact("debugLantern") ? 10 : 0),
    mistakeCorruptionBonus: build.classId === "syntaxRogue" ? 5 : 0,
    cleanCodeBonus: 0,
    testCount: 0,
    selectedBlocks: [],
    feedback: "idle",
    log: [
      createLogEntry(level.enemy.introLog, "danger"),
      createLogEntry(`Objective: ${level.objective}`, "mentor"),
    ],
    summary: undefined,
    starRating: undefined,
  };
}

export function addBlockToSpell(state: GameState, blockId: CodeBlockId): GameState {
  if (state.selectedBlocks.length >= state.maxBlocksPerTurn) {
    return {
      ...state,
      corruption: Math.min(MAX_CORRUPTION, state.corruption + 5),
      log: [...state.log, createLogEntry("Your spell is too long. Try using a loop or condition.", "mentor")],
    };
  }

  return {
    ...state,
    selectedBlocks: [...state.selectedBlocks, blockId],
    feedback: "idle",
  };
}

export function clearSpell(state: GameState): GameState {
  return {
    ...state,
    selectedBlocks: [],
    feedback: "idle",
    log: [...state.log, createLogEntry("Spell circle cleared.", "system")],
  };
}

export function addHint(state: GameState): GameState {
  const level = getLevelById(state.levelId);
  const nextHintIndex = Math.min(state.hintCount, level.mentorHints.length - 1);
  const hint = level.mentorHints[nextHintIndex];

  if (state.hintCount >= level.mentorHints.length) {
    return {
      ...state,
      log: [...state.log, createLogEntry("Mentor hint: all hints for this level are already revealed.", "mentor")],
      feedback: "idle",
    };
  }

  return {
    ...state,
    hintCount: state.hintCount + 1,
    score: nextHintIndex >= 3 ? Math.max(0, state.score - 50) : state.score,
    log: [...state.log, createLogEntry(`Mentor hint: ${hint}`, "mentor")],
    feedback: "idle",
  };
}

export function runSpell(state: GameState): SpellResult {
  if (state.selectedBlocks.length === 0) {
    return applyCorruptionAndContinue(state, 10, "No spell blocks placed. Corruption rises by 10.");
  }

  const manaCost = getSpellManaCost(state.selectedBlocks, state);
  if (manaCost > state.currentMana) {
    return {
      state: {
        ...state,
        log: [
          ...state.log,
          createLogEntry(`Not enough mana. This spell costs ${manaCost}, but you have ${state.currentMana}.`, "mentor"),
        ],
        feedback: "idle",
      },
      outcome: "battle",
    };
  }

  const spellRuntime = executeSpellBlocks(state);
  const comboRuntime = applyComboBonuses(state, spellRuntime);
  const specialRuntime = applySpecialMechanic(state, comboRuntime);
  const objectiveComplete = isObjectiveComplete(state, specialRuntime);
  const wrongBlock = didUseWrongObjectiveBlock(state, specialRuntime);

  let score = specialRuntime.score;
  let corruption = specialRuntime.corruption + (wrongBlock ? 10 + state.mistakeCorruptionBonus : 0);
  const log = [...specialRuntime.log];

  if (wrongBlock) {
    log.push(createLogEntry(`That block works against this objective. Corruption rises by ${10 + state.mistakeCorruptionBonus}.`, "danger"));
  }

  if (objectiveComplete) {
    corruption = Math.max(0, corruption - 10);
    score += 100;
    log.push(createLogEntry(`Objective complete: ${state.objective}`, "success"));
  }

  if (corruption >= MAX_CORRUPTION) {
    return defeatFromCorruption(state, specialRuntime, log);
  }

  const winConditionComplete = isWinConditionComplete(state, specialRuntime);
  if (specialRuntime.enemyHp <= 0 || winConditionComplete) {
    if (!winConditionComplete) {
      log.push(createLogEntry(`${state.enemy.name} clings to 1 HP. Complete the win condition to finish it.`, "mentor"));
      return {
        state: nextBattleState(state, { ...specialRuntime, enemyHp: 1, score, corruption }, log, "enemy-hit"),
        outcome: "battle",
      };
    }

    log.push(createLogEntry(`Victory! ${state.enemy.name} dissolves into corrected code.`, "success"));
    return {
      state: {
        ...nextBattleState(state, { ...specialRuntime, score, corruption }, log, "victory"),
        enemy: { ...state.enemy, hp: Math.max(0, specialRuntime.enemyHp) },
        score: score + specialRuntime.heroHp * 10 + calculateCleanCodeBonus({ ...state, corruption }),
        cleanCodeBonus: calculateCleanCodeBonus({ ...state, corruption }),
        starRating: calculateStars({ ...state, enemy: { ...state.enemy, hp: Math.max(0, specialRuntime.enemyHp) }, hero: { ...state.hero, hp: specialRuntime.heroHp }, turn: state.turn, corruption }),
        summary: createLearningSummary({ ...state, enemy: { ...state.enemy, hp: Math.max(0, specialRuntime.enemyHp) }, corruption }),
      },
      outcome: "victory",
    };
  }

  const counterAttackRuntime = applyEnemyCounterAttack({ ...specialRuntime, log, score, corruption });
  const enemyRuntime = applyEnemyEndTurnEffects(state, counterAttackRuntime);

  if (enemyRuntime.heroHp <= 0 || enemyRuntime.corruption >= MAX_CORRUPTION) {
    enemyRuntime.log.push(
      createLogEntry(
        enemyRuntime.corruption >= MAX_CORRUPTION
          ? "Corruption reaches 100. The spellbook collapses."
          : "Defeat. The spellbook crashes into silence.",
        "danger",
      ),
    );

    return {
      state: {
        ...nextBattleState(state, enemyRuntime, enemyRuntime.log, "defeat"),
        hero: { ...state.hero, hp: Math.max(0, enemyRuntime.heroHp) },
        corruption: Math.min(MAX_CORRUPTION, enemyRuntime.corruption),
        summary: createLearningSummary({ ...state, corruption: Math.min(MAX_CORRUPTION, enemyRuntime.corruption) }),
      },
      outcome: "defeat",
    };
  }

  const nextTurn = state.turn + 1;
  const limitReached = state.turnLimit !== undefined && nextTurn > state.turnLimit;
  const limitLog = limitReached
    ? [...enemyRuntime.log, createLogEntry(`Turn limit reached after turn ${state.turnLimit}. Choose a new plan or return to the level map.`, "danger")]
    : enemyRuntime.log;

  return {
    state: {
      ...nextBattleState(state, enemyRuntime, limitLog, enemyRuntime.heroHp < specialRuntime.heroHp ? "hero-hit" : "enemy-hit"),
      currentMana: state.manaPerTurn,
      turn: nextTurn,
      turnLimitReached: limitReached,
    },
    outcome: "battle",
  };
}

export function removeBlockFromSpell(state: GameState, index: number): GameState {
  return {
    ...state,
    selectedBlocks: state.selectedBlocks.filter((_, currentIndex) => currentIndex !== index),
    feedback: "idle",
  };
}

export function moveBlockInSpell(state: GameState, index: number, direction: -1 | 1): GameState {
  const targetIndex = index + direction;

  if (targetIndex < 0 || targetIndex >= state.selectedBlocks.length) {
    return state;
  }

  const selectedBlocks = [...state.selectedBlocks];
  [selectedBlocks[index], selectedBlocks[targetIndex]] = [selectedBlocks[targetIndex], selectedBlocks[index]];

  return { ...state, selectedBlocks, feedback: "idle" };
}

export function duplicateBlockInSpell(state: GameState, index: number): GameState {
  const blockId = state.selectedBlocks[index];

  return blockId ? addBlockToSpell(state, blockId) : state;
}

export function testSpell(state: GameState): GameState {
  const manaCost = getSpellManaCost(state.selectedBlocks, state);
  const expectedDamage = state.selectedBlocks.reduce((total, blockId) => {
    if (blockId === "attack") return total + 5 + state.attackDamageBonus;
    if (blockId === "ifAttack") return total + 5 + state.attackDamageBonus + state.conditionalDamageBonus;
    if (blockId === "powerAttack") return total + 8 + state.attackDamageBonus;
    if (blockId === "repeatAttack") return total + 12 + state.attackDamageBonus;
    if (blockId === "repeatWhileEnemyAlive") return total + Math.min(18, state.enemy.hp);
    return total;
  }, 0);
  const expectedHealing = state.selectedBlocks.reduce((total, blockId) => total + (blockId === "heal" ? 4 : blockId === "ifHeroLowHeal" && state.hero.hp < 8 ? 5 : 0), 0);
  const warnings = [
    ...(manaCost > state.currentMana ? ["This spell costs more mana than you have."] : []),
    ...(state.selectedBlocks.length > state.maxBlocksPerTurn ? ["This spell exceeds the command limit."] : []),
    ...(state.selectedBlocks.length === 0 ? ["Empty spells increase corruption."] : []),
  ];

  return {
    ...state,
    testCount: state.testCount + 1,
    lastSpellTest: { manaCost, expectedDamage, expectedHealing, warnings },
    score: Math.max(0, state.score - Math.max(0, state.testCount - 1) * 5),
    log: [...state.log, createLogEntry(`Test Spell: ${expectedDamage} expected damage, ${expectedHealing} expected healing, ${manaCost} mana.`, "system")],
  };
}

function applyCorruptionAndContinue(state: GameState, amount: number, message: string): SpellResult {
  const corruption = Math.min(MAX_CORRUPTION, state.corruption + amount);
  const log = [...state.log, createLogEntry(message, "mentor")];

  if (corruption >= MAX_CORRUPTION) {
    log.push(createLogEntry("Corruption reaches 100. The spellbook collapses.", "danger"));
  }

  return {
    state: {
      ...state,
      corruption,
      log,
      feedback: corruption >= MAX_CORRUPTION ? "defeat" : "idle",
    },
    outcome: corruption >= MAX_CORRUPTION ? "defeat" : "battle",
  };
}

function defeatFromCorruption(state: GameState, runtime: SpellRuntime, log: GameState["log"]): SpellResult {
  return {
    state: {
      ...nextBattleState(state, { ...runtime, corruption: MAX_CORRUPTION }, [
        ...log,
        createLogEntry("Corruption reaches 100. The spellbook collapses.", "danger"),
      ], "defeat"),
      corruption: MAX_CORRUPTION,
    },
    outcome: "defeat",
  };
}

function nextBattleState(
  state: GameState,
  runtime: SpellRuntime,
  log: GameState["log"],
  feedback: GameState["feedback"],
): GameState {
  return {
    ...state,
    hero: { ...state.hero, hp: runtime.heroHp },
    enemy: { ...state.enemy, hp: runtime.enemyHp },
    shield: runtime.shield,
    currentMana: 0,
    corruption: runtime.corruption,
    score: runtime.score,
    loopSpellUses: state.loopSpellUses + runtime.loopBlocksUsed,
    usedHeal: state.usedHeal || runtime.usedHeal,
    conditionBeforeAttack: state.conditionBeforeAttack || runtime.conditionBeforeAttack,
    weaknessFound: runtime.weaknessFound,
    bugsRemaining: runtime.bugsRemaining,
    runesSorted: runtime.runesSorted,
    spellArraySize: runtime.spellArraySize,
    damageModifier: runtime.damageModifier,
    selectedBlocks: [],
    turnLimitReached: false,
    feedback,
    log,
  };
}

function applyComboBonuses(state: GameState, runtime: SpellRuntime): SpellRuntime {
  const blocks = state.selectedBlocks;
  const log = [...runtime.log];
  let enemyHp = runtime.enemyHp;
  let shield = runtime.shield;
  let score = runtime.score;
  let comboMessage: string | undefined;

  if (blocks[0] === "attack" && blocks[1] === "attack") {
    enemyHp = Math.max(0, enemyHp - 2);
    comboMessage = "Basic Combo: attack() + attack() adds 2 bonus damage.";
  } else if (blocks[0] === "shield" && blocks[1] === "attack") {
    enemyHp = Math.max(0, enemyHp - 2);
    shield += 1;
    comboMessage = "Safe Strike: shield() + attack() adds 1 shield and 2 bonus damage.";
  } else if (blocks[0] === "ifHeroLowHeal" && blocks[1] === "shield") {
    shield += 2;
    comboMessage = "Defensive Logic Combo: conditional heal plus shield strengthens your ward.";
  } else if (blocks.includes("repeatAttack")) {
    enemyHp = Math.max(0, enemyHp - 2);
    comboMessage = "Loop Burst: loop magic adds 2 bonus damage.";
  } else if (blocks[0] === "cleanseBug" && blocks[1] === "powerAttack") {
    enemyHp = Math.max(0, enemyHp - 4);
    comboMessage = "Debug Strike: clean code empowers powerAttack() for 4 bonus damage.";
  }

  if (comboMessage) {
    log.push(createLogEntry(comboMessage, "success"));
    score += 30;
  }

  return { ...runtime, enemyHp, shield, score, log };
}

function applySpecialMechanic(state: GameState, runtime: SpellRuntime): SpellRuntime {
  const log = [...runtime.log];
  let enemyHp = runtime.enemyHp;

  if (state.levelId === 3 && runtime.loopBlocksUsed === 0 && enemyHp > 0) {
    enemyHp = Math.min(state.enemy.maxHp, enemyHp + 4);
    log.push(createLogEntry("Loop Serpent regenerates because no loop spell was used.", "danger"));
  }

  if (state.levelId === 7 && !isLogicalSpellOrder(state.selectedBlocks) && enemyHp < state.enemy.hp) {
    enemyHp = Math.min(state.enemy.maxHp, enemyHp + 8);
    log.push(createLogEntry("Sort Dragon punishes unsorted spells and restores 8 HP.", "danger"));
  }

  if (state.levelId === 9) {
    if (state.enemy.hp > Math.ceil(state.enemy.maxHp * 0.66) && !isLogicalSpellOrder(state.selectedBlocks)) {
      enemyHp = Math.min(state.enemy.maxHp, enemyHp + 6);
      log.push(createLogEntry("Syntax Dragon phase 1 rejects unordered syntax and restores 6 HP.", "danger"));
    } else if (state.enemy.hp > Math.ceil(state.enemy.maxHp * 0.33) && runtime.bugsRemaining > 0) {
      return {
        ...runtime,
        enemyHp,
        corruption: Math.min(MAX_CORRUPTION, runtime.corruption + 15),
        log: [...log, createLogEntry("Syntax Dragon phase 2 injects parser corruption.", "danger")],
      };
    } else if (runtime.loopBlocksUsed === 0) {
      enemyHp = Math.min(state.enemy.maxHp, enemyHp + 8);
      log.push(createLogEntry("Syntax Dragon phase 3 demands loop pressure and regenerates 8 HP.", "danger"));
    }
  }

  return { ...runtime, enemyHp, log };
}

function applyEnemyEndTurnEffects(state: GameState, runtime: SpellRuntime): SpellRuntime {
  if (state.levelId !== 5 || runtime.bugsRemaining <= 0) {
    return runtime;
  }

  return {
    ...runtime,
    corruption: Math.min(MAX_CORRUPTION, runtime.corruption + 20),
    log: [...runtime.log, createLogEntry("Bug Spider injects corrupted code. Corruption rises by 20.", "danger")],
  };
}

function isObjectiveComplete(state: GameState, runtime: SpellRuntime): boolean {
  switch (getLevelById(state.levelId).successCondition) {
    case "sequenceAttackTwice":
      return state.selectedBlocks.filter((block) => block === "attack").length >= 2;
    case "shieldBeforeAttack":
      return state.selectedBlocks.includes("shield") && runtime.shield > 0;
    case "loopFinisher":
      return runtime.loopBlocksUsed > 0;
    case "conditionalHeal":
      return runtime.conditionalHealTriggered;
    case "cleanseBug":
      return runtime.bugsRemaining === 0;
    case "arrayCasting":
      return runtime.spellArraySize > state.spellArraySize;
    case "sortRunes":
      return runtime.runesSorted;
    case "finalAlgorithm":
      return runtime.weaknessFound && runtime.bugsRemaining === 0 && runtime.loopBlocksUsed > 0;
  }
}

function isWinConditionComplete(state: GameState, runtime: SpellRuntime): boolean {
  const condition = getLevelById(state.levelId).winCondition;

  switch (condition.type) {
    case "defeatEnemy":
      return runtime.enemyHp <= 0;
    case "surviveTurns":
      return state.turn >= (condition.requiredValue ?? 5);
    case "keepCorruptionBelow":
      return runtime.enemyHp <= 0 && runtime.corruption < (condition.requiredValue ?? 60);
    case "useLoopAtLeast":
      return runtime.enemyHp <= 0 && state.loopSpellUses + runtime.loopBlocksUsed >= (condition.requiredValue ?? 2);
    case "winWithoutHeal":
      return runtime.enemyHp <= 0 && !state.usedHeal && !runtime.usedHeal;
    case "fixAllBugs":
      return runtime.enemyHp <= 0 && runtime.bugsRemaining === 0;
    case "defeatInTurns":
      return runtime.enemyHp <= 0 && state.turn <= (condition.requiredValue ?? 3);
    case "conditionBeforeAttack":
      return runtime.enemyHp <= 0 && (state.conditionBeforeAttack || runtime.conditionBeforeAttack);
    case "sortSpellCorrectly":
      return runtime.enemyHp <= 0 && isLogicalSpellOrder(state.selectedBlocks);
    case "finalAlgorithm":
      return runtime.enemyHp <= 0 && runtime.weaknessFound && runtime.bugsRemaining === 0 && runtime.loopBlocksUsed > 0;
  }
}

function didUseWrongObjectiveBlock(state: GameState, runtime: SpellRuntime): boolean {
  if (state.levelId === 4 && runtime.usedHeal) {
    return true;
  }

  if (state.levelId === 7 && !isLogicalSpellOrder(state.selectedBlocks)) {
    return true;
  }

  return false;
}

function isLogicalSpellOrder(blocks: CodeBlockId[]) {
  const orderGroup = (block: CodeBlockId) => {
    if (block === "setDamageVariable" || block === "findWeakness" || block === "sortRunes") return 0;
    if (block === "ifAttack" || block === "ifHeroLowHeal") return 1;
    if (block === "repeatAttack" || block === "repeatWhileEnemyAlive") return 2;
    return 3;
  };

  return blocks.every((block, index) => index === 0 || orderGroup(blocks[index - 1]) <= orderGroup(block));
}

function calculateCleanCodeBonus(state: Pick<GameState, "selectedBlocks" | "turn" | "corruption" | "startingCorruption" | "hintCount" | "testCount">) {
  let bonus = 0;

  if (state.selectedBlocks.length <= 3) bonus += 50;
  if (state.turn <= 4) bonus += 50;
  if (state.corruption <= state.startingCorruption) bonus += 75;
  if (state.hintCount === 0) bonus += 25;

  return Math.max(0, bonus - state.testCount * 5);
}
