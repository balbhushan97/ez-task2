import { ColumnData } from "./types";
import { Card } from "./Card";
import { useDroppable } from "@dnd-kit/core";
interface Props {
  column: ColumnData;
  setColumns: React.Dispatch<React.SetStateAction<ColumnData[]>>;
}

export const Column = ({ column, setColumns }: Props) => {
  const addCard = () => {
    const title = prompt("Card title?");
    if (!title) return;

    setColumns((cols) =>
      cols.map((c) =>
        c.id === column.id
          ? {
              ...c,
              cards: [...c.cards, { id: crypto.randomUUID(), title }],
            }
          : c,
      ),
    );
  };
  const { setNodeRef } = useDroppable({
    id: column.id, // 👈 column itself is a drop target
  });
  return (
    <div ref={setNodeRef} className="column">
      <header>
        <h3>{column.title}</h3>
        <button onClick={addCard}>＋</button>
      </header>

      {column.cards.map((card) => (
        <Card
          key={card.id}
          card={card}
          columnId={column.id}
          setColumns={setColumns}
        />
      ))}
    </div>
  );
};
