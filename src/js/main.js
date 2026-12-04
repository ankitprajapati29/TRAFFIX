
import { createCarVisual } from "./game/car-renderer.js";

import {
  getLevel,
  getBestMoves,
  getTotalLevels,
  getMoveLimit,
  completeLevel
} from "./core/level-manager.js";

import {
  setLevelHints,
  getNextHint,
  resetHints
} from "./ui/hints.js";

// ========================================
// TRAFFIX - MAIN GAME ENGINE
// ========================================

const board = document.getElementById("gameBoard");
const moveCount = document.getElementById("moveCount");
const resetButton = document.getElementById("resetButton");
const soundButton = document.getElementById("soundButton");
const hintButton = document.getElementById("hintButton");
const hintPanel = document.getElementById("hintPanel");
const hintMessage = document.getElementById("hintMessage");
const hintRemaining = document.getElementById("hintRemaining");

if (!board || !moveCount || !resetButton || !soundButton) {
  throw new Error("TRAFFIX: Required HTML elements are missing.");
}

const GRID_SIZE = 6;

// ========================================
// GAME STATE
// ========================================

let currentLevel = 1;
let currentLevelData = getLevel(currentLevel);

if (!currentLevelData) {
  throw new Error("TRAFFIX: Level 01 could not be loaded.");
}

let vehicles = [];
let moves = 0;
let soundEnabled = true;
let activeDrag = null;
let gameCompleted = false;
let gameFailed = false;

// ========================================
// VEHICLE HELPERS
// ========================================

// Supports both direction and orientation.
function getDirection(vehicle) {
  return vehicle.direction || vehicle.orientation;
}

function cloneVehicles(source) {
  return source.map(vehicle => ({
    ...vehicle,
    direction: getDirection(vehicle)
  }));
}

// ========================================
// LEVEL INFORMATION
// ========================================

function updateLevelInfo() {
  const levelNumber = document.getElementById("levelNumber");
  const difficulty = document.querySelector(".difficulty");
  const bestMovesElement = document.getElementById("bestMoves");

  if (levelNumber) {
    levelNumber.textContent = String(currentLevel).padStart(2, "0");
  }

  if (difficulty) {
    const dot = difficulty.querySelector(".difficulty-dot");

    difficulty.replaceChildren();

    if (dot) {
      difficulty.appendChild(dot);
    }

    difficulty.appendChild(
      document.createTextNode(
        currentLevelData.difficulty || "NORMAL"
      )
    );
  }

  if (bestMovesElement) {
    bestMovesElement.textContent =
      getBestMoves(currentLevel) ?? "--";
  }

  const limit = getMoveLimit(currentLevel);
  const limitElement = document.getElementById("moveLimit");

  if (limitElement) {
    limitElement.textContent = limit ?? "--";
  }
}

// ========================================
// MOVE INFORMATION
// ========================================

function updateMoves() {
  moveCount.textContent = String(moves).padStart(2, "0");

  const limit = getMoveLimit(currentLevel);
  const remainingElement = document.getElementById("movesRemaining");

  if (remainingElement && limit !== null) {
    remainingElement.textContent = Math.max(0, limit - moves);
  }
}

// ========================================
// LEVEL VALIDATION
// ========================================

function validateVehicles(list) {
  if (!Array.isArray(list) || list.length === 0) {
    throw new Error("TRAFFIX: Level has no vehicles.");
  }

  const occupied = new Set();
  const vehicleIds = new Set();

  let playerCount = 0;

  for (const vehicle of list) {
    const direction = getDirection(vehicle);

    if (!vehicle.id || vehicleIds.has(vehicle.id)) {
      throw new Error("TRAFFIX: Invalid or duplicate vehicle ID.");
    }

    vehicleIds.add(vehicle.id);

    if (
      !Number.isInteger(vehicle.row) ||
      !Number.isInteger(vehicle.col) ||
      !Number.isInteger(vehicle.length) ||
      vehicle.row < 0 ||
      vehicle.col < 0 ||
      vehicle.length < 2 ||
      !["horizontal", "vertical"].includes(direction)
    ) {
      throw new Error(
        `TRAFFIX: Invalid vehicle configuration: ${vehicle.id}`
      );
    }

    vehicle.direction = direction;

    if (vehicle.id === "player") {
      playerCount++;

      if (direction !== "horizontal") {
        throw new Error("TRAFFIX: Player car must be horizontal.");
      }
    }

    for (let i = 0; i < vehicle.length; i++) {
      const row =
        vehicle.row + (direction === "vertical" ? i : 0);

      const col =
        vehicle.col + (direction === "horizontal" ? i : 0);

      if (row >= GRID_SIZE || col >= GRID_SIZE) {
        throw new Error(
          `TRAFFIX: Vehicle outside board: ${vehicle.id}`
        );
      }

      const key = `${row}-${col}`;

      if (occupied.has(key)) {
        throw new Error(
          `TRAFFIX: Vehicle overlap detected: ${vehicle.id}`
        );
      }

      occupied.add(key);
    }
  }

  if (playerCount !== 1) {
    throw new Error(
      "TRAFFIX: Every level must contain exactly one player car."
    );
  }
}

