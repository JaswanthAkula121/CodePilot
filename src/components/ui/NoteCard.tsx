interface NoteCardProps {
  title: string;
  category: string;
  updatedAt: string;
}

export default function NoteCard({
  title,
  category,
  updatedAt,
}: NoteCardProps) {
  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
          {category}
        </span>

        <span className="text-sm text-slate-500">
          {updatedAt}
        </span>
      </div>

      <h3 className="mt-4 text-lg font-semibold">
        {title}
      </h3>
    </div>
  );
}