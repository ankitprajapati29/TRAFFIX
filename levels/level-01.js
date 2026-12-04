const level01 = {
  id: 1,
  name: "First Escape",
  difficulty: "VERY EASY",
  targetMoves: 2,
  moveLimit: 3,
  player: "player",

  hints: [
    "Move the blue vertical car (car-1) UP by one cell to clear the red car's path.",
    "Now move the red car RIGHT to reach the exit."
  ],

  board: {
    rows: 6,
    cols: 6
  },

  vehicles: [
    {
      id: "player",
      row: 2,
      col: 0,
      length: 2,
      orientation: "horizontal",
      color: "red"
    },
    {
      id: "car-1",
      row: 1,
      col: 2,
      length: 2,
      orientation: "vertical",
      color: "blue"
    }
  ]
};

export default level01;
