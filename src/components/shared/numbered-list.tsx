type NumberedListProps = {
  items: string[];
};

export function NumberedList({ items }: NumberedListProps) {
  return (
    <ol className="numbered-list">
      {items.map((item, index) => (
        <li key={item}>
          <span>{index + 1}</span>
          <p>{item}</p>
        </li>
      ))}
    </ol>
  );
}