import type { BattleLogEntry, CodeBlockId, GameState } from "@/types/game";
import { createLogEntry } from "@/utils/battleLog";

export type SpellRuntime = {
  heroHp: number;
  heroMaxHp: number;
  enemyHp: number;
  shield: number;
  corruption: number;
  score: number;
  levelId: number;
  attackDamageBonus: number;
  conditionalDamageBonus: number;
  shieldBonus: number;
  cleanseCorruptionBonus: number;
  enemyDamage: number;
  enemyAttackLog: string;
  weaknessFound: boolean;
  bugsRemaining: number;
  runesSorted: boolean;
  spellArraySize: number;
  conditionalHealTriggered: boolean;
  loopBlocksUsed: number;
  usedHeal: boolean;
  conditionBeforeAttack: boolean;
  damageModifier: number;
  log: BattleLogEntry[];
  usedBlocks: Set<CodeBlockId>;
};

export function executeSpellBlocks(state: GameState): SpellRuntime {
  const runtime: SpellRuntime = {
    heroHp: state.hero.hp,
    heroMaxHp: state.hero.maxHp,
    enemyHp: state.enemy.hp,
    shield: state.shield,
    corruption: state.corruption,
    score: state.score,
    levelId: state.levelId,
    attackDamageBonus: state.attackDamageBonus,
    conditionalDamageBonus: state.conditionalDamageBonus,
    shieldBonus: state.shieldBonus,
    cleanseCorruptionBonus: state.cleanseCorruptionBonus,
    enemyDamage: state.enemyData.damage,
    enemyAttackLog: state.enemyData.attackLog,
    weaknessFound: state.weaknessFound,
    bugsRemaining: state.bugsRemaining,
    runesSorted: state.runesSorted,
    spellArraySize: state.spellArraySize,
    conditionalHealTriggered: false,
    loopBlocksUsed: 0,
    usedHeal: false,
    conditionBeforeAttack: hasConditionBeforeAttack(state.selectedBlocks),
    damageModifier: state.damageModifier,
    log: [...state.log, createLogEntry(`Turn ${state.turn}: spell begins.`, "system")],
    usedBlocks: new Set(),
  };

  for (const block of state.selectedBlocks) {
    if (runtime.enemyHp <= 0) {
      runtime.log.push(createLogEntry("The remaining magic fizzles; the foe is already defeated.", "system"));
      break;
    }

    runBlock(block, runtime);
  }

  return runtime;
}

export function applyEnemyCounterAttack(runtime: SpellRuntime): SpellRuntime {
  const enemyDamage = Math.max(0, runtime.enemyDamage - (runtime.usedBlocks.has("weakenEnemy") ? 2 : 0));
  const blockedDamage = Math.min(runtime.shield, enemyDamage);
  const incomingDamage = enemyDamage - blockedDamage;
  const shield = Math.max(0, runtime.shield - enemyDamage);
  const heroHp = Math.max(0, runtime.heroHp - incomingDamage);
  const log = [...runtime.log];

  if (blockedDamage > 0) {
    log.push(createLogEntry(`The ward blocks ${blockedDamage} damage.`, "system"));
  }

  log.push(
    createLogEntry(
      `${runtime.enemyAttackLog} It deals ${incomingDamage} damage.`,
      incomingDamage > 0 ? "enemy" : "system",
    ),
  );

  return {
    ...runtime,
    heroHp,
    shield,
    log,
  };
}

