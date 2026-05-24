import type { GameState } from "@/types/game";

type CharacterProps = {
  label: string;
  hp: number;
  icon: string;
  side: "hero" | "enemy";
  feedback: GameState["feedback"];
};

export default function Character({ label, hp, icon, side, feedback }: CharacterProps) {
  const isHit = (side === "hero" && feedback === "hero-hit") || (side === "enemy" && feedback === "enemy-hit");
  const isCasting = side === "hero" && feedback === "hero-cast";

  return (
    <div className={`text-center ${isHit ? "animate-damage" : ""} ${isCasting ? "animate-pulse" : ""}`}>
      <div className={`mx-auto grid place-items-center ${side === "hero" ? "h-32 w-24 rounded-t-full border-cyan-200/40 bg-gradient-to-b from-cyan-200/70 to-violet-700/80" : "h-28 w-36 rounded-[45%] border-fuchsia-200/40 bg-gradient-to-b from-fuchsia-500/80 to-slate-950"} border shadow-[0_0_36px_rgba(124,58,237,0.4)]`}>
        <span className="font-black text-white/90">{icon}</span>
      </div>
      <p className="mt-3 text-sm font-black uppercase tracking-[0.2em] text-slate-100">{label}</p>
      <p className="mt-1 font-mono text-xs text-slate-400">{hp > 0 ? "active" : "defeated"}</p>
    </div>
  );
}
