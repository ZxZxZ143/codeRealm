import { getLevelById } from "@/data/levels";
import type { RewardId } from "@/types/game";
import { useI18n } from "@/i18n/I18nProvider";
import { getRewardCopy } from "@/i18n/rpgContent";

type RewardScreenProps = {
  levelId: number;
  score: number;
  cleanCodeBonus?: number;
  onChooseReward: (rewardId: RewardId) => void;
  stars?: number;
  summary?: { didWell: string; mistakes: string; explanation: string };
};

export default function RewardScreen({ levelId, score, cleanCodeBonus = 0, stars, summary, onChooseReward }: RewardScreenProps) {
  const { language, t } = useI18n();
  const level = getLevelById(levelId);

  return (
    <main className="grid min-h-screen place-items-center bg-[radial-gradient(circle_at_50%_10%,rgba(34,211,238,0.18),transparent_28%),linear-gradient(135deg,#080511,#111827_52%,#06020a)] px-6 py-12 text-white">
      <section className="w-full max-w-4xl rounded-lg border border-emerald-300/30 bg-slate-950/75 p-6 shadow-[0_0_80px_rgba(124,58,237,0.35)]">
        <p className="text-sm font-bold uppercase tracking-[0.24em] text-cyan-200">{t("questComplete")}</p>
        <h1 className="mt-3 text-4xl font-black">{t("chooseReward")}</h1>
        <p className="mt-3 leading-7 text-slate-300">
          {level.title} / {t("finalScore")} {score}. {t("rewardIntro")}
        </p>
        <p className="mt-2 text-sm font-bold text-emerald-200">{t("cleanCodeBonus")}: +{cleanCodeBonus}</p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <section className="rounded-md border border-cyan-300/20 bg-black/25 p-4">
            <h2 className="text-sm font-black uppercase tracking-[0.18em] text-cyan-200">{t("stars")}</h2>
            <p className="mt-2 text-3xl text-cyan-100">{"★".repeat(stars ?? 1)}{"☆".repeat(3 - (stars ?? 1))}</p>
          </section>
          {summary && (
            <section className="rounded-md border border-violet-300/20 bg-black/25 p-4">
              <h2 className="text-sm font-black uppercase tracking-[0.18em] text-violet-200">{t("learningSummary")}</h2>
              <p className="mt-2 text-sm text-slate-300">{summary.didWell}</p>
              <p className="mt-2 text-sm text-slate-400">{summary.mistakes}</p>
              <p className="mt-2 text-sm text-cyan-100">{summary.explanation}</p>
            </section>
          )}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {level.rewardOptions.map((rewardId) => {
            const reward = getRewardCopy(rewardId, language);

            return (
              <button
                className="rounded-lg border border-cyan-300/25 bg-black/25 p-5 text-left transition hover:-translate-y-1 hover:border-cyan-300/60 hover:bg-cyan-300/10"
                key={rewardId}
                onClick={() => onChooseReward(rewardId)}
              >
                <h2 className="text-xl font-black text-cyan-100">{reward.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-300">{reward.description}</p>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