// ========================================
// COLLISION DETECTION
// ========================================

function getOccupiedCells(excludedId) {
  const occupied = new Set();

  for (const vehicle of vehicles) {
    if (vehicle.id === excludedId) continue;

    for (let i = 0; i < vehicle.length; i++) {
      const row =
        vehicle.row +
        (vehicle.direction === "vertical" ? i : 0);

      const col =
        vehicle.col +
        (vehicle.direction === "horizontal" ? i : 0);

      occupied.add(`${row}-${col}`);
    }
  }

  return occupied;
}

function canMoveTo(vehicle, newRow, newCol) {
  const occupied = getOccupiedCells(vehicle.id);

  for (let i = 0; i < vehicle.length; i++) {
    const row =
      newRow +
      (vehicle.direction === "vertical" ? i : 0);

    const col =
      newCol +
      (vehicle.direction === "horizontal" ? i : 0);

    if (
      row < 0 ||
      col < 0 ||
      row >= GRID_SIZE ||
      col >= GRID_SIZE ||
      occupied.has(`${row}-${col}`)
    ) {
      return false;
    }
  }

  return true;
}

// ========================================
// VEHICLE MOVEMENT
// ========================================

function tryMove(vehicle, targetPosition) {
  const isHorizontal = vehicle.direction === "horizontal";

  const currentPosition = isHorizontal
    ? vehicle.col
    : vehicle.row;

  const difference = targetPosition - currentPosition;
  const direction = Math.sign(difference);

  if (direction === 0) return false;

  // Target car exit.
  if (
    vehicle.id === "player" &&
    isHorizontal &&
    targetPosition >= GRID_SIZE - vehicle.length + 1
  ) {
    const occupied = getOccupiedCells(vehicle.id);

    for (
      let col = currentPosition + vehicle.length;
      col < GRID_SIZE;
      col++
    ) {
      if (occupied.has(`${vehicle.row}-${col}`)) {
        return false;
      }
    }

    vehicle.col = GRID_SIZE - vehicle.length + 1;
    return true;
  }

  // Check every intermediate cell.
  for (let step = 1; step <= Math.abs(difference); step++) {
    const nextPosition = currentPosition + direction * step;

    const nextRow = isHorizontal
      ? vehicle.row
      : nextPosition;

    const nextCol = isHorizontal
      ? nextPosition
      : vehicle.col;

    if (!canMoveTo(vehicle, nextRow, nextCol)) {
      return false;
    }
  }

  if (isHorizontal) {
    vehicle.col = targetPosition;
  } else {
    vehicle.row = targetPosition;
  }

  return true;
}

// ========================================
// RENDERING
// ========================================

function updateVehiclePosition(element, vehicle) {
  if (vehicle.direction === "horizontal") {
    element.style.gridRow = String(vehicle.row + 1);

    element.style.gridColumn =
      `${vehicle.col + 1} / span ${vehicle.length}`;
  } else {
    element.style.gridColumn = String(vehicle.col + 1);

    element.style.gridRow =
      `${vehicle.row + 1} / span ${vehicle.length}`;
  }
}

