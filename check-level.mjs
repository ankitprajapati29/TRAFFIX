import level from "./levels/level-07.js";

const occupied = new Map();
const errors = [];

for (const v of level.vehicles) {
  for (let i = 0; i < v.length; i++) {
    const r = v.row + (v.direction === "vertical" ? i : 0);
    const c = v.col + (v.direction === "horizontal" ? i : 0);
    const key = `${r},${c}`;

    if (r < 0 || r >= 6 || c < 0 || c >= 6)
      errors.push(`OUT OF BOUNDS: ${v.id}`);

    if (occupied.has(key))
      errors.push(`OVERLAP: ${occupied.get(key)} & ${v.id} at ${key}`);

    occupied.set(key, v.id);
  }
}

console.log(errors.length ? errors.join("\n") : "PASS: No overlaps or out-of-bounds vehicles");
