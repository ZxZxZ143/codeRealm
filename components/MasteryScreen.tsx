"use client";

import type { LevelProgress } from "@/types/game";
import { useI18n } from "@/i18n/I18nProvider";

type MasteryScreenProps = {
  progress: LevelProgress;
  onBack: () => void;
};

export default function MasteryScreen({ progress, onBack }: MasteryScreenProps) {
  const { t } = useI18n();

  return (
    <main className="min-h-screen bg-[linear-gradient(135deg,#05030b,#111827_52%,#07030d)] px-4 py-10 text-white">
      <section className="mx-auto max-w-4xl">
        <button className="text-sm font-semibold text-cyan-200 hover:text-cyan-50" onClick={onBack}>
          {t("backToMap")}
        </button>
        <h1 className="mt-5 text-4xl font-black">{t("mastery")}</h1>
        <p className="mt-3 text-slate-300">{t("masteryBody")}</p>
        <div className="mt-8 grid gap-4">
          {Object.entries(progress.mastery).map(([concept, value]) => (
            <article className="rounded-lg border border-cyan-300/20 bg-slate-950/70 p-4" key={concept}>
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-black text-cyan-100">{concept}</h2>
                <span className="text-sm font-bold text-slate-300">{value}%</span>
              </div>
              <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-800">
                <div className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-violet-300" style={{ width: `${value}%` }} />
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
