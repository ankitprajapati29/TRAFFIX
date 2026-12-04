
const level04 = {
  id: 4,
  name: "Smart Moves",
  difficulty: "NORMAL",
  targetMoves: 5,
  moveLimit: 6,
  player: "player",

  hints: [
    "Move the red car RIGHT by one cell to create space on the left side.",
    "Move the left-side vertical blue car (car-2) UP by one cell.",
    "Move the bottom horizontal blue car (car-3) LEFT by one cell.",
    "Move the upper vertical blue car (car-1) DOWN by three cells. The exit is now clear!"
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
      row: 0, col: 3, length: 3,
      direction: "vertical",
      color: "blue"
    },
    {
      id: "car-2",
      row: 3, col: 0, length: 2,
      direction: "vertical",
      color: "blue"
    },
    {
      id: "car-3",
      row: 4, col: 1, length: 3,
      direction: "horizontal",
      color: "blue"
    },
    {
      id: "car-4",
      row: 3, col: 4, length: 2,
      direction: "horizontal",
      color: "blue"
    },
    {
      id: "car-5",
      row: 1, col: 2, length: 2,
      direction: "horizontal",
      color: "blue"
    }
  ]
};

export default level04;

