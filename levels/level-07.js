
const level07 = {
  id: 7,
  name: "Traffic Master",
  difficulty: "HARD",
  targetMoves: 8,
  moveLimit: 9,
  player: "player",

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
      row: 2, col: 3, length: 2,
      direction: "vertical",
      color: "blue"
    },
    {
      id: "car-3",
      row: 2, col: 2, length: 3,
      direction: "vertical",
      color: "blue"
    },
    {
      id: "car-4",
      row: 4, col: 0, length: 2,
      direction: "vertical",
      color: "blue"
    },
    {
      id: "car-5",
      row: 4, col: 4, length: 2,
      direction: "horizontal",
      color: "blue"
    },
    {
      id: "car-6",
      row: 5, col: 3, length: 3,
      direction: "horizontal",
      color: "blue"
    },
    {
      id: "car-7",
      row: 0, col: 2, length: 2,
      direction: "horizontal",
      color: "blue"
    },
    {
      id: "car-8",
      row: 0, col: 0, length: 2,
      direction: "horizontal",
      color: "blue"
    }
  ]
};

export default level07;


