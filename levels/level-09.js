
const level09 = {
  id: 9,
  name: "Brain Lock",
  difficulty: "VERY HARD",

  targetMoves: 10,
  moveLimit: 11,

  player: "player",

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
    },
    {
      id: "car-2",
      row: 0,
      col: 3,
      length: 2,
      orientation: "horizontal",
      color: "blue"
    },
    {
      id: "car-3",
      row: 3,
      col: 3,
      length: 2,
      orientation: "vertical",
      color: "blue"
    },
    {
      id: "car-4",
      row: 4,
      col: 1,
      length: 2,
      orientation: "horizontal",
      color: "blue"
    },
    {
      id: "car-5",
      row: 0,
      col: 5,
      length: 3,
      orientation: "vertical",
      color: "blue"
    },
    {
      id: "car-6",
      row: 5,
      col: 3,
      length: 2,
      orientation: "horizontal",
      color: "blue"
    },
    {
      id: "car-7",
      row: 3,
      col: 0,
      length: 2,
      orientation: "vertical",
      color: "blue"
    },
    {
      id: "car-8",
      row: 0,
      col: 0,
      length: 2,
      orientation: "horizontal",
      color: "blue"
    },
    {
      id: "car-9",
      row: 4,
      col: 4,
      length: 2,
      orientation: "horizontal",
      color: "blue"
    },
    {
      id: "car-10",
      row: 2,
      col: 4,
      length: 2,
      orientation: "vertical",
      color: "blue"
    }
  ]
};

export default level09;
