import { codeBlockMap } from "@/data/codeBlocks";
import type { CodeBlockId } from "@/types/game";

export function getSpellManaCost(blockIds: CodeBlockId[]) {
  return blockIds.reduce((total, blockId) => total + codeBlockMap[blockId].manaCost, 0);
}
