"use client";

import BattleArena from "@/components/BattleArena";
import Documentation from "@/components/Documentation";
import Landing from "@/components/Landing";
import LevelMap from "@/components/LevelMap";
import RewardScreen from "@/components/RewardScreen";
import ResultModal from "@/components/ResultModal";
import Tutorial from "@/components/Tutorial";
import { useCodeRealmGame } from "@/hooks/useCodeRealmGame";

export default function Home() {
  const { actions, gameState, progress, result, screen, selectedDocsSectionId } = useCodeRealmGame();

  if (screen === "tutorial") {
    return <Tutorial onBack={actions.showLanding} onStart={actions.showMap} />;
  }

  if (screen === "map") {
    return (
      <LevelMap
        progress={progress}
        onBack={actions.showLanding}
        onOpenDocs={() => actions.openDocs("map")}
        onStartLevel={actions.startQuest}
      />
    );
  }

  if (screen === "docs") {
    return (
      <Documentation
        selectedSectionId={selectedDocsSectionId}
        onBack={actions.closeDocs}
        onSelectSection={actions.setSelectedDocsSectionId}
      />
    );
  }

  if (screen === "battle") {
    return (
      <BattleArena
        gameState={gameState}
        onAddBlock={actions.addBlock}
        onClearSpell={actions.clearCurrentSpell}
        onHint={actions.showHint}
        onOpenDocs={() => actions.openDocs("battle", gameState.phase)}
        onRestart={actions.restartBattle}
        onRunSpell={actions.runCurrentSpell}
      />
    );
  }

  if (screen === "reward") {
    return (
      <RewardScreen
        levelId={gameState.levelId}
        score={gameState.score}
        onChooseReward={actions.chooseReward}
      />
    );
  }

  if (screen === "victory" || screen === "defeat") {
    return (
      <ResultModal
        concept={gameState.concept}
        levelTitle={gameState.levelTitle}
        result={result}
        score={gameState.score}
        onContinue={actions.showMap}
        onPlayAgain={() => actions.startQuest(gameState.levelId)}
      />
    );
  }

  return (
    <Landing
      onHowToPlay={actions.showTutorial}
      onOpenDocs={() => actions.openDocs("landing")}
      onStart={actions.showMap}
    />
  );
}
