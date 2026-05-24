"use client";

import { codeBlocks } from "@/data/codeBlocks";
import { levels } from "@/data/levels";
import { useI18n } from "@/i18n/I18nProvider";
import { getBlockDescription } from "@/i18n/content";
import { getLocalizedLevelText } from "@/i18n/levelContent";

type CodexScreenProps = {
  onBack: () => void;
};

export default function CodexScreen({ onBack }: CodexScreenProps) {
  const { language, t } = useI18n();

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_18%_12%,rgba(124,58,237,0.2),transparent_28%),linear-gradient(135deg,#05030b,#111827_52%,#07030d)] px-4 py-10 text-white">
      <section className="mx-auto max-w-7xl space-y-8">
        <button className="text-sm font-semibold text-cyan-200 hover:text-cyan-50" onClick={onBack}>
          {t("backToMap")}
        </button>
        <div>
          <h1 className="text-4xl font-black">{t("codex")}</h1>
          <p className="mt-3 text-slate-300">{t("codexBody")}</p>
        </div>
        <section>
          <h2 className="text-2xl font-black text-cyan-100">{t("enemies")}</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {levels.map((level) => {
              const levelText = getLocalizedLevelText(level.id, language);

              return (
                <article className="rounded-lg border border-violet-300/20 bg-slate-950/70 p-5" key={level.id}>
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-violet-200">{levelText.concept}</p>
                  <h3 className="mt-2 text-xl font-black">{level.enemy.icon} {levelText.enemyName}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{levelText.description}</p>
                  <p className="mt-3 text-sm text-cyan-100">{t("ability")}: {levelText.enemySpecialMechanic}</p>
                  <p className="mt-2 text-sm text-emerald-100">{t("weakness")}: {level.requiredConcept}</p>
                </article>
              );
            })}
          </div>
        </section>
        <section>
          <h2 className="text-2xl font-black text-cyan-100">{t("spells")}</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {codeBlocks.map((block) => (
              <article className="rounded-lg border border-cyan-300/20 bg-slate-950/70 p-5" key={block.id}>
                <code className="text-sm font-black text-cyan-100">{block.label}</code>
                <p className="mt-3 text-sm leading-6 text-slate-300">{getBlockDescription(block.id, language)}</p>
                <p className="mt-3 text-xs font-bold uppercase tracking-[0.16em] text-violet-200">{t("mana")} {block.manaCost} / {block.affinity}</p>
              </article>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