function runBlock(block: CodeBlockId, runtime: SpellRuntime) {
  runtime.usedBlocks.add(block);

  switch (block) {
    case "attack":
      dealDamage(runtime, 5 + stateAttackBonus(runtime), "attack() burns the enemy", "direct");
      runtime.score += 50;
      break;
    case "shield":
      runtime.shield += 3 + stateShieldBonus(runtime);
      runtime.score += 20;
      runtime.log.push(createLogEntry("shield() raises a 3-point ward.", "hero"));
      break;
    case "heal":
      runtime.usedHeal = true;
      runtime.heroHp = Math.min(runtime.heroMaxHp, runtime.heroHp + 4);
      runtime.score += 25;
      runtime.log.push(createLogEntry("heal() restores 4 HP.", "hero"));
      break;
    case "ifAttack":
      runConditionalAttack(runtime);
      break;
    case "repeatAttack":
      runtime.loopBlocksUsed += 1;
      dealDamage(runtime, 12 + stateAttackBonus(runtime), "repeat(3) loops attack magic", "loop");
      runtime.score += 120;
      break;
    case "powerAttack":
      dealDamage(runtime, 8 + stateAttackBonus(runtime), "powerAttack() releases focused damage", "direct");
      runtime.score += 90;
      break;
    case "weakenEnemy":
      runtime.shield += 2;
      runtime.score += 35;
      runtime.log.push(createLogEntry("weakenEnemy() dulls the next counterattack.", "hero"));
      break;
    case "cleanseBug":
      runtime.bugsRemaining = Math.max(0, runtime.bugsRemaining - 1);
      runtime.corruption = Math.max(0, runtime.corruption - 20 - runtime.cleanseCorruptionBonus);
      runtime.score += 70;
      runtime.log.push(createLogEntry("cleanseBug() removes one corrupted spell thread.", "hero"));
      break;
    case "setDamageVariable":
      runtime.damageModifier = 2;
      runtime.score += 45;
      runtime.log.push(createLogEntry("damage is stored as a reusable spell variable.", "hero"));
      break;
    case "ifHeroLowHeal":
      if (runtime.heroHp < 8) {
        runtime.heroHp = Math.min(runtime.heroMaxHp, runtime.heroHp + 5);
        runtime.conditionalHealTriggered = true;
        runtime.score += 85;
        runtime.log.push(createLogEntry("if hero.hp < 8 is true, so heal() restores 5 HP.", "hero"));
      } else {
        runtime.log.push(createLogEntry("hero.hp is not below 8, so the conditional heal waits.", "system"));
      }
      break;
    case "repeatWhileEnemyAlive":
      runtime.loopBlocksUsed += 1;
      dealDamage(runtime, Math.min(18, runtime.enemyHp), "repeat while enemy.hp > 0 keeps attacking", "loop");
      runtime.score += 150;
      break;
    case "fixEachBug":
      runtime.score += runtime.bugsRemaining > 0 ? runtime.bugsRemaining * 60 : 30;
      runtime.bugsRemaining = 0;
      runtime.log.push(createLogEntry("for each bug in bugs fixes every corrupted thread.", "hero"));
      break;
    case "arrayPushSpell":
      runtime.spellArraySize += 1;
      runtime.score += 40;
      runtime.log.push(createLogEntry("array.push(spell) stores a rune for a planned combo.", "hero"));
      break;
    case "sortRunes":
      runtime.runesSorted = true;
      runtime.score += 100;
      runtime.log.push(createLogEntry("sort(runes) locks the corrupted runes into order.", "hero"));
      break;
    case "findWeakness":
      runtime.weaknessFound = true;
      runtime.score += 80;
      runtime.log.push(createLogEntry("find(weakness) reveals a glowing weak point.", "hero"));
      break;
  }
}

function runConditionalAttack(runtime: SpellRuntime) {
  if (runtime.enemyHp > 0) {
    dealDamage(runtime, 5 + stateAttackBonus(runtime) + runtime.conditionalDamageBonus, "if enemy.hp > 0 runs true, so attack()", "conditional");
    runtime.score += 75;
    return;
  }

  runtime.log.push(createLogEntry("The condition is false, so the inner attack does not run.", "system"));
}

function dealDamage(runtime: SpellRuntime, amount: number, source: string, damageType: "direct" | "conditional" | "loop" = "direct") {
  const ifritReduction = runtime.levelId === 2 && damageType === "direct" ? 0.5 : 1;
  const arrayBonus = runtime.levelId === 6 && runtime.spellArraySize > 0 ? 3 : 0;
  const boostedDamage = Math.ceil((runtime.weaknessFound ? amount + 3 : amount + arrayBonus) * ifritReduction);
  runtime.enemyHp = Math.max(0, runtime.enemyHp - boostedDamage);
  runtime.log.push(createLogEntry(`${source} for ${boostedDamage} damage.`, "hero"));
}

function hasConditionBeforeAttack(blocks: CodeBlockId[]) {
  const firstAttackIndex = blocks.findIndex((block) => block === "attack" || block === "powerAttack" || block === "repeatAttack");
  const firstConditionIndex = blocks.findIndex((block) => block === "ifAttack" || block === "ifHeroLowHeal");

  return firstConditionIndex !== -1 && (firstAttackIndex === -1 || firstConditionIndex < firstAttackIndex);
}

function stateAttackBonus(runtime: SpellRuntime) {
  return runtime.damageModifier + runtime.attackDamageBonus;
}

function stateShieldBonus(runtime: SpellRuntime) {
  return runtime.shieldBonus;
}
