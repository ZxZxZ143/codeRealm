import { getLevelById } from "@/data/levels";
import { useI18n } from "@/i18n/I18nProvider";
import type { GameState } from "@/types/game";

type MentorPanelProps = {
  gameState: GameState;
};

export default function MentorPanel({ gameState }: MentorPanelProps) {
  const { t } = useI18n();
  const level = getLevelById(gameState.levelId);
  const revealedHintCount = Math.min(gameState.hintCount, level.mentorHints.length);
  const currentHint = revealedHintCount > 0 ? level.mentorHints[revealedHintCount - 1] : null;

  return (
    <section className="panel">
      <div className="panel-heading">
        <h2>{t("mentor")}</h2>
        <span>{gameState.concept}</span>
      </div>
      <div className="flex gap-4">
        <div className="grid h-14 w-14 shrink-0 place-items-center rounded-md border border-cyan-200/30 bg-cyan-300/10 text-2xl shadow-[0_0_22px_rgba(34,211,238,0.2)]">
          W
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-cyan-200">{t("objective")}</p>
          <p className="mt-2 text-sm leading-6 text-slate-200">{gameState.objective}</p>
          <div className="mt-4 rounded-md border border-violet-300/20 bg-black/25 p-3">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-violet-200">
              {t("hintProgress").replace("{current}", String(revealedHintCount)).replace("{total}", String(level.mentorHints.length))}
            </p>
            <p className="mt-2 text-sm leading-6 text-violet-100">
              {currentHint ?? t("noHint")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
