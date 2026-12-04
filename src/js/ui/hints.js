
let currentHints = [];
let currentHintIndex = 0;

export function setLevelHints(hints = []) {
  currentHints = Array.isArray(hints) ? hints : [];
  currentHintIndex = 0;
}

export function getNextHint() {
  if (currentHintIndex >= currentHints.length) {
    return {
      message: "All hints have been used for this level.",
      finished: true,
      remaining: 0
    };
  }

  const message = currentHints[currentHintIndex];
  currentHintIndex++;

  return {
    message,
    finished: currentHintIndex >= currentHints.length,
    remaining: currentHints.length - currentHintIndex
  };
}

export function resetHints() {
  currentHintIndex = 0;
}

export function getHintProgress() {
  return {
    current: currentHintIndex,
    total: currentHints.length,
    remaining: currentHints.length - currentHintIndex
  };
}
