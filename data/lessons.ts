import type { CodeBlockId, Level, Phase } from "@/types/game";

export type Lesson = {
  title: string;
  objective: string;
  mentor: string;
  availableBlocks: CodeBlockId[];
};

export const phaseOrder: Phase[] = [
  "sequence",
  "condition",
  "loop",
  "combined",
  "debugging",
  "arrays",
  "sorting",
  "algorithm",
];

export function getLessonFromLevel(level: Level): Lesson {
  return {
    title: level.concept,
    objective: level.objective,
    mentor: level.mentorHints[0],
    availableBlocks: level.availableBlocks,
  };
}
