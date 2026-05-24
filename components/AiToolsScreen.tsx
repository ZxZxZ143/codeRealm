import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import { useI18n } from "@/i18n/I18nProvider";
import type { TranslationKey } from "@/i18n/translations";

export default function AiToolsScreen({ onBack }: { onBack: () => void }) {
  const { t } = useI18n();
  const items: TranslationKey[] = [
    "aiConceptGeneration",
    "aiLevelDesign",
    "aiEducationalHints",
    "aiMultilingualTranslations",
    "aiUiText",
    "aiCodeAssistance",
  ];

  return (
    <main className="min-h-screen bg-[linear-gradient(135deg,#080511,#111827_48%,#06020a)] px-6 py-10 text-white">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center justify-between gap-4">
          <button className="text-sm font-semibold text-cyan-200 transition hover:text-cyan-50" onClick={onBack}>
            {t("back")}
          </button>
          <LanguageSwitcher />
        </div>
        <section className="spellbook-page mt-8">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-200">CodeRealm</p>
          <h1 className="mt-3 text-4xl font-black">{t("aiTools")}</h1>
          <p className="mt-5 leading-8 text-slate-300">{t("aiToolsBody")}</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {items.map((item) => (
              <article className="rounded-md border border-cyan-300/20 bg-black/25 p-4 text-cyan-100" key={item}>
                {t(item)}
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
