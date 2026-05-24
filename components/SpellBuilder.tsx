import { codeBlockMap } from "@/data/codeBlocks";
import type { CodeBlockId } from "@/types/game";

type SpellBuilderProps = {
  commandLimit?: number;
  manaCost: number;
  manaPerTurn: number;
  selectedBlocks: CodeBlockId[];
  onRun: () => void;
  onClear: () => void;
  onHint: () => void;
  onRestart: () => void;
};

export default function SpellBuilder({
  commandLimit,
  manaCost,
  manaPerTurn,
  selectedBlocks,
  onRun,
  onClear,
  onHint,
  onRestart,
}: SpellBuilderProps) {
  return (
    <section className="panel min-h-[360px]">
      <div className="panel-heading">
        <h2>Spell Builder</h2>
        <span>
          {selectedBlocks.length}{commandLimit ? `/${commandLimit}` : ""} blocks / {manaCost}/{manaPerTurn} mana
        </span>
      </div>

      <div className="min-h-48 rounded-md border border-dashed border-cyan-200/30 bg-black/30 p-4">
        {selectedBlocks.length === 0 ? (
          <div className="grid h-40 place-items-center text-center text-sm leading-6 text-slate-400">
            Place spell cards here to form your magic program.
          </div>
        ) : (
          <ol className="space-y-3">
            {selectedBlocks.map((blockId, index) => (
              <li className="flex items-center gap-3 rounded-md border border-cyan-200/20 bg-slate-950/70 p-3" key={`${blockId}-${index}`}>
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded bg-cyan-300 text-xs font-black text-slate-950">
                  {index + 1}
                </span>
                <code className="break-all font-mono text-sm text-cyan-100">{codeBlockMap[blockId].label}</code>
              </li>
            ))}
          </ol>
        )}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <button className="game-button game-button-primary col-span-2 sm:col-span-1" onClick={onRun}>
          Run Spell
        </button>
        <button className="game-button game-button-secondary" onClick={onClear}>
          Clear
        </button>
        <button className="game-button game-button-secondary" onClick={onHint}>
          Hint
        </button>
        <button className="game-button game-button-danger" onClick={onRestart}>
          Restart
        </button>
      </div>
    </section>
  );
}
