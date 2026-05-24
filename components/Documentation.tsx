import { documentationSections } from "@/data/documentation";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import { useI18n } from "@/i18n/I18nProvider";

type DocumentationProps = {
  selectedSectionId: string;
  onBack: () => void;
  onSelectSection: (sectionId: string) => void;
};

export default function Documentation({ selectedSectionId, onBack, onSelectSection }: DocumentationProps) {
  const { t } = useI18n();
  const selectedSection =
    documentationSections.find((section) => section.id === selectedSectionId) ?? documentationSections[0];

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_24%_12%,rgba(124,58,237,0.22),transparent_28%),linear-gradient(135deg,#05030b,#111827_54%,#07030d)] px-4 py-8 text-white sm:px-6">
      <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[300px_1fr]">
        <aside className="panel h-fit">
          <button className="mb-5 text-sm font-semibold text-cyan-200 transition hover:text-cyan-50" onClick={onBack}>
            {t("back")}
          </button>
          <LanguageSwitcher />
          <div className="panel-heading">
            <h1>Spellbook</h1>
            <span>{t("docs")}</span>
          </div>
          <nav className="grid gap-2">
            {documentationSections.map((section) => (
              <button
                className={`rounded-md border px-3 py-3 text-left text-sm font-bold transition ${section.id === selectedSection.id ? "border-cyan-300/50 bg-cyan-300/15 text-cyan-50" : "border-white/10 bg-black/20 text-slate-300 hover:border-violet-300/40"}`}
                key={section.id}
                onClick={() => onSelectSection(section.id)}
              >
                {section.title}
              </button>
            ))}
          </nav>
        </aside>

        <article className="spellbook-page">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-200">{t("learningLibrary")}</p>
          <h2 className="mt-3 text-4xl font-black">{selectedSection.title}</h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-200">{selectedSection.explanation}</p>

          <div className="mt-8 grid gap-5 xl:grid-cols-2">
            <section className="rounded-lg border border-cyan-300/20 bg-black/25 p-5">
              <h3 className="text-sm font-black uppercase tracking-[0.18em] text-cyan-200">{t("codeExample")}</h3>
              <pre className="mt-4 overflow-x-auto rounded-md border border-violet-300/20 bg-slate-950/80 p-4 font-mono text-sm leading-7 text-cyan-100">
                {selectedSection.codeExample}
              </pre>
            </section>
            <section className="rounded-lg border border-violet-300/20 bg-black/25 p-5">
              <h3 className="text-sm font-black uppercase tracking-[0.18em] text-violet-200">{t("inCodeRealm")}</h3>
              <p className="mt-4 leading-7 text-slate-300">{selectedSection.gameExplanation}</p>
            </section>
          </div>

          <section className="mt-5 rounded-lg border border-fuchsia-300/20 bg-fuchsia-950/15 p-5">
            <h3 className="text-sm font-black uppercase tracking-[0.18em] text-fuchsia-200">{t("whenUsed")}</h3>
            <p className="mt-4 leading-7 text-slate-300">{selectedSection.battleUse}</p>
          </section>
        </article>
      </div>
    </main>
  );
}
