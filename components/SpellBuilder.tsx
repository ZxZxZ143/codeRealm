import { codeBlockMap } from "@/data/codeBlocks";
import CodePreview from "@/components/CodePreview";
import type { CodeBlockId, SpellTestPreview } from "@/types/game";
import { useI18n } from "@/i18n/I18nProvider";

type SpellBuilderProps = {
  commandLimit?: number;
  activeBlockIndex: number | null;
  manaCost: number;
  manaPerTurn: number;
  lastSpellTest?: SpellTestPreview;
  selectedBlocks: CodeBlockId[];
  onRun: () => void;
  onClear: () => void;
  onDuplicateBlock: (index: number) => void;
  onMoveBlock: (index: number, direction: -1 | 1) => void;
  onRemoveBlock: (index: number) => void;
  onHint: () => void;
  onRestart: () => void;
  onTestSpell: () => void;
};

export default function SpellBuilder({
  commandLimit,
  activeBlockIndex,
  manaCost,
  manaPerTurn,
  lastSpellTest,
  selectedBlocks,
  onRun,
  onClear,
  onDuplicateBlock,
  onMoveBlock,
  onRemoveBlock,
  onHint,
  onRestart,
  onTestSpell,
}: SpellBuilderProps) {
  const { t } = useI18n();

  return (
    <section className="panel min-h-[360px]">
      <div className="panel-heading">
        <h2>{t("spellBuilder")}</h2>
        <span>
          {selectedBlocks.length}{commandLimit ? `/${commandLimit}` : ""} {t("blocks")} / {manaCost}/{manaPerTurn} {t("mana")}
        </span>
      </div>

      <div className="min-h-48 rounded-md border border-dashed border-cyan-200/30 bg-black/30 p-4">
        {selectedBlocks.length === 0 ? (
          <div className="grid h-40 place-items-center text-center text-sm leading-6 text-slate-400">
            {t("emptyBuilder")}
          </div>
        ) : (
          <ol className="space-y-3">
            {selectedBlocks.map((blockId, index) => (
              <li
                className={`flex items-center gap-3 rounded-md border p-3 transition ${activeBlockIndex === index ? "border-cyan-200 bg-cyan-300/15 shadow-[0_0_22px_rgba(34,211,238,0.25)]" : "border-cyan-200/20 bg-slate-950/70"}`}
                key={`${blockId}-${index}`}
              >
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded bg-cyan-300 text-xs font-black text-slate-950">
                  {index + 1}
                </span>
                <code className="break-all font-mono text-sm text-cyan-100">{codeBlockMap[blockId].label}</code>
                <div className="ml-auto flex shrink-0 gap-1">
                  <button className="rounded border border-white/10 px-2 py-1 text-xs text-slate-200 hover:border-cyan-300/50" onClick={() => onMoveBlock(index, -1)} type="button">
                    ↑
                  </button>
                  <button className="rounded border border-white/10 px-2 py-1 text-xs text-slate-200 hover:border-cyan-300/50" onClick={() => onMoveBlock(index, 1)} type="button">
                    ↓
                  </button>
                  <button className="rounded border border-white/10 px-2 py-1 text-xs text-slate-200 hover:border-cyan-300/50" onClick={() => onDuplicateBlock(index)} type="button">
                    +
                  </button>
                  <button className="rounded border border-rose-300/20 px-2 py-1 text-xs text-rose-100 hover:border-rose-300/60" onClick={() => onRemoveBlock(index)} type="button">
                    ×
                  </button>
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
      <CodePreview selectedBlocks={selectedBlocks} />
      {lastSpellTest ? (
        <div className="mt-3 rounded-md border border-cyan-300/20 bg-cyan-950/20 p-3 text-xs leading-5 text-cyan-100">
          {t("testPreview")
            .replace("{mana}", String(lastSpellTest.manaCost))
            .replace("{damage}", String(lastSpellTest.expectedDamage))
            .replace("{healing}", String(lastSpellTest.expectedHealing))}
          {lastSpellTest.warnings.length > 0 ? <span className="block text-amber-200">{lastSpellTest.warnings.join(" ")}</span> : null}
        </div>
      ) : null}

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
        <button className="game-button game-button-primary col-span-2 sm:col-span-1" onClick={onRun}>
          {t("runSpell")}
        </button>
        <button className="game-button game-button-secondary" onClick={onTestSpell}>
          {t("testSpell")}
        </button>
        <button className="game-button game-button-secondary" onClick={onClear}>
          {t("clear")}
        </button>
        <button className="game-button game-button-secondary" onClick={onHint}>
          {t("hint")}
        </button>
        <button className="game-button game-button-danger" onClick={onRestart}>
          {t("restart")}
        </button>
      </div>
    </section>
  );
}
