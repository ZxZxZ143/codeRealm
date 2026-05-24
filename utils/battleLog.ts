import type { BattleLogEntry } from "@/types/game";

let nextLogId = 0;

export function resetLogIds() {
  nextLogId = 0;
}

export function createLogEntry(
  message: string,
  tone: BattleLogEntry["tone"] = "system",
): BattleLogEntry {
  return {
    id: nextLogId++,
    message,
    tone,
  };
}
