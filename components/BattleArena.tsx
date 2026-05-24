"use client";

import BattleLog from "@/components/BattleLog";
import BattleHeader from "@/components/battle/BattleHeader";
import BattleStage from "@/components/battle/BattleStage";
import CodeBlockPalette from "@/components/CodeBlockPalette";
import MentorPanel from "@/components/MentorPanel";
import SpellBuilder from "@/components/SpellBuilder";
import type { CodeBlockId, GameState } from "@/types/game";
import { getSpellManaCost } from "@/utils/spellCost";

type BattleArenaProps = {
  gameState: GameState;
  onAddBlock: (blockId: CodeBlockId) => void;
  onClearSpell: () => void;
  onHint: () => void;
  onOpenDocs: () => void;
  onRestart: () => void;
  onRunSpell: () => void;
};

export default function BattleArena({
  gameState,
  onAddBlock,
  onClearSpell,
  onHint,
  onOpenDocs,
  onRestart,
  onRunSpell,
}: BattleArenaProps) {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_18%_10%,rgba(124,58,237,0.25),transparent_28%),radial-gradient(circle_at_86%_20%,rgba(34,211,238,0.18),transparent_26%),linear-gradient(135deg,#05030b,#111827_50%,#07030d)] px-4 py-6 text-white sm:px-6">
      <div className="mx-auto max-w-7xl space-y-5">
        <BattleHeader
          concept={gameState.concept}
          corruption={gameState.corruption}
          currentMana={gameState.currentMana}
          hero={gameState.hero}
          enemy={gameState.enemy}
          levelTitle={gameState.levelTitle}
          manaPerTurn={gameState.manaPerTurn}
          onOpenDocs={onOpenDocs}
        />
        <section className="grid gap-5 lg:grid-cols-4">
          <InfoCard title="Objective" label={`Level ${gameState.levelId}`} body={gameState.objective} />
          <InfoCard title={gameState.enemyData.specialName} label="Enemy Ability" body={gameState.enemyData.specialMechanic} />
          <InfoCard title="Enemy Intention" label="Next Enemy Turn" body={gameState.enemyIntention} />
          <InfoCard
            title="Progress"
            label="Battle State"
            body={`Turn ${gameState.turn}. Bugs: ${gameState.bugsRemaining}. Loops: ${gameState.loopSpellUses}. Array runes: ${gameState.spellArraySize}.`}
          />
        </section>
        <BattleStage gameState={gameState} />

        <div className="grid gap-5 xl:grid-cols-[300px_1fr_360px]">
          <CodeBlockPalette availableBlocks={gameState.availableBlocks} onAddBlock={onAddBlock} />
          <SpellBuilder
            commandLimit={gameState.commandLimit}
            manaCost={getSpellManaCost(gameState.selectedBlocks)}
            manaPerTurn={gameState.manaPerTurn}
            selectedBlocks={gameState.selectedBlocks}
            onRun={onRunSpell}
            onClear={onClearSpell}
            onHint={onHint}
            onRestart={onRestart}
          />
          <div className="grid gap-5">
            <MentorPanel gameState={gameState} />
            <BattleLog log={gameState.log} />
          </div>
        </div>
      </div>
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
