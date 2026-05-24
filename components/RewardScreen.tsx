import { getLevelById } from "@/data/levels";
import { rewardCopy } from "@/data/rewards";
import type { RewardId } from "@/types/game";

type RewardScreenProps = {
  levelId: number;
  score: number;
  onChooseReward: (rewardId: RewardId) => void;
};

export default function RewardScreen({ levelId, score, onChooseReward }: RewardScreenProps) {
  const level = getLevelById(levelId);

  return (
    <main className="grid min-h-screen place-items-center bg-[radial-gradient(circle_at_50%_10%,rgba(34,211,238,0.18),transparent_28%),linear-gradient(135deg,#080511,#111827_52%,#06020a)] px-6 py-12 text-white">
      <section className="w-full max-w-4xl rounded-lg border border-emerald-300/30 bg-slate-950/75 p-6 shadow-[0_0_80px_rgba(124,58,237,0.35)]">
        <p className="text-sm font-bold uppercase tracking-[0.24em] text-cyan-200">Quest Complete</p>
        <h1 className="mt-3 text-4xl font-black">Choose Your Reward</h1>
        <p className="mt-3 leading-7 text-slate-300">
          {level.title} cleared with score {score}. Pick one upgrade for future battles.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {level.rewardOptions.map((rewardId) => {
            const reward = rewardCopy[rewardId];

            return (
              <button
                className="rounded-lg border border-cyan-300/25 bg-black/25 p-5 text-left transition hover:-translate-y-1 hover:border-cyan-300/60 hover:bg-cyan-300/10"
                key={rewardId}
                onClick={() => onChooseReward(rewardId)}
              >
                <h2 className="text-xl font-black text-cyan-100">{reward.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-300">{reward.description}</p>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
