import { levels } from "@/data/levels";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import { useI18n } from "@/i18n/I18nProvider";
import { getLocalizedLevelText } from "@/i18n/levelContent";
import type { LevelProgress } from "@/types/game";

type LevelMapProps = {
  progress: LevelProgress;
  onBack: () => void;
  onOpenArtifacts: () => void;
  onOpenCodex: () => void;
  onOpenDocs: () => void;
  onOpenMastery: () => void;
  onStartLevel: (levelId: number) => void;
};

export default function LevelMap({ progress, onBack, onOpenArtifacts, onOpenCodex, onOpenDocs, onOpenMastery, onStartLevel }: LevelMapProps) {
  const { language, t } = useI18n();

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_18%_8%,rgba(34,211,238,0.16),transparent_28%),radial-gradient(circle_at_82%_16%,rgba(217,70,239,0.18),transparent_30%),linear-gradient(135deg,#05030b,#111827_50%,#07030d)] px-4 py-8 text-white sm:px-6">
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="flex flex-col gap-4 rounded-lg border border-cyan-300/20 bg-slate-950/70 p-5 md:flex-row md:items-end md:justify-between">
          <div>
            <button className="text-sm font-semibold text-cyan-200 transition hover:text-cyan-50" onClick={onBack}>
              {t("backToTitle")}
            </button>
            <h1 className="mt-4 text-4xl font-black sm:text-5xl">{t("levelMap")}</h1>
            <p className="mt-3 max-w-3xl leading-7 text-slate-300">
              {t("landingDescription")}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <LanguageSwitcher />
            <button className="game-button game-button-secondary" onClick={onOpenDocs}>
              {t("openDocs")}
            </button>
            <button className="game-button game-button-secondary" onClick={onOpenCodex}>
              {t("codex")}
            </button>
            <button className="game-button game-button-secondary" onClick={onOpenMastery}>
              {t("mastery")}
            </button>
            <button className="game-button game-button-secondary" onClick={onOpenArtifacts}>
              {t("artifacts")}
            </button>
          </div>
        </header>

        <section className="relative rounded-lg border border-violet-300/20 bg-black/25 p-4 sm:p-6">
          <div className="absolute left-8 right-8 top-1/2 hidden h-1 bg-gradient-to-r from-cyan-300/20 via-violet-300/35 to-fuchsia-300/20 lg:block" />
          <div className="relative grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {levels.map((level) => {
              const isUnlocked = progress.unlockedLevelIds.includes(level.id);
              const isCompleted = progress.completedLevelIds.includes(level.id);
              const bestScore = progress.bestScores[level.id];
              const levelText = getLocalizedLevelText(level.id, language);

              return (
                <article
                  className={`level-node ${isUnlocked ? "level-node-unlocked" : "level-node-locked"} ${isCompleted ? "level-node-complete" : ""}`}
                  key={level.id}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="grid h-14 w-14 place-items-center rounded-md border border-cyan-300/30 bg-cyan-300/10 font-black text-cyan-100">
                      {isCompleted ? "OK" : level.id}
                    </div>
                    <span className="rounded bg-slate-950/70 px-2 py-1 text-xs font-bold uppercase tracking-[0.14em] text-violet-100">
                      {t("difficulty")}: {level.difficulty}
                    </span>
                  </div>
                  <div className="mt-5">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-200">{levelText.concept}</p>
                    <h2 className="mt-2 text-2xl font-black">{levelText.title}</h2>
                    <p className="mt-3 min-h-14 text-sm leading-6 text-slate-300">{levelText.description}</p>
                  </div>
                  <div className="mt-5 rounded-md border border-white/10 bg-black/25 p-3">
                    <p className="text-sm font-bold text-fuchsia-100">{levelText.enemyName}</p>
                    <p className="mt-1 text-xs leading-5 text-slate-400">{levelText.enemySpecialName}</p>
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-slate-400">
                      {bestScore ? `${t("finalScore")} ${bestScore}` : isUnlocked ? t("ready") : t("locked")}
                    </span>
                    <button
                      className={`game-button ${isUnlocked ? "game-button-primary" : "game-button-secondary"} px-4 py-2 text-xs`}
                      disabled={!isUnlocked}
                      onClick={() => onStartLevel(level.id)}
                    >
                      {isCompleted ? t("replay") : t("enterLevel")}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
