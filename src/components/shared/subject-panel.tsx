type SubjectPanelProps = {
  title: string;
  subjects: string[];
};

export function SubjectPanel({ title, subjects }: SubjectPanelProps) {
  return (
    <div className="subject-panel">
      <h3>{title}</h3>
      <div>
        {subjects.map((subject) => (
          <span key={subject}>{subject}</span>
        ))}
      </div>
    </div>
  );
}