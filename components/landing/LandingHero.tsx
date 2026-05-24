type LandingHeroProps = {
  onStart: () => void;
  onHowToPlay: () => void;
  onOpenDocs: () => void;
};

export default function LandingHero({ onStart, onHowToPlay, onOpenDocs }: LandingHeroProps) {
  return (
    <div className="space-y-8">
      <div className="space-y-5">
        <h1 className="max-w-3xl text-5xl font-black leading-tight text-white sm:text-6xl lg:text-7xl">
          CodeRealm:
          <span className="block bg-gradient-to-r from-cyan-300 via-violet-300 to-fuchsia-300 bg-clip-text text-transparent">
            First Spell
          </span>
        </h1>
        <p className="max-w-2xl text-lg leading-8 text-slate-200">
          Enter a dark fantasy arena where programming commands become magic. Build code-like spell chains, learn sequence, condition, and loop logic, then banish the Null Goblin.
        </p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row">
        <button className="game-button game-button-primary" onClick={onStart}>
          Start Quest
        </button>
        <button className="game-button game-button-secondary" onClick={onHowToPlay}>
          How to Play
        </button>
        <button className="game-button game-button-secondary" onClick={onOpenDocs}>
          Spellbook Docs
        </button>
      </div>
    </div>
  );
}
