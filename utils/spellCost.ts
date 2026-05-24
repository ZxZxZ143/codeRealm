import { codeBlockMap } from "@/data/codeBlocks";
import type { CodeBlockId, GameState } from "@/types/game";

export function getSpellManaCost(blockIds: CodeBlockId[], state?: Pick<GameState, "loopManaDiscount" | "firstLoopDiscount">) {
  let firstLoopDiscountUsed = false;

  return blockIds.reduce((total, blockId) => {
    let cost = codeBlockMap[blockId].manaCost;

    if (isLoopBlock(blockId)) {
      cost -= state?.loopManaDiscount ?? 0;

      if (!firstLoopDiscountUsed) {
        cost -= state?.firstLoopDiscount ?? 0;
        firstLoopDiscountUsed = true;
      }
    }

    return total + Math.max(0, cost);
  }, 0);
}

function isLoopBlock(blockId: CodeBlockId) {
  return blockId === "repeatAttack" || blockId === "repeatWhileEnemyAlive";
}