function renderBoard() {
  board.replaceChildren();

  const fragment = document.createDocumentFragment();

  // Grid cells.
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      const cell = document.createElement("div");

      cell.className = "grid-cell";
      cell.style.gridRow = String(row + 1);
      cell.style.gridColumn = String(col + 1);

      fragment.appendChild(cell);
    }
  }

  board.appendChild(fragment);

  // Vehicles.
  vehicles.forEach(vehicle => {
    const element = document.createElement("div");

    element.className =
      `vehicle ${vehicle.id === "player" ? "red" : "blue"} ${vehicle.direction}`;

    element.dataset.vehicleId = vehicle.id;

    element.setAttribute(
      "aria-label",
      vehicle.id === "player" ? "Target car" : "Blue car"
    );

    updateVehiclePosition(element, vehicle);

    element.appendChild(createCarVisual(vehicle));

    element.addEventListener("pointerdown", event => {
      handlePointerDown(event, vehicle, element);
    });

    element.addEventListener("pointermove", handlePointerMove);
    element.addEventListener("pointerup", handlePointerUp);
    element.addEventListener("pointercancel", handlePointerCancel);

    board.appendChild(element);
  });
}

// ========================================
// DRAG & DROP
// ========================================

function getCellStep() {
  const cell = board.querySelector(".grid-cell");

  if (!cell) {
    throw new Error("TRAFFIX: Grid cells not found.");
  }

  const rect = cell.getBoundingClientRect();
  const styles = getComputedStyle(board);

  return {
    x: rect.width + (parseFloat(styles.columnGap) || 0),
    y: rect.height + (parseFloat(styles.rowGap) || 0)
  };
}

function handlePointerDown(event, vehicle, element) {
  if (
    event.button !== 0 ||
    activeDrag ||
    gameCompleted ||
    gameFailed
  ) {
    return;
  }

  event.preventDefault();

  activeDrag = {
    vehicle,
    element,
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    originalRow: vehicle.row,
    originalCol: vehicle.col,
    cellStep: getCellStep()
  };

  element.classList.add("is-dragging");
  element.setPointerCapture(event.pointerId);
}

function handlePointerMove(event) {
  if (
    !activeDrag ||
    activeDrag.pointerId !== event.pointerId
  ) {
    return;
  }

  const drag = activeDrag;
  const { vehicle, element } = drag;

  const deltaX = event.clientX - drag.startX;
  const deltaY = event.clientY - drag.startY;

  // Always calculate from original position.
  vehicle.row = drag.originalRow;
  vehicle.col = drag.originalCol;

  if (vehicle.direction === "horizontal") {
    const offset = Math.round(deltaX / drag.cellStep.x);
    const targetCol = drag.originalCol + offset;

    tryMove(vehicle, targetCol);
  } else {
    const offset = Math.round(deltaY / drag.cellStep.y);
    const targetRow = drag.originalRow + offset;

    tryMove(vehicle, targetRow);
  }

  updateVehiclePosition(element, vehicle);
}

function handlePointerUp(event) {
  if (
    !activeDrag ||
    activeDrag.pointerId !== event.pointerId
  ) {
    return;
  }

  const drag = activeDrag;
  const { vehicle, element } = drag;

  const hasMoved =
    vehicle.row !== drag.originalRow ||
    vehicle.col !== drag.originalCol;

  element.classList.remove("is-dragging");

  activeDrag = null;

  if (hasMoved) {
    moves++;
    updateMoves();

    const limit = getMoveLimit(currentLevel);

    if (limit !== null && moves > limit) {
      vehicle.row = drag.originalRow;
      vehicle.col = drag.originalCol;

      gameFailed = true;
      showFailureScreen();
      return;
    }
  }

  // Check victory.
  if (
    vehicle.id === "player" &&
    vehicle.col >= GRID_SIZE - vehicle.length + 1
  ) {
    gameCompleted = true;
    showVictoryScreen();
    return;
  }

  renderBoard();
}

function handlePointerCancel(event) {
  if (
    !activeDrag ||
    activeDrag.pointerId !== event.pointerId
  ) {
    return;
  }

  const drag = activeDrag;

  drag.vehicle.row = drag.originalRow;
  drag.vehicle.col = drag.originalCol;

  activeDrag = null;

  renderBoard();
}


// ========================================
// HINT SYSTEM
// ========================================

function loadLevelHints() {
  const hints = currentLevelData.hints || [
    "Observe the red car's exit lane carefully.",
    "Identify which vehicles are blocking the red car.",
    "Move blocking vehicles along their own direction to clear the path."
  ];

  setLevelHints(hints);

  if (hintPanel) hintPanel.hidden = true;
  if (hintMessage) hintMessage.textContent = "";
  if (hintRemaining) hintRemaining.textContent = "";
  if (hintButton) hintButton.disabled = false;
}

