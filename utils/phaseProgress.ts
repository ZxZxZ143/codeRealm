import { phaseOrder } from "@/data/lessons";
import type { CodeBlockId, Phase } from "@/types/game";

export function getNextPhase(phase: Phase, selectedBlocks: CodeBlockId[]): Phase {
  if (phase === "sequence" && selectedBlocks.filter((id) => id === "attack").length >= 2) {
    return "condition";
  }

  if (phase === "condition" && selectedBlocks.includes("ifAttack")) {
    return "loop";
  }

  return phaseOrder[phaseOrder.indexOf(phase)];
}
