export default function LandingPreview() {
  return (
    <div className="relative min-h-[300px] overflow-hidden rounded-lg border border-cyan-300/30 bg-slate-950/55 p-4 shadow-[0_0_70px_rgba(91,33,182,0.35)] backdrop-blur sm:min-h-[360px] sm:p-6">
      <div className="absolute left-8 top-8 h-24 w-24 rounded-full bg-cyan-300/15 blur-2xl" />
      <div className="absolute bottom-10 right-8 h-32 w-32 rounded-full bg-fuchsia-500/20 blur-3xl" />
      <div className="relative flex h-full flex-col justify-between gap-6 sm:gap-8">
        <div className="overflow-x-auto rounded-md border border-violet-300/20 bg-black/35 p-4 font-mono text-sm text-cyan-100">
          <p className="text-fuchsia-300">spell.cast()</p>
          <p className="pl-4 text-cyan-200">attack()</p>
          <p className="pl-4 text-emerald-200">shield()</p>
          <p className="text-violet-200">repeat(3): attack()</p>
        </div>
        <div className="grid grid-cols-2 items-end gap-4">
          <PreviewCharacter label="Apprentice" tone="hero" />
          <PreviewCharacter label="Null Goblin" tone="enemy" />
        </div>
      </div>
    </div>
  );
}

function PreviewCharacter({ label, tone }: { label: string; tone: "hero" | "enemy" }) {
  const isHero = tone === "hero";

  return (
    <div className={isHero ? "animate-float" : "animate-menace"}>
      <div
        className={`mx-auto ${isHero ? "h-28 w-20 rounded-t-full border-cyan-200/30 bg-gradient-to-b from-cyan-300/50 to-violet-700/70 shadow-[0_0_30px_rgba(34,211,238,0.35)]" : "h-24 w-28 rounded-[45%] border-fuchsia-300/30 bg-gradient-to-b from-fuchsia-500/60 to-slate-950 shadow-[0_0_34px_rgba(217,70,239,0.45)]"} border`}
      />
      <p className={`mt-3 text-center text-xs font-bold uppercase tracking-[0.14em] sm:text-sm sm:tracking-[0.18em] ${isHero ? "text-cyan-100" : "text-fuchsia-100"}`}>
        {label}
      </p>
    </div>
  );
}
