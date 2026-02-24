import {
  DndContext,
  DragEndEvent,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useState } from "react";
import { Column } from "./Column";
import { initialBoard } from "./data";
import { CardData, ColumnData } from "./types";
import { DragOverlay } from "@dnd-kit/core";

export const KanbanBoard = () => {
  const [columns, setColumns] = useState<ColumnData[]>(initialBoard);
  const [activeCard, setActiveCard] = useState<{
    card: CardData;
    columnId: string;
  } | null>(null);

  const sensors = useSensors(useSensor(PointerSensor));

  const onDragEnd = ({ active, over }: DragEndEvent) => {
    setActiveCard(null);
    if (!over) return;

    const [fromColId, cardId] = String(active.id).split(":");

    // 🧠 over.id can be either:
    // - "todo:t1" (card)
    // - "todo"     (column)
    const overId = String(over.id);
    const isOverCard = overId.includes(":");

    const toColId = isOverCard ? overId.split(":")[0] : overId;

    const overCardId = isOverCard ? overId.split(":")[1] : null;

    setColumns((cols) => {
      const sourceCol = cols.find((c) => c.id === fromColId);
      const targetCol = cols.find((c) => c.id === toColId);

      if (!sourceCol || !targetCol) return cols;

      const cardIndex = sourceCol.cards.findIndex((c) => c.id === cardId);
      if (cardIndex === -1) return cols;

      const card = sourceCol.cards[cardIndex];

      // 🔁 SAME COLUMN
      if (fromColId === toColId) {
        if (!overCardId) return cols; // dropped on column itself

        const overIndex = targetCol.cards.findIndex((c) => c.id === overCardId);
        if (overIndex === -1) return cols;

        targetCol.cards = arrayMove(targetCol.cards, cardIndex, overIndex);
      }
      // 📦 DIFFERENT COLUMN
      else {
        sourceCol.cards.splice(cardIndex, 1);

        if (overCardId) {
          const insertIndex = targetCol.cards.findIndex(
            (c) => c.id === overCardId,
          );
          targetCol.cards.splice(insertIndex, 0, card);
        } else {
          // dropped on empty column space → append
          targetCol.cards.push(card);
        }
      }

      return [...cols];
    });
  };

  const onDragStart = ({ active }: DragStartEvent) => {
    const [columnId, cardId] = String(active.id).split(":");

    const column = columns.find((c) => c.id === columnId);
    const card = column?.cards.find((c) => c.id === cardId);

    if (card) {
      setActiveCard({ card, columnId });
    }
  };

  const onDragCancel = () => {
    setActiveCard(null);
  };

  return (
    <DndContext
      sensors={sensors}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onDragCancel={onDragCancel}
    >
      <div className="board">
        {columns.map((col) => (
          <SortableContext
            key={col.id}
            items={col.cards.map((c) => `${col.id}:${c.id}`)}
            strategy={verticalListSortingStrategy}
          >
            <Column column={col} setColumns={setColumns} />
          </SortableContext>
        ))}
      </div>
      <DragOverlay>
        {activeCard ? (
          <div className="card drag-overlay">{activeCard.card.title}</div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
};
