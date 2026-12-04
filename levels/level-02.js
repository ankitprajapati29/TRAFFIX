
const level02 = {
  id: 2,
  name: "Easy Parking",
  difficulty: "EASY",
  targetMoves: 3,
  moveLimit: 4,
  player: "player",

  hints: [
    "Move the bottom-right horizontal blue car (car-3) LEFT to clear the rightmost column.",
    "Now move the rightmost vertical blue car (car-1) DOWN to the bottom of the board.",
    "The red car's exit path is clear. Move it RIGHT to escape."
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
      row: 1, col: 5, length: 3,
      direction: "vertical",
      color: "blue"
    },
    {
      id: "car-2",
      row: 0, col: 2, length: 3,
      direction: "horizontal",
      color: "blue"
    },
    {
      id: "car-3",
      row: 4, col: 4, length: 2,
      direction: "horizontal",
      color: "blue"
    }
  ]
};

export default level02;