function handleHintClick() {
  if (gameCompleted || gameFailed) return;

  const hint = getNextHint();

  if (hintPanel) hintPanel.hidden = false;
  if (hintMessage) hintMessage.textContent = hint.message;

  if (hintRemaining) {
    hintRemaining.textContent = hint.remaining > 0
      ? `${hint.remaining} hints remaining`
      : "No more hints";
  }

  if (hintButton) {
    hintButton.disabled = hint.finished;
  }
}
// ========================================
// VICTORY SCREEN
// ========================================

function showVictoryScreen() {
  board.replaceChildren();

  const best = completeLevel(currentLevel, moves);

  updateLevelInfo();

  const message = document.createElement("div");
  message.className = "level-complete-message";

  const title = document.createElement("h2");
  title.textContent = "Level Complete!";

  const description = document.createElement("p");
  description.textContent =
    `You escaped the traffic jam in ${moves} moves.`;

  const bestText = document.createElement("p");
  bestText.textContent =
    `Best: ${best ?? moves} moves`;

  const replayButton = document.createElement("button");
  replayButton.type = "button";
  replayButton.className = "victory-replay-button";
  replayButton.textContent = "Play Again";
  replayButton.addEventListener("click", restartGame);

  message.append(title, description, bestText, replayButton);

  if (currentLevel < getTotalLevels()) {
    const nextButton = document.createElement("button");

    nextButton.type = "button";
    nextButton.className = "victory-replay-button";
    nextButton.textContent = "Next Level →";

    nextButton.addEventListener("click", goToNextLevel);

    message.appendChild(nextButton);
  } else {
    const finishedText = document.createElement("p");
    finishedText.textContent =
      "All available levels completed!";

    message.appendChild(finishedText);
  }

  board.appendChild(message);
}

// ========================================
// FAILURE SCREEN
// ========================================

function showFailureScreen() {
  board.replaceChildren();

  const message = document.createElement("div");
  message.className = "level-complete-message";

  const title = document.createElement("h2");
  title.textContent = "Move Limit Reached!";

  const description = document.createElement("p");
  description.textContent =
    "You used more moves than allowed. Try again!";

  const retryButton = document.createElement("button");
  retryButton.type = "button";
  retryButton.className = "victory-replay-button";
  retryButton.textContent = "Retry Level";

  retryButton.addEventListener("click", restartGame);

  message.append(title, description, retryButton);

  board.appendChild(message);
}

// ========================================
// RESTART
// ========================================

function restartGame() {
  activeDrag = null;
  gameCompleted = false;
  gameFailed = false;

  vehicles = cloneVehicles(currentLevelData.vehicles);
  moves = 0;

  validateVehicles(vehicles);

  updateMoves();
  updateLevelInfo();

  loadLevelHints();
  renderBoard();
}

// ========================================
// NEXT LEVEL
// ========================================

function goToNextLevel() {
  const nextLevel = currentLevel + 1;
  const nextLevelData = getLevel(nextLevel);

  if (!nextLevelData) return;

  currentLevel = nextLevel;
  currentLevelData = nextLevelData;

  restartGame();
}

// ========================================
// SOUND ICON
// ========================================

function updateSoundIcon() {
  const svg = soundButton.querySelector("svg");

  if (!svg) return;

  const soundOn = `
    <path d="M11 5 6 9H3v6h3l5 4V5Z"/>
    <path d="M15.5 8.5a5 5 0 0 1 0 7"/>
    <path d="M19 5a10 10 0 0 1 0 14"/>
  `;

  const soundOff = `
    <path d="M11 5 6 9H3v6h3l5 4V5Z"/>
    <path d="m16 9 5 6"/>
    <path d="m21 9-5 6"/>
  `;

  svg.innerHTML = soundEnabled ? soundOn : soundOff;

  soundButton.setAttribute(
    "aria-label",
    soundEnabled ? "Turn sound off" : "Turn sound on"
  );

  soundButton.setAttribute(
    "title",
    soundEnabled ? "Sound on" : "Sound off"
  );
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  updateSoundIcon();
}

// ========================================
// INITIALIZATION
// ========================================

resetButton.addEventListener("click", restartGame);
soundButton.addEventListener("click", toggleSound);
hintButton?.addEventListener("click", handleHintClick);

validateVehicles(vehicles);

updateLevelInfo();
updateMoves();
updateSoundIcon();
renderBoard();

console.log(
  `TRAFFIX initialized successfully. Level ${currentLevel}/${getTotalLevels()}`
);





