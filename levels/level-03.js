
const level03 = {
  id: 3,
  name: "Traffic Block",
  difficulty: "EASY+",
  targetMoves: 4,
  moveLimit: 5,
  player: "player",

  hints: [
    "The bottom horizontal car (car-4) is blocking the downward path. Move it RIGHT.",
    "Move the vertical blue car at column 2 (car-1) DOWN to clear the red car's row.",
    "Now move the other vertical blue car (car-3) DOWN as well.",
    "Both blockers are clear. Move the red car RIGHT to escape."
  ],

  board: {
    rows: 6,
    cols: 6
  },

  vehicles: [
    {
      id: "player",
      row: 2, col: 0, length: 2,
      direction: "horizontal",
      color: "red"
    },
    {
      id: "car-1",
      row: 1, col: 2, length: 3,
      direction: "vertical",
      color: "blue"
    },
    {
      id: "car-2",
      row: 0, col: 4, length: 2,
      direction: "horizontal",
      color: "blue"
    },
    {
      id: "car-3",
      row: 1, col: 3, length: 3,
      direction: "vertical",
      color: "blue"
    },
    {
      id: "car-4",
      row: 5, col: 2, length: 2,
      direction: "horizontal",
      color: "blue"
    }
  ]
};

export default level03;

