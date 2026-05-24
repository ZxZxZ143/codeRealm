type ResultModalProps = {
  concept: string;
  levelTitle: string;
  result: "victory" | "defeat";
  score: number;
  onContinue: () => void;
  onPlayAgain: () => void;
};

export default function ResultModal({ concept, levelTitle, result, score, onContinue, onPlayAgain }: ResultModalProps) {
  const isVictory = result === "victory";

  return (
    <section className="grid min-h-screen place-items-center bg-[radial-gradient(circle_at_50%_10%,rgba(34,211,238,0.18),transparent_28%),linear-gradient(135deg,#080511,#111827_52%,#06020a)] px-6 py-12 text-white">
      <div className={`w-full max-w-xl rounded-lg border p-8 text-center shadow-[0_0_80px_rgba(124,58,237,0.35)] ${isVictory ? "animate-victory border-emerald-300/40 bg-emerald-950/20" : "border-fuchsia-300/40 bg-fuchsia-950/20"}`}>
        <p className="text-sm font-bold uppercase tracking-[0.24em] text-cyan-200">
          {isVictory ? "Quest Complete" : "Quest Failed"}
        </p>
        <h1 className="mt-4 text-5xl font-black">{isVictory ? "Victory" : "Defeat"}</h1>
        <p className="mt-3 text-sm font-bold uppercase tracking-[0.18em] text-violet-200">
          {levelTitle} / {concept}
        </p>
        <p className="mx-auto mt-5 max-w-md leading-7 text-slate-300">
          {isVictory
            ? "Your spellcraft shattered the Null Goblin and restored order to the CodeRealm."
            : "The Null Goblin survived this lesson. Rebuild your spell and try a cleaner pattern."}
        </p>
        <div className="mx-auto mt-8 w-fit rounded-md border border-cyan-300/30 bg-black/30 px-8 py-5">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Final Score</p>
          <p className="mt-2 text-4xl font-black text-cyan-100">{score}</p>
        </div>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button className="game-button game-button-primary" onClick={onContinue}>
            Continue to Map
          </button>
          <button className="game-button game-button-secondary" onClick={onPlayAgain}>
            Play Again
          </button>
        </div>
      </div>
    </section>
  );
}
