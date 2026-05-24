import Character from "@/components/battle/Character";
import type { GameState } from "@/types/game";

type BattleStageProps = {
  gameState: GameState;
};

export default function BattleStage({ gameState }: BattleStageProps) {
  return (
    <section className="battle-stage rounded-lg border border-violet-300/20 bg-black/30 p-5">
      <div className="grid min-h-[230px] items-end gap-6 md:grid-cols-[1fr_0.7fr_1fr]">
        <Character label="Apprentice" hp={gameState.hero.hp} icon="C" side="hero" feedback={gameState.feedback} />
        <div className="pb-8 text-center">
          <p className="font-mono text-sm text-cyan-200">turn {gameState.turn}</p>
          <div className="mx-auto mt-4 h-1 w-32 rounded-full bg-gradient-to-r from-cyan-300 via-violet-300 to-fuchsia-300 shadow-[0_0_22px_rgba(34,211,238,0.45)]" />
          {gameState.shield > 0 && (
            <p className="mt-4 rounded-md border border-cyan-300/25 bg-cyan-300/10 px-3 py-2 text-sm text-cyan-100">
              Shield: {gameState.shield}
            </p>
          )}
        </div>
        <Character
          label={gameState.enemy.name}
          hp={gameState.enemy.hp}
          icon={gameState.enemyData.icon}
          side="enemy"
          feedback={gameState.feedback}
        />
      </div>
    </section>
  );
}
