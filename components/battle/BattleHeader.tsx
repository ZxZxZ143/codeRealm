import HpBar from "@/components/battle/HpBar";
import { useI18n } from "@/i18n/I18nProvider";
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
  const { t } = useI18n();

  return (
    <header className="flex flex-col gap-4 rounded-lg border border-cyan-300/20 bg-slate-950/60 p-4 shadow-[0_0_42px_rgba(88,28,135,0.22)] xl:flex-row xl:items-center xl:justify-between">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-200">{concept}</p>
        <h1 className="mt-1 text-2xl font-black">{levelTitle}</h1>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_auto] lg:items-end xl:w-[860px]">
        <HpBar label={t("heroHp")} hp={hero.hp} maxHp={hero.maxHp} tone="cyan" />
        <HpBar label={t("enemyHp")} hp={enemy.hp} maxHp={enemy.maxHp} tone="fuchsia" />
        <HpBar label={t("mana")} hp={currentMana} maxHp={manaPerTurn} tone="cyan" />
        <HpBar label={t("corruption")} hp={corruption} maxHp={100} tone="fuchsia" />
        <button className="game-button game-button-secondary px-4 py-2 text-xs" onClick={onOpenDocs}>
          {t("openDocs")}
        </button>
      </div>
    </header>
  );
}
