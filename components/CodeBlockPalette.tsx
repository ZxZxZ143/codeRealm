import { codeBlocks } from "@/data/codeBlocks";
import type { CodeBlockId } from "@/types/game";

type CodeBlockPaletteProps = {
  availableBlocks: CodeBlockId[];
  onAddBlock: (blockId: CodeBlockId) => void;
};

export default function CodeBlockPalette({ availableBlocks, onAddBlock }: CodeBlockPaletteProps) {
  return (
    <section className="panel">
      <div className="panel-heading">
        <h2>Spell Cards</h2>
        <span>{availableBlocks.length} unlocked</span>
      </div>
      <div className="grid gap-3">
        {codeBlocks.map((block) => {
          const isLocked = !availableBlocks.includes(block.id);

          return (
            <button
              className={`spell-card spell-card-${block.affinity}`}
              disabled={isLocked}
              key={block.id}
              onClick={() => onAddBlock(block.id)}
            >
              <span className="font-mono text-sm font-bold text-white">{block.label}</span>
              <span className="text-left text-xs leading-5 text-slate-300">
                {isLocked ? "Unlock in a later lesson." : `${block.description} Cost: ${block.manaCost} mana.`}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
