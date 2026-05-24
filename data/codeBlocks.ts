import type { CodeBlock } from "@/types/game";

export const codeBlocks: CodeBlock[] = [
  {
    id: "attack",
    label: "attack()",
    description: "Deal 5 spell damage.",
    manaCost: 1,
    affinity: "ember",
  },
  {
    id: "shield",
    label: "shield()",
    description: "Block 3 damage from the next enemy attack.",
    manaCost: 1,
    affinity: "ward",
  },
  {
    id: "heal",
    label: "heal()",
    description: "Restore 3 hero HP.",
    manaCost: 2,
    affinity: "life",
  },
  {
    id: "ifAttack",
    label: "if enemy.hp > 0: attack()",
    description: "Attack only when the enemy is alive.",
    manaCost: 2,
    affinity: "logic",
  },
  {
    id: "repeatAttack",
    label: "repeat(3): attack()",
    description: "Deal 12 loop damage.",
    manaCost: 3,
    affinity: "loop",
  },
  {
    id: "powerAttack",
    label: "powerAttack()",
    description: "Deal 8 focused damage.",
    manaCost: 3,
    affinity: "ember",
  },
  {
    id: "weakenEnemy",
    label: "weakenEnemy()",
    description: "Reduce the next enemy attack by 2.",
    manaCost: 2,
    affinity: "ward",
  },
  {
    id: "cleanseBug",
    label: "cleanseBug()",
    description: "Remove one corrupted bug from the spell.",
    manaCost: 2,
    affinity: "bug",
  },
  {
    id: "setDamageVariable",
    label: "set variable damage = 5",
    description: "Store a reusable damage value.",
    manaCost: 1,
    affinity: "logic",
  },
  {
    id: "ifHeroLowHeal",
    label: "if hero.hp < 8: heal()",
    description: "Heal only when the hero is in danger.",
    manaCost: 2,
    affinity: "life",
  },
  {
    id: "repeatWhileEnemyAlive",
    label: "repeat while enemy.hp > 0",
    description: "Repeat attacks until the spell runs out of energy.",
    manaCost: 4,
    affinity: "loop",
  },
  {
    id: "fixEachBug",
    label: "for each bug in bugs: fix(bug)",
    description: "Fix every bug in a list.",
    manaCost: 3,
    affinity: "bug",
  },
  {
    id: "arrayPushSpell",
    label: "array.push(spell)",
    description: "Add a spell rune to a list.",
    manaCost: 1,
    affinity: "array",
  },
  {
    id: "sortRunes",
    label: "sort(runes)",
    description: "Arrange corrupted runes into order.",
    manaCost: 2,
    affinity: "sort",
  },
  {
    id: "findWeakness",
    label: "find(weakness)",
    description: "Search for the enemy weakness.",
    manaCost: 2,
    affinity: "arcane",
  },
];

export const codeBlockMap = Object.fromEntries(
  codeBlocks.map((block) => [block.id, block]),
) as Record<CodeBlock["id"], CodeBlock>;
