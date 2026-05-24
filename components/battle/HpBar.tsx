type HpBarProps = {
  label: string;
  hp: number;
  maxHp: number;
  tone: "cyan" | "fuchsia";
};

export default function HpBar({ label, hp, maxHp, tone }: HpBarProps) {
  const percent = `${(hp / maxHp) * 100}%`;

  return (
    <div>
      <div className="mb-2 flex justify-between text-xs font-bold uppercase tracking-[0.16em] text-slate-300">
        <span>{label}</span>
        <span>
          {hp}/{maxHp}
        </span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-800">
        <div
          className={`h-full rounded-full transition-all duration-500 ${tone === "cyan" ? "bg-cyan-300" : "bg-fuchsia-400"}`}
          style={{ width: percent }}
        />
      </div>
    </div>
  );
}
