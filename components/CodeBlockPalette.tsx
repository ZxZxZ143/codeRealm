import { codeBlocks } from "@/data/codeBlocks";
import { getBlockDescription } from "@/i18n/content";
import { useI18n } from "@/i18n/I18nProvider";
import type { CodeBlockId } from "@/types/game";

type CodeBlockPaletteProps = {
  availableBlocks: CodeBlockId[];
  onAddBlock: (blockId: CodeBlockId) => void;
};

export default function CodeBlockPalette({ availableBlocks, onAddBlock }: CodeBlockPaletteProps) {
  const { language, t } = useI18n();

  return (
    <section className="panel">
      <div className="panel-heading">
        <h2>{t("spellCards")}</h2>
        <span>{availableBlocks.length} {t("unlocked")}</span>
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
                {isLocked ? t("lockedLater") : `${getBlockDescription(block.id, language)} ${t("selectedCost")}: ${block.manaCost} ${t("mana")}.`}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
