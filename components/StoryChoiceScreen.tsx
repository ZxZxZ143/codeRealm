"use client";

import { useI18n } from "@/i18n/I18nProvider";
import type { TranslationKey } from "@/i18n/translations";

type StoryChoiceScreenProps = {
  onChoose: (choiceId: string) => void;
};

const choiceIds = ["cleanLibrary", "studyBugs", "corruptedPower"] as const;
const choiceTextKeys: Record<(typeof choiceIds)[number], { title: TranslationKey; description: TranslationKey }> = {
  cleanLibrary: { title: "cleanLibraryTitle", description: "cleanLibraryDescription" },
  studyBugs: { title: "studyBugsTitle", description: "studyBugsDescription" },
  corruptedPower: { title: "corruptedPowerTitle", description: "corruptedPowerDescription" },
};

export default function StoryChoiceScreen({ onChoose }: StoryChoiceScreenProps) {
  const { t } = useI18n();

  return (
    <main className="grid min-h-screen place-items-center bg-[radial-gradient(circle_at_50%_10%,rgba(217,70,239,0.2),transparent_30%),linear-gradient(135deg,#05030b,#111827_52%,#07030d)] px-4 py-10 text-white">
      <section className="w-full max-w-4xl rounded-lg border border-violet-300/30 bg-slate-950/80 p-6">
        <p className="text-xs font-black uppercase tracking-[0.24em] text-cyan-200">{t("storyChoice")}</p>
        <h1 className="mt-3 text-4xl font-black">{t("storyTitle")}</h1>
        <p className="mt-3 leading-7 text-slate-300">{t("storyBody")}</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {choiceIds.map((choiceId) => (
            <button
              className="rounded-lg border border-cyan-300/20 bg-black/25 p-5 text-left transition hover:-translate-y-1 hover:border-cyan-300/60 hover:bg-cyan-300/10"
              key={choiceId}
              onClick={() => onChoose(choiceId)}
            >
              <h2 className="text-xl font-black text-cyan-100">{t(choiceTextKeys[choiceId].title)}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">{t(choiceTextKeys[choiceId].description)}</p>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
