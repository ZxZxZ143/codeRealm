import { levels } from "@/data/levels";
import type { LevelProgress } from "@/types/game";

type LevelMapProps = {
  progress: LevelProgress;
  onBack: () => void;
  onOpenDocs: () => void;
  onStartLevel: (levelId: number) => void;
};

export default function LevelMap({ progress, onBack, onOpenDocs, onStartLevel }: LevelMapProps) {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_18%_8%,rgba(34,211,238,0.16),transparent_28%),radial-gradient(circle_at_82%_16%,rgba(217,70,239,0.18),transparent_30%),linear-gradient(135deg,#05030b,#111827_50%,#07030d)] px-4 py-8 text-white sm:px-6">
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="flex flex-col gap-4 rounded-lg border border-cyan-300/20 bg-slate-950/70 p-5 md:flex-row md:items-end md:justify-between">
          <div>
            <button className="text-sm font-semibold text-cyan-200 transition hover:text-cyan-50" onClick={onBack}>
              Back to title
            </button>
            <h1 className="mt-4 text-4xl font-black sm:text-5xl">Academy Level Map</h1>
            <p className="mt-3 max-w-3xl leading-7 text-slate-300">
              Follow the glowing path from visual spell commands toward debugging, arrays, sorting and algorithmic thinking.
            </p>
          </div>
          <button className="game-button game-button-secondary" onClick={onOpenDocs}>
            Open Docs
          </button>
        </header>

        <section className="relative rounded-lg border border-violet-300/20 bg-black/25 p-4 sm:p-6">
          <div className="absolute left-8 right-8 top-1/2 hidden h-1 bg-gradient-to-r from-cyan-300/20 via-violet-300/35 to-fuchsia-300/20 lg:block" />
          <div className="relative grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {levels.map((level) => {
              const isUnlocked = progress.unlockedLevelIds.includes(level.id);
              const isCompleted = progress.completedLevelIds.includes(level.id);
              const bestScore = progress.bestScores[level.id];

              return (
                <article
                  className={`level-node ${isUnlocked ? "level-node-unlocked" : "level-node-locked"} ${isCompleted ? "level-node-complete" : ""}`}
                  key={level.id}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="grid h-14 w-14 place-items-center rounded-md border border-cyan-300/30 bg-cyan-300/10 font-black text-cyan-100">
                      {isCompleted ? "OK" : level.id}
                    </div>
                    <span className="rounded bg-slate-950/70 px-2 py-1 text-xs font-bold uppercase tracking-[0.14em] text-violet-100">
                      {level.difficulty}
                    </span>
                  </div>
                  <div className="mt-5">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-200">{level.concept}</p>
                    <h2 className="mt-2 text-2xl font-black">{level.title}</h2>
                    <p className="mt-3 min-h-14 text-sm leading-6 text-slate-300">{level.description}</p>
                  </div>
                  <div className="mt-5 rounded-md border border-white/10 bg-black/25 p-3">
                    <p className="text-sm font-bold text-fuchsia-100">{level.enemy.name}</p>
                    <p className="mt-1 text-xs leading-5 text-slate-400">{level.enemy.specialName}</p>
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-slate-400">
                      {bestScore ? `Best ${bestScore}` : isUnlocked ? "Ready" : "Locked"}
                    </span>
                    <button
                      className={`game-button ${isUnlocked ? "game-button-primary" : "game-button-secondary"} px-4 py-2 text-xs`}
                      disabled={!isUnlocked}
                      onClick={() => onStartLevel(level.id)}
                    >
                      {isCompleted ? "Replay" : "Enter"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
