"use client";

import { languages } from "@/i18n/translations";
import { useI18n } from "@/i18n/I18nProvider";

export default function LanguageSwitcher() {
  const { language, setLanguage, t } = useI18n();

  return (
    <label className="flex max-w-full items-center gap-2 rounded-md border border-cyan-300/20 bg-black/35 px-3 py-2 text-xs font-bold uppercase tracking-[0.08em] text-cyan-100 backdrop-blur sm:tracking-[0.12em]">
      <span className="shrink-0">{t("language")}</span>
      <select
        className="min-w-0 rounded bg-slate-950 px-2 py-1 text-slate-100 outline-none"
        value={language}
        onChange={(event) => setLanguage(event.target.value as typeof language)}
      >
        {languages.map((item) => (
          <option key={item.code} value={item.code}>
            {item.label}
          </option>
        ))}
      </select>
    </label>
  );
}
