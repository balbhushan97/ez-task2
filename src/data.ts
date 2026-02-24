import { ColumnData } from "./types";

export const initialBoard: ColumnData[] = [
  {
    id: "todo",
    title: "Todo",
    cards: [
      { id: "t1", title: "Create initial project plan" },
      { id: "t2", title: "Design landing page" },
      { id: "t3", title: "Review codebase structure" },
    ],
  },
  {
    id: "inProgress",
    title: "In Progress",
    cards: [
      { id: "p1", title: "Implement authentication" },
      { id: "p2", title: "Set up database schema" },
      { id: "p3", title: "Fix navbar bugs" },
    ],
  },
  {
    id: "done",
    title: "Done",
    cards: [
      { id: "d1", title: "Organize project repository" },
      { id: "d2", title: "Write API documentation" },
    ],
  },
];