export type ColumnId = "todo" | "inProgress" | "done";

export interface CardData {
  id: string;
  title: string;
}

export interface ColumnData {
  id: ColumnId;
  title: string;
  cards: CardData[];
}