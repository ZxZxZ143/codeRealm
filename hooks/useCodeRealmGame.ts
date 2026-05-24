"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { RESULT_DELAY_MS } from "@/data/gameConfig";
import { getLevelById, levels } from "@/data/levels";
import type { CodeBlockId, GameOutcome, GameState, LevelProgress, RewardId, Screen } from "@/types/game";
import { addBlockToSpell, addHint, clearSpell, createInitialGameState, duplicateBlockInSpell, moveBlockInSpell, removeBlockFromSpell, runSpell, testSpell } from "@/utils/gameLogic";
import { applyReward, applyStoryChoice, completeLevel, defaultProgress, equipArtifacts, loadProgress, saveProgress, saveStars, selectClass, unlockAchievements } from "@/utils/progressStorage";
import { getEarnedAchievements } from "@/utils/postLevel";

export function useCodeRealmGame() {
  const resultTimeoutRef = useRef<number | null>(null);
  const [screen, setScreen] = useState<Screen>("landing");
  const [returnScreen, setReturnScreen] = useState<Screen>("landing");
  const [selectedDocsSectionId, setSelectedDocsSectionId] = useState("command");
  const [selectedLevelId, setSelectedLevelId] = useState(1);
  const [progress, setProgress] = useState<LevelProgress>(defaultProgress);
  const [result, setResult] = useState<Exclude<GameOutcome, "battle">>("victory");
  const [activeBlockIndex, setActiveBlockIndex] = useState<number | null>(null);
  const [routeReady, setRouteReady] = useState(false);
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
      const loadedProgress = loadProgress();
      const route = readRoute();
      setProgress(loadedProgress);

      if (route.screen === "landing") {
        setRouteReady(true);
        return;
      }

      setScreen(route.screen);
      setReturnScreen(route.returnScreen ?? "landing");
      setSelectedDocsSectionId(route.docsSectionId ?? "command");

      if (route.levelId) {
        const level = getLevelById(route.levelId);
        setSelectedLevelId(level.id);
        setGameState(createInitialGameState(level, loadedProgress.upgrades, getBuild(loadedProgress)));
      }

      setRouteReady(true);
    }, 0);

    return () => window.clearTimeout(progressLoadId);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const route = readRoute();
      setScreen(route.screen);
      setReturnScreen(route.returnScreen ?? "landing");
      setSelectedDocsSectionId(route.docsSectionId ?? "command");

      if (route.levelId) {
        const level = getLevelById(route.levelId);
        setSelectedLevelId(level.id);
        const latestProgress = loadProgress();
        setGameState(createInitialGameState(level, latestProgress.upgrades, getBuild(latestProgress)));
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    if (!routeReady) {
      return;
    }

    const nextPath = buildRoute(screen, gameState.levelId, selectedDocsSectionId, returnScreen);

    if (`${window.location.pathname}${window.location.search}` !== nextPath) {
      window.history.pushState(null, "", nextPath);
    }
  }, [gameState.levelId, returnScreen, routeReady, screen, selectedDocsSectionId]);

  const showMap = useCallback(() => {
    clearPendingResult();
    setScreen(progress.selectedClassId ? "map" : "classSelect");
  }, [clearPendingResult, progress.selectedClassId]);

  const startQuest = useCallback((levelId = selectedLevelId) => {
    const level = getLevelById(levelId);

    clearPendingResult();
    setSelectedLevelId(level.id);
    setGameState(createInitialGameState(level, progress.upgrades, getBuild(progress)));
    setResult("victory");
    setScreen("battle");
  }, [clearPendingResult, progress, selectedLevelId]);

  const showTutorial = useCallback(() => {
    setScreen("tutorial");
  }, []);

  const showAiTools = useCallback(() => {
    setScreen("aiTools");
  }, []);

  const startDemo = useCallback(() => {
    const level = getLevelById(1);
    clearPendingResult();
    setSelectedLevelId(level.id);
    setGameState({
      ...createInitialGameState(level, progress.upgrades, getBuild(progress)),
      levelTitle: "Demo Battle",
      enemy: { name: level.enemy.name, hp: 10, maxHp: 10 },
      enemyData: { ...level.enemy, hp: 10 },
      objective: "Demo: use attack() twice to see spell building, mana and combos.",
      turnLimit: 3,
    });
    setScreen("battle");
  }, [clearPendingResult, progress]);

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
    setGameState(createInitialGameState(selectedLevel, progress.upgrades, getBuild(progress)));
  }, [clearPendingResult, progress, selectedLevel]);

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

  const removeBlock = useCallback((index: number) => {
    setGameState((currentState) => removeBlockFromSpell(currentState, index));
  }, []);

  const moveBlock = useCallback((index: number, direction: -1 | 1) => {
    setGameState((currentState) => moveBlockInSpell(currentState, index, direction));
  }, []);

  const duplicateBlock = useCallback((index: number) => {
    setGameState((currentState) => duplicateBlockInSpell(currentState, index));
  }, []);

  const testCurrentSpell = useCallback(() => {
    setGameState((currentState) => testSpell(currentState));
  }, []);

  const showHint = useCallback(() => {
    setGameState((currentState) => addHint(currentState));
  }, []);

  const runCurrentSpell = useCallback(() => {
    setGameState((currentState) => {
      currentState.selectedBlocks.forEach((_, index) => {
        window.setTimeout(() => setActiveBlockIndex(index), index * 220);
      });
      window.setTimeout(() => setActiveBlockIndex(null), currentState.selectedBlocks.length * 220 + 240);
      const spellResult = runSpell(currentState);

      if (spellResult.outcome !== "battle") {
        const outcome = spellResult.outcome;

        clearPendingResult();
        resultTimeoutRef.current = window.setTimeout(() => {
          if (outcome === "victory") {
            setProgress((currentProgress) => {
              const completedProgress = completeLevel(currentProgress, spellResult.state.levelId, spellResult.state.score);
              const starredProgress = saveStars(completedProgress, spellResult.state.levelId, spellResult.state.starRating ?? 1);
              const nextProgress = unlockAchievements(starredProgress, getEarnedAchievements(spellResult.state, starredProgress));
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

            if (spellResult.state.levelId === 5 && !progress.storyChoices[5]) {
              return "storyChoice";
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

  const chooseClass = useCallback((classId: Parameters<typeof selectClass>[1]) => {
    setProgress((currentProgress) => {
      const nextProgress = selectClass(currentProgress, classId);
      saveProgress(nextProgress);
      return nextProgress;
    });
    setScreen("map");
  }, []);

  const saveEquippedArtifacts = useCallback((artifactIds: Parameters<typeof equipArtifacts>[1]) => {
    setProgress((currentProgress) => {
      const nextProgress = equipArtifacts(currentProgress, artifactIds);
      saveProgress(nextProgress);
      return nextProgress;
    });
  }, []);

  const chooseStory = useCallback((choiceId: string) => {
    setProgress((currentProgress) => {
      const nextProgress = applyStoryChoice(currentProgress, gameState.levelId, choiceId);
      saveProgress(nextProgress);
      return nextProgress;
    });
    setScreen(progress.claimedRewardLevelIds.includes(gameState.levelId) ? "victory" : "reward");
  }, [gameState.levelId, progress.claimedRewardLevelIds]);

  useEffect(() => clearPendingResult, [clearPendingResult]);

  return {
    gameState,
    activeBlockIndex,
    progress,
    result,
    screen,
    selectedDocsSectionId,
    selectedLevel,
    actions: {
      addBlock,
      clearCurrentSpell,
      closeDocs,
      chooseClass,
      chooseStory,
      duplicateBlock,
      saveEquippedArtifacts,
      openDocs,
      persistProgress,
      restartBattle,
      runCurrentSpell,
      moveBlock,
      removeBlock,
      setSelectedDocsSectionId,
      testCurrentSpell,
      chooseReward,
      showHint,
      showAiTools,
      showArtifacts: () => setScreen("artifacts" as Screen),
      showCodex: () => setScreen("codex" as Screen),
      startDemo,
      showLanding,
      showMap,
      showMastery: () => setScreen("mastery" as Screen),
      showTutorial,
      startQuest,
    },
  };
}

function readRoute(): { screen: Screen; levelId?: number; docsSectionId?: string; returnScreen?: Screen } {
  const params = new URLSearchParams(window.location.search);
  const view = params.get("view") as Screen | null;
  const levelId = Number(params.get("level"));
  const docsSectionId = params.get("doc") ?? undefined;
  const returnScreen = (params.get("from") as Screen | null) ?? undefined;
  const screens: Screen[] = ["landing", "tutorial", "classSelect", "map", "docs", "battle", "victory", "defeat", "reward", "aiTools", "artifacts", "codex", "mastery", "storyChoice"];

  return {
    screen: view && screens.includes(view) ? view : "landing",
    levelId: Number.isFinite(levelId) && levelId > 0 ? levelId : undefined,
    docsSectionId,
    returnScreen,
  };
}

function buildRoute(screen: Screen, levelId: number, docsSectionId: string, returnScreen: Screen) {
  if (screen === "landing") {
    return "/";
  }

  const params = new URLSearchParams({ view: screen });

  if (screen === "battle" || screen === "reward" || screen === "victory" || screen === "defeat" || screen === "storyChoice") {
    params.set("level", String(levelId));
  }

  if (screen === "docs") {
    params.set("doc", docsSectionId);
    params.set("from", returnScreen);
  }

  return `/?${params.toString()}`;
}

function getBuild(progress: LevelProgress) {
  return {
    classId: progress.selectedClassId,
    equippedArtifactIds: progress.equippedArtifactIds,
  };
}
