
const level05 = {
  id: 5,
  name: "Double Trouble",
  difficulty: "NORMAL+",
  targetMoves: 6,
  moveLimit: 7,
  player: "player",

  hints: [
    "Look at the vertical blue car (car-5) in column 4. Move it UP by one cell to clear the red car's lane.",
    "The exit path is now clear. Move the red car RIGHT to escape!"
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
      row: 3, col: 3, length: 3,
      direction: "horizontal",
      color: "blue"
    },
    {
      id: "car-2",
      row: 4, col: 4, length: 2,
      direction: "vertical",
      color: "blue"
    },
    {
      id: "car-3",
      row: 4, col: 1, length: 2,
      direction: "horizontal",
      color: "blue"
    },
    {
      id: "car-4",
      row: 4, col: 5, length: 2,
      direction: "vertical",
      color: "blue"
    },
    {
      id: "car-5",
      row: 1, col: 4, length: 2,
      direction: "vertical",
      color: "blue"
    },
    {
      id: "car-6",
      row: 0, col: 5, length: 2,
      direction: "vertical",
      color: "blue"
    }
  ]
};

export default level05;

