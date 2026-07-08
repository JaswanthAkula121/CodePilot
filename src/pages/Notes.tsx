import PageHeader from "../components/ui/PageHeader";
import NoteCard from "../components/ui/NoteCard";
import { notes } from "../lib/notes";

export default function Notes() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Notes"
        subtitle="Organize your interview preparation notes."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {notes.map((note) => (
          <NoteCard
            key={note.id}
            title={note.title}
            category={note.category}
            updatedAt={note.updatedAt}
          />
        ))}
      </div>
    </div>
  );
}