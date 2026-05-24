import { useI18n } from "@/i18n/I18nProvider";

type LandingHeroProps = {
  onStart: () => void;
  onHowToPlay: () => void;
  onOpenDocs: () => void;
  onOpenAiTools: () => void;
  onDemo: () => void;
};

export default function LandingHero({ onStart, onHowToPlay, onOpenDocs, onOpenAiTools, onDemo }: LandingHeroProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-7 text-center sm:text-left lg:space-y-8">
      <div className="space-y-4 sm:space-y-5">
        <h1 className="mx-auto max-w-[14ch] text-balance text-4xl font-black leading-tight text-white sm:mx-0 sm:max-w-3xl sm:text-6xl lg:text-7xl">
          {t("titleLine1")}
          <span className="block bg-gradient-to-r from-cyan-300 via-violet-300 to-fuchsia-300 bg-clip-text text-transparent">
            {t("titleLine2")}
          </span>
        </h1>
        <p className="mx-auto max-w-2xl text-base leading-7 text-slate-200 sm:mx-0 sm:text-lg sm:leading-8">
          {t("landingDescription")}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <button className="game-button game-button-primary w-full min-w-0 whitespace-normal break-words" onClick={onStart}>
          {t("startQuest")}
        </button>
        <button className="game-button game-button-primary w-full min-w-0 whitespace-normal break-words" onClick={onDemo}>
          {t("demoMode")}
        </button>
        <button className="game-button game-button-secondary w-full min-w-0 whitespace-normal break-words" onClick={onHowToPlay}>
          {t("howToPlay")}
        </button>
        <button className="game-button game-button-secondary w-full min-w-0 whitespace-normal break-words" onClick={onOpenDocs}>
          {t("spellbookDocs")}
        </button>
        <button className="game-button game-button-secondary w-full min-w-0 whitespace-normal break-words sm:col-span-2 xl:col-span-2" onClick={onOpenAiTools}>
          {t("aiTools")}
        </button>
      </div>
    </div>
  );
}
