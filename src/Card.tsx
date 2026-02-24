// Card.tsx
import { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { CardData } from "./types";

interface Props {
  card: CardData;
  columnId: string;
  setColumns: React.Dispatch<any>;
}

export const Card = ({ card, columnId, setColumns }: Props) => {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(card.title);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({
    id: `${columnId}:${card.id}`,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const save = () => {
    setColumns((cols: any[]) =>
      cols.map((col) =>
        col.id === columnId
          ? {
              ...col,
              cards: col.cards.map((c: any) =>
                c.id === card.id ? { ...c, title: value } : c
              ),
            }
          : col
      )
    );
    setEditing(false);
  };

  const remove = () => {
    setColumns((cols: any[]) =>
      cols.map((col) =>
        col.id === columnId
          ? {
              ...col,
              cards: col.cards.filter(
                (c: any) => c.id !== card.id
              ),
            }
          : col
      )
    );
  };

  return (
    <div ref={setNodeRef} style={style} className="card">
      <div
        className="card-body"
        {...listeners}
        {...attributes}
      >
        {editing ? (
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onBlur={save}
            autoFocus
          />
        ) : (
          <span onDoubleClick={() => setEditing(true)}>
            {card.title}
          </span>
        )}
      </div>
      <button className="delete" onClick={remove}>
        🗑
      </button>
    </div>
  );
};