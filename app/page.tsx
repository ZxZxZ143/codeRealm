"use client";

import BattleArena from "@/components/BattleArena";
import AiToolsScreen from "@/components/AiToolsScreen";
import ArtifactsScreen from "@/components/ArtifactsScreen";
import ClassSelection from "@/components/ClassSelection";
import CodexScreen from "@/components/CodexScreen";
import Documentation from "@/components/Documentation";
import Landing from "@/components/Landing";
import LevelMap from "@/components/LevelMap";
import MasteryScreen from "@/components/MasteryScreen";
import RewardScreen from "@/components/RewardScreen";
import ResultModal from "@/components/ResultModal";
import StoryChoiceScreen from "@/components/StoryChoiceScreen";
import Tutorial from "@/components/Tutorial";
import { useCodeRealmGame } from "@/hooks/useCodeRealmGame";
import { I18nProvider } from "@/i18n/I18nProvider";

export default function Home() {
  return (
    <I18nProvider>
      <CodeRealmApp />
    </I18nProvider>
  );
}

function CodeRealmApp() {
  const { actions, activeBlockIndex, gameState, progress, result, screen, selectedDocsSectionId } = useCodeRealmGame();

  if (screen === "tutorial") {
    return <Tutorial onBack={actions.showLanding} onStart={actions.showMap} />;
  }

  if (screen === "map") {
    return (
      <LevelMap
        progress={progress}
        onBack={actions.showLanding}
        onOpenArtifacts={actions.showArtifacts}
        onOpenCodex={actions.showCodex}
        onOpenDocs={() => actions.openDocs("map")}
        onOpenMastery={actions.showMastery}
        onStartLevel={actions.startQuest}
      />
    );
  }

  if (screen === "classSelect") {
    return <ClassSelection onChooseClass={actions.chooseClass} onBack={actions.showLanding} />;
  }

  if (screen === "artifacts") {
    return <ArtifactsScreen progress={progress} onBack={actions.showMap} onSave={actions.saveEquippedArtifacts} />;
  }

  if (screen === "codex") {
    return <CodexScreen onBack={actions.showMap} />;
  }

  if (screen === "mastery") {
    return <MasteryScreen progress={progress} onBack={actions.showMap} />;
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

  if (screen === "aiTools") {
    return <AiToolsScreen onBack={actions.showLanding} />;
  }

  if (screen === "battle") {
    return (
      <BattleArena
        gameState={gameState}
        activeBlockIndex={activeBlockIndex}
        onAddBlock={actions.addBlock}
        onClearSpell={actions.clearCurrentSpell}
        onDuplicateBlock={actions.duplicateBlock}
        onHint={actions.showHint}
        onExitToMap={actions.showMap}
        onMoveBlock={actions.moveBlock}
        onOpenDocs={() => actions.openDocs("battle", gameState.phase)}
        onRemoveBlock={actions.removeBlock}
        onRestart={actions.restartBattle}
        onRunSpell={actions.runCurrentSpell}
        onTestSpell={actions.testCurrentSpell}
      />
    );
  }

  if (screen === "storyChoice") {
    return <StoryChoiceScreen onChoose={actions.chooseStory} />;
  }

  if (screen === "reward") {
    return (
      <RewardScreen
        levelId={gameState.levelId}
        score={gameState.score}
        cleanCodeBonus={gameState.cleanCodeBonus}
        stars={gameState.starRating}
        summary={gameState.summary}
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
        cleanCodeBonus={gameState.cleanCodeBonus}
        onContinue={actions.showMap}
        onPlayAgain={() => actions.startQuest(gameState.levelId)}
      />
    );
  }

  return (
    <Landing
      onOpenAiTools={actions.showAiTools}
      onDemo={actions.startDemo}
      onHowToPlay={actions.showTutorial}
      onOpenDocs={() => actions.openDocs("landing")}
      onStart={actions.showMap}
    />
  );
}
