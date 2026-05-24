"use client";

import { characterClasses } from "@/data/classes";
import { useI18n } from "@/i18n/I18nProvider";
import { getClassCopy } from "@/i18n/rpgContent";

type ClassSelectionProps = {
  onBack: () => void;
  onChooseClass: (classId: (typeof characterClasses)[number]["id"]) => void;
};

export default function ClassSelection({ onBack, onChooseClass }: ClassSelectionProps) {
  const { language, t } = useI18n();

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_20%_12%,rgba(34,211,238,0.18),transparent_30%),linear-gradient(135deg,#05030b,#111827_50%,#07030d)] px-4 py-10 text-white">
      <section className="mx-auto max-w-6xl">
        <button className="text-sm font-semibold text-cyan-200 hover:text-cyan-50" onClick={onBack}>
          {t("back")}
        </button>
        <h1 className="mt-5 text-4xl font-black sm:text-5xl">{t("chooseClass")}</h1>
        <p className="mt-3 max-w-2xl leading-7 text-slate-300">
          {t("chooseClassBody")}
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {characterClasses.map((characterClass) => {
            const copy = getClassCopy(characterClass.id, language);

            return (
              <button
                className="rounded-lg border border-cyan-300/25 bg-slate-950/70 p-5 text-left transition hover:-translate-y-1 hover:border-cyan-300/70 hover:bg-cyan-300/10"
                key={characterClass.id}
                onClick={() => onChooseClass(characterClass.id)}
              >
                <h2 className="text-2xl font-black text-cyan-100">{copy.name}</h2>
                <p className="mt-4 leading-7 text-slate-300">{copy.description}</p>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
