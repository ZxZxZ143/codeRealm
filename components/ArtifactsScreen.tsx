"use client";

import { useState } from "react";
import { artifacts } from "@/data/artifacts";
import { useI18n } from "@/i18n/I18nProvider";
import { getArtifactCopy } from "@/i18n/rpgContent";
import type { ArtifactId, LevelProgress } from "@/types/game";

type ArtifactsScreenProps = {
  progress: LevelProgress;
  onBack: () => void;
  onSave: (artifactIds: ArtifactId[]) => void;
};

export default function ArtifactsScreen({ progress, onBack, onSave }: ArtifactsScreenProps) {
  const { language, t } = useI18n();
  const [equippedArtifactIds, setEquippedArtifactIds] = useState<ArtifactId[]>(progress.equippedArtifactIds);

  const toggleArtifact = (artifactId: ArtifactId) => {
    setEquippedArtifactIds((current) => {
      if (current.includes(artifactId)) {
        return current.filter((item) => item !== artifactId);
      }

      return current.length >= 3 ? current : [...current, artifactId];
    });
  };

  return (
    <main className="min-h-screen bg-[linear-gradient(135deg,#05030b,#111827_52%,#07030d)] px-4 py-10 text-white">
      <section className="mx-auto max-w-5xl">
        <button className="text-sm font-semibold text-cyan-200 hover:text-cyan-50" onClick={onBack}>
          {t("backToMap")}
        </button>
        <h1 className="mt-5 text-4xl font-black">{t("artifacts")}</h1>
        <p className="mt-3 text-slate-300">{t("artifactsBody").replace("{count}", String(progress.unlockedArtifactIds.length))}</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {artifacts.map((artifact) => {
            const isUnlocked = progress.unlockedArtifactIds.includes(artifact.id);
            const isEquipped = equippedArtifactIds.includes(artifact.id);
            const copy = getArtifactCopy(artifact.id, language);

            return (
              <button
                className={`rounded-lg border p-5 text-left transition ${isEquipped ? "border-cyan-300 bg-cyan-300/15" : "border-white/10 bg-slate-950/70"} ${isUnlocked ? "hover:border-cyan-300/50" : "opacity-50"}`}
                disabled={!isUnlocked}
                key={artifact.id}
                onClick={() => toggleArtifact(artifact.id)}
              >
                <p className="text-xs font-black uppercase tracking-[0.18em] text-violet-200">{isEquipped ? t("equipped") : isUnlocked ? t("unlocked") : t("locked")}</p>
                <h2 className="mt-2 text-xl font-black text-cyan-100">{copy.name}</h2>
                <p className="mt-3 leading-6 text-slate-300">{copy.description}</p>
              </button>
            );
          })}
        </div>
        <button className="game-button game-button-primary mt-6" onClick={() => onSave(equippedArtifactIds)}>
          {t("saveEquipment")}
        </button>
      </section>
    </main>
  );
}
