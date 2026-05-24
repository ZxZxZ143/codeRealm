"use client";

import { useI18n } from "@/i18n/I18nProvider";

type TurnLimitModalProps = {
  turnLimit?: number;
  onExitToMap: () => void;
  onRestart: () => void;
};

export default function TurnLimitModal({ turnLimit, onExitToMap, onRestart }: TurnLimitModalProps) {
  const { t } = useI18n();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-4 backdrop-blur">
      <section className="w-full max-w-md rounded-lg border border-amber-300/40 bg-slate-950 p-6 text-white shadow-[0_0_45px_rgba(251,191,36,0.22)]">
        <p className="text-xs font-black uppercase tracking-[0.24em] text-amber-200">{t("turnLimit")}</p>
        <h2 className="mt-3 text-2xl font-black">{t("turnLimitTitle")}</h2>
        <p className="mt-3 text-sm leading-6 text-slate-300">
          {t("turnLimitBody").replace("{turnLimit}", String(turnLimit ?? 0))}
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={onExitToMap}
            className="rounded-lg border border-cyan-300/35 px-4 py-3 text-sm font-black text-cyan-100 transition hover:bg-cyan-300/10"
          >
            {t("levelMenu")}
          </button>
          <button
            type="button"
            onClick={onRestart}
            className="rounded-lg bg-violet-400 px-4 py-3 text-sm font-black text-slate-950 transition hover:bg-violet-300"
          >
            {t("restartLevel")}
          </button>
        </div>
      </section>
    </div>
  );
}
