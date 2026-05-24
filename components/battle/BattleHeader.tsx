import HpBar from "@/components/battle/HpBar";
import type { Combatant } from "@/types/game";

type BattleHeaderProps = {
  concept: string;
  corruption: number;
  currentMana: number;
  hero: Combatant;
  enemy: Combatant;
  levelTitle: string;
  manaPerTurn: number;
  onOpenDocs: () => void;
};

export default function BattleHeader({
  concept,
  corruption,
  currentMana,
  hero,
  enemy,
  levelTitle,
  manaPerTurn,
  onOpenDocs,
}: BattleHeaderProps) {
  return (
    <header className="flex flex-col gap-4 rounded-lg border border-cyan-300/20 bg-slate-950/60 p-4 shadow-[0_0_42px_rgba(88,28,135,0.22)] md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-200">{concept}</p>
        <h1 className="mt-1 text-2xl font-black">{levelTitle}</h1>
      </div>
      <div className="grid gap-3 md:w-[860px] md:grid-cols-[1fr_1fr_1fr_1fr_auto] md:items-end">
        <HpBar label="Hero HP" hp={hero.hp} maxHp={hero.maxHp} tone="cyan" />
        <HpBar label="Enemy HP" hp={enemy.hp} maxHp={enemy.maxHp} tone="fuchsia" />
        <HpBar label="Mana" hp={currentMana} maxHp={manaPerTurn} tone="cyan" />
        <HpBar label="Corruption" hp={corruption} maxHp={100} tone="fuchsia" />
        <button className="game-button game-button-secondary px-4 py-2 text-xs" onClick={onOpenDocs}>
          Open Docs
        </button>
      </div>
    </header>
  );
}
