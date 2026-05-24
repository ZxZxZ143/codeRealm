"use client";

import BattleLog from "@/components/BattleLog";
import BattleHeader from "@/components/battle/BattleHeader";
import BattleStage from "@/components/battle/BattleStage";
import CodeBlockPalette from "@/components/CodeBlockPalette";
import MentorPanel from "@/components/MentorPanel";
import SpellBuilder from "@/components/SpellBuilder";
import TurnLimitModal from "@/components/TurnLimitModal";
import { useI18n } from "@/i18n/I18nProvider";
import { getLocalizedLevelText } from "@/i18n/levelContent";
import type { CodeBlockId, GameState } from "@/types/game";
import { getSpellManaCost } from "@/utils/spellCost";

type BattleArenaProps = {
  gameState: GameState;
  activeBlockIndex: number | null;
  onAddBlock: (blockId: CodeBlockId) => void;
  onClearSpell: () => void;
  onDuplicateBlock: (index: number) => void;
  onMoveBlock: (index: number, direction: -1 | 1) => void;
  onRemoveBlock: (index: number) => void;
  onHint: () => void;
  onOpenDocs: () => void;
  onExitToMap: () => void;
  onRestart: () => void;
  onRunSpell: () => void;
  onTestSpell: () => void;
};

export default function BattleArena({
  gameState,
  activeBlockIndex,
  onAddBlock,
  onClearSpell,
  onDuplicateBlock,
  onMoveBlock,
  onRemoveBlock,
  onHint,
  onOpenDocs,
  onExitToMap,
  onRestart,
  onRunSpell,
  onTestSpell,
}: BattleArenaProps) {
  const { language, t } = useI18n();
  const levelText = getLocalizedLevelText(gameState.levelId, language);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_18%_10%,rgba(124,58,237,0.25),transparent_28%),radial-gradient(circle_at_86%_20%,rgba(34,211,238,0.18),transparent_26%),linear-gradient(135deg,#05030b,#111827_50%,#07030d)] px-4 py-6 text-white sm:px-6">
      <div className="mx-auto max-w-7xl space-y-5">
        <BattleHeader
          concept={levelText.concept}
          corruption={gameState.corruption}
          currentMana={gameState.currentMana}
          hero={gameState.hero}
          enemy={gameState.enemy}
          levelTitle={levelText.title}
          manaPerTurn={gameState.manaPerTurn}
          onOpenDocs={onOpenDocs}
        />
        <section className="grid gap-5 lg:grid-cols-4">
          <InfoCard title={t("objective")} label={`${t("level")} ${gameState.levelId}`} body={levelText.objective} />
          <InfoCard title={levelText.enemySpecialName} label={t("enemyAbility")} body={levelText.enemySpecialMechanic} />
          <InfoCard title={t("enemyIntention")} label={t("nextEnemyTurn")} body={levelText.enemyIntention} />
          <InfoCard
            title={t("progress")}
            label={t("battleState")}
            body={`${t("turn")} ${gameState.turn}${gameState.turnLimit ? ` / ${gameState.turnLimit}` : ""}. ${t("bugs")}: ${gameState.bugsRemaining}. ${t("loops")}: ${gameState.loopSpellUses}. ${t("arrayRunes")}: ${gameState.spellArraySize}.`}
          />
        </section>
        <BattleStage gameState={gameState} />

        <div className="grid gap-5 xl:grid-cols-[300px_1fr_360px]">
          <CodeBlockPalette availableBlocks={gameState.availableBlocks} onAddBlock={onAddBlock} />
          <SpellBuilder
            activeBlockIndex={activeBlockIndex}
            commandLimit={gameState.commandLimit}
            lastSpellTest={gameState.lastSpellTest}
            manaCost={getSpellManaCost(gameState.selectedBlocks, gameState)}
            manaPerTurn={gameState.manaPerTurn}
            selectedBlocks={gameState.selectedBlocks}
            onRun={onRunSpell}
            onClear={onClearSpell}
            onDuplicateBlock={onDuplicateBlock}
            onHint={onHint}
            onMoveBlock={onMoveBlock}
            onRemoveBlock={onRemoveBlock}
            onRestart={onRestart}
            onTestSpell={onTestSpell}
          />
          <div className="grid gap-5">
            <MentorPanel gameState={gameState} />
            <BattleLog log={gameState.log} />
          </div>
        </div>
      </div>
      {gameState.turnLimitReached ? (
        <TurnLimitModal turnLimit={gameState.turnLimit} onExitToMap={onExitToMap} onRestart={onRestart} />
      ) : null}
    </main>
  );
}

function InfoCard({ title, label, body }: { title: string; label: string; body: string }) {
  return (
    <article className="rounded-lg border border-violet-300/20 bg-slate-950/55 p-4">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-200">{label}</p>
      <h2 className="mt-2 text-lg font-black text-white">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-300">{body}</p>
    </article>
  );
}
