const level06 = {
  id: 6,
  name: "Chain Reaction",
  difficulty: "MEDIUM",
  targetMoves: 2,
  moveLimit: 8,
  player: "player",

  hints: [
    "The vertical blue car (car-1) is blocking the red car's lane. Move it UP by one cell.",
    "The exit lane is clear! Move the red car RIGHT to escape."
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
      row: 1, col: 2, length: 2,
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
      row: 3, col: 4, length: 2,
      direction: "vertical",
      color: "blue"
    },
    {
      id: "car-4",
      row: 5, col: 0, length: 2,
      direction: "horizontal",
      color: "blue"
    }
  ]
};

export default level06;
