import { useI18n } from "@/i18n/I18nProvider";

type TutorialProps = {
  onStart: () => void;
  onBack: () => void;
};

export default function Tutorial({ onStart, onBack }: TutorialProps) {
  const { t } = useI18n();
  const tutorialSteps = [
    { title: t("tutorialStep1Title"), text: t("tutorialStep1Text") },
    { title: t("tutorialStep2Title"), text: t("tutorialStep2Text") },
    { title: t("tutorialStep3Title"), text: t("tutorialStep3Text") },
  ];

  return (
    <section className="min-h-screen bg-[linear-gradient(135deg,#080511,#111827_48%,#06020a)] px-6 py-10 text-white">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-5xl flex-col justify-center gap-8">
        <div>
          <button className="text-sm font-semibold text-cyan-200 transition hover:text-cyan-50" onClick={onBack}>
            {t("backToTitle")}
          </button>
          <h1 className="mt-6 text-4xl font-black sm:text-6xl">{t("howToPlay")}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
            {t("tutorialBody")}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {tutorialSteps.map((step, index) => (
            <article key={step.title} className="rounded-lg border border-violet-300/25 bg-slate-950/70 p-6 shadow-[0_0_28px_rgba(88,28,135,0.22)]">
              <div className="mb-6 grid h-12 w-12 place-items-center rounded-md bg-cyan-300 text-xl font-black text-slate-950">
                {index + 1}
              </div>
              <h2 className="text-2xl font-bold text-white">{step.title}</h2>
              <p className="mt-3 leading-7 text-slate-300">{step.text}</p>
            </article>
          ))}
        </div>

        <button className="game-button game-button-primary w-full sm:w-fit" onClick={onStart}>
          {t("startQuest")}
        </button>
      </div>
    </section>
  );
}
