"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { RESULT_DELAY_MS } from "@/data/gameConfig";
import { getLevelById, levels } from "@/data/levels";
import type { CodeBlockId, GameOutcome, GameState, LevelProgress, RewardId, Screen } from "@/types/game";
import { addBlockToSpell, addHint, clearSpell, createInitialGameState, runSpell } from "@/utils/gameLogic";
import { applyReward, completeLevel, defaultProgress, loadProgress, saveProgress } from "@/utils/progressStorage";

export function useCodeRealmGame() {
  const resultTimeoutRef = useRef<number | null>(null);
  const [screen, setScreen] = useState<Screen>("landing");
  const [returnScreen, setReturnScreen] = useState<Screen>("landing");
  const [selectedDocsSectionId, setSelectedDocsSectionId] = useState("command");
  const [selectedLevelId, setSelectedLevelId] = useState(1);
  const [progress, setProgress] = useState<LevelProgress>(defaultProgress);
  const [result, setResult] = useState<Exclude<GameOutcome, "battle">>("victory");
  const [gameState, setGameState] = useState<GameState>(() => createInitialGameState(levels[0], defaultProgress.upgrades));

  const selectedLevel = useMemo(() => getLevelById(selectedLevelId), [selectedLevelId]);

  const clearPendingResult = useCallback(() => {
    if (resultTimeoutRef.current !== null) {
      window.clearTimeout(resultTimeoutRef.current);
      resultTimeoutRef.current = null;
    }
  }, []);

  const persistProgress = useCallback((nextProgress: LevelProgress) => {
    setProgress(nextProgress);
    saveProgress(nextProgress);
  }, []);

  useEffect(() => {
    const progressLoadId = window.setTimeout(() => {
      setProgress(loadProgress());
    }, 0);

    return () => window.clearTimeout(progressLoadId);
  }, []);

  const showMap = useCallback(() => {
    clearPendingResult();
    setScreen("map");
  }, [clearPendingResult]);

  const startQuest = useCallback((levelId = selectedLevelId) => {
    const level = getLevelById(levelId);

    clearPendingResult();
    setSelectedLevelId(level.id);
    setGameState(createInitialGameState(level, progress.upgrades));
    setResult("victory");
    setScreen("battle");
  }, [clearPendingResult, progress.upgrades, selectedLevelId]);

  const showTutorial = useCallback(() => {
    setScreen("tutorial");
  }, []);

  const showLanding = useCallback(() => {
    clearPendingResult();
    setScreen("landing");
  }, [clearPendingResult]);

  const openDocs = useCallback((fromScreen: Screen, sectionId = "command") => {
    setReturnScreen(fromScreen);
    setSelectedDocsSectionId(sectionId);
    setScreen("docs");
  }, []);

  const closeDocs = useCallback(() => {
    setScreen(returnScreen);
  }, [returnScreen]);

  const restartBattle = useCallback(() => {
    clearPendingResult();
    setGameState(createInitialGameState(selectedLevel, progress.upgrades));
  }, [clearPendingResult, progress.upgrades, selectedLevel]);

  const addBlock = useCallback((blockId: CodeBlockId) => {
    setGameState((currentState) => {
      const nextState = addBlockToSpell(currentState, blockId);

      if (nextState.corruption >= 100 && currentState.corruption < 100) {
        window.setTimeout(() => {
          setResult("defeat");
          setScreen("defeat");
        }, RESULT_DELAY_MS);
      }

      return nextState;
    });
  }, []);

  const clearCurrentSpell = useCallback(() => {
    setGameState((currentState) => clearSpell(currentState));
  }, []);

  const showHint = useCallback(() => {
    setGameState((currentState) => addHint(currentState));
  }, []);

  const runCurrentSpell = useCallback(() => {
    setGameState((currentState) => {
      const spellResult = runSpell(currentState);

      if (spellResult.outcome !== "battle") {
        const outcome = spellResult.outcome;

        clearPendingResult();
        resultTimeoutRef.current = window.setTimeout(() => {
          if (outcome === "victory") {
            setProgress((currentProgress) => {
              const nextProgress = completeLevel(currentProgress, spellResult.state.levelId, spellResult.state.score);
              saveProgress(nextProgress);
              return nextProgress;
            });
          }

          setResult(outcome);
          setScreen((currentScreen) => {
            if (currentScreen !== "battle") {
              return currentScreen;
            }

            if (outcome === "defeat") {
              return "defeat";
            }

            return progress.claimedRewardLevelIds.includes(spellResult.state.levelId) ? "victory" : "reward";
          });
          resultTimeoutRef.current = null;
        }, RESULT_DELAY_MS);
      }

      return spellResult.state;
    });
  }, [clearPendingResult, progress.claimedRewardLevelIds]);

  const chooseReward = useCallback((rewardId: RewardId) => {
    setProgress((currentProgress) => {
      const nextProgress = applyReward(currentProgress, gameState.levelId, rewardId);
      saveProgress(nextProgress);
      return nextProgress;
    });
    setScreen("map");
  }, [gameState.levelId]);

  useEffect(() => clearPendingResult, [clearPendingResult]);

  return {
    gameState,
    progress,
    result,
    screen,
    selectedDocsSectionId,
    selectedLevel,
    actions: {
      addBlock,
      clearCurrentSpell,
      closeDocs,
      openDocs,
      persistProgress,
      restartBattle,
      runCurrentSpell,
      setSelectedDocsSectionId,
      chooseReward,
      showHint,
      showLanding,
      showMap,
      showTutorial,
      startQuest,
    },
  };
}
