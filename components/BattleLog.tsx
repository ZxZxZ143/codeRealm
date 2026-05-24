import type { BattleLogEntry } from "@/types/game";

type BattleLogProps = {
  log: BattleLogEntry[];
};

const toneClass: Record<BattleLogEntry["tone"], string> = {
  system: "text-slate-300",
  hero: "text-cyan-200",
  enemy: "text-rose-200",
  mentor: "text-violet-200",
  success: "text-emerald-200",
  danger: "text-fuchsia-200",
};

export default function BattleLog({ log }: BattleLogProps) {
  return (
    <section className="panel">
      <div className="panel-heading">
        <h2>Battle Log</h2>
        <span>arcane terminal</span>
      </div>
      <div className="magical-terminal h-64 overflow-y-auto rounded-md p-4 font-mono text-xs leading-6">
        {log.slice(-14).map((item) => (
          <p className={toneClass[item.tone]} key={item.id}>
            <span className="text-cyan-400/70">&gt;</span> {item.message}
          </p>
        ))}
      </div>
    </section>
  );
}
