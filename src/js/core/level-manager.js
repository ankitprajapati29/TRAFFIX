
import level1 from "../../../levels/level-01.js";
import level2 from "../../../levels/level-02.js";
import level3 from "../../../levels/level-03.js";
import level4 from "../../../levels/level-04.js";
import level5 from "../../../levels/level-05.js";
import level6 from "../../../levels/level-06.js";
import level7 from "../../../levels/level-07.js";
import level8 from "../../../levels/level-08.js";
import level9 from "../../../levels/level-09.js";
import level10 from "../../../levels/level-10.js";

// ========================================
// TRAFFIX - ADVANCED LEVEL MANAGER
// ========================================

const levels = [
  level1, level2, level3, level4, level5,
  level6, level7, level8, level9, level10
];

const TOTAL_LEVELS = levels.length;
const STORAGE_KEY = "traffix-progress-v3";
const OLD_STORAGE_KEYS = [
  "traffix-progress-v2",
  "traffix-progress"
];

// ========================================
// VALIDATION
// ========================================

function isValidLevel(number) {
  return (
    Number.isInteger(number) &&
    number >= 1 &&
    number <= TOTAL_LEVELS
  );
}

function normalizeBestMoves(data = {}) {
  const result = {};

  for (let i = 1; i <= TOTAL_LEVELS; i++) {
    const value = Number(data[i]);

    if (Number.isInteger(value) && value >= 0) {
      result[i] = value;
    }
  }

  return result;
}

function createDefaultProgress(bestMoves = {}) {
  return {
    unlockedLevel: 1,
    completedLevels: [],
    bestMoves: normalizeBestMoves(bestMoves)
  };
}

// ========================================
// LEVEL CONFIGURATION
// ========================================

export function getLevel(number) {
  if (!isValidLevel(number)) return null;

  return levels.find(level => level.id === number) || null;
}

export function getTotalLevels() {
  return TOTAL_LEVELS;
}

export function getTargetMoves(number) {
  const level = getLevel(number);

  if (!level) return null;

  return Number.isInteger(level.targetMoves) &&
    level.targetMoves > 0
      ? level.targetMoves
      : null;
}

export function getMoveLimit(number) {
  const level = getLevel(number);

  if (!level) return null;

  const limit = level.moveLimit ?? level.targetMoves;

  return Number.isInteger(limit) && limit > 0
    ? limit
    : null;
}

// ========================================
// PROGRESS STORAGE
// ========================================

function saveProgress(progress) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(progress)
    );
    return true;
  } catch (error) {
    console.warn("TRAFFIX: Progress save failed.", error);
    return false;
  }
}

function readProgress() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      const data = JSON.parse(saved);

      return {
        unlockedLevel: Math.max(
          1,
          Math.min(
            TOTAL_LEVELS,
            Number(data.unlockedLevel) || 1
          )
        ),

        completedLevels: Array.isArray(data.completedLevels)
          ? [...new Set(data.completedLevels.filter(isValidLevel))]
          : [],

        bestMoves: normalizeBestMoves(data.bestMoves)
      };
    }

    // Migrate previous best scores.
    let previousBestMoves = {};

    for (const key of OLD_STORAGE_KEYS) {
      const oldData = localStorage.getItem(key);

      if (!oldData) continue;

      try {
        const parsed = JSON.parse(oldData);
        previousBestMoves = {
          ...previousBestMoves,
          ...(parsed.bestMoves || {})
        };
      } catch {
        // Ignore invalid old storage.
      }
    }

    // New progression starts from Level 01.
    const progress = createDefaultProgress(previousBestMoves);
    saveProgress(progress);

    return progress;

  } catch (error) {
    console.warn("TRAFFIX: Progress read failed.", error);
    return createDefaultProgress();
  }
}

// ========================================
// LEVEL PROGRESSION
// ========================================

export function getUnlockedLevel() {
  return readProgress().unlockedLevel;
}

export function isLevelUnlocked(number) {
  if (!isValidLevel(number)) return false;

  return number <= getUnlockedLevel();
}

export function getCompletedLevels() {
  return [...readProgress().completedLevels];
}

// ========================================
// BEST MOVES
// ========================================

export function getBestMoves(number) {
  if (!isValidLevel(number)) return null;

  return readProgress().bestMoves[number] ?? null;
}

// ========================================
// MOVE VALIDATION
// ========================================

export function canCompleteLevel(number, moves) {
  if (!isValidLevel(number)) return false;

  if (!Number.isInteger(moves) || moves < 0) {
    return false;
  }

  const limit = getMoveLimit(number);

  if (limit === null) return false;

  return moves <= limit;
}

export function getMovesRemaining(number, moves) {
  const limit = getMoveLimit(number);

  if (limit === null) return null;

  return Math.max(0, limit - moves);
}

// ========================================
// COMPLETE LEVEL
// ========================================

export function completeLevel(number, moves) {
  if (!canCompleteLevel(number, moves)) {
    console.warn(
      "TRAFFIX: Move limit exceeded or invalid level."
    );
    return null;
  }

  const progress = readProgress();
  const previousBest = progress.bestMoves[number];

  if (
    previousBest === undefined ||
    moves < previousBest
  ) {
    progress.bestMoves[number] = moves;
  }

  if (!progress.completedLevels.includes(number)) {
    progress.completedLevels.push(number);
  }

  if (number < TOTAL_LEVELS) {
    progress.unlockedLevel = Math.max(
      progress.unlockedLevel,
      number + 1
    );
  }

  saveProgress(progress);

  return progress.bestMoves[number];
}

// ========================================
// RESET PROGRESS
// ========================================

export function resetProgress() {
  const progress = createDefaultProgress();
  saveProgress(progress);
  return progress;
}

// ========================================
// PROGRESS SUMMARY
// ========================================

export function getProgressSummary() {
  const progress = readProgress();

  return {
    totalLevels: TOTAL_LEVELS,
    unlockedLevel: progress.unlockedLevel,
    completedLevels: progress.completedLevels.length,
    bestMoves: { ...progress.bestMoves },

    completionPercentage: Math.round(
      (progress.completedLevels.length / TOTAL_LEVELS) * 100
    )
  };
}
