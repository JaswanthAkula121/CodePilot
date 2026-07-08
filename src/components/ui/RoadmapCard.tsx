interface RoadmapCardProps {
  title: string;
  progress: number;
  problems: number;
  color: string;
}

export default function RoadmapCard({
  title,
  progress,
  problems,
  color,
}: RoadmapCardProps) {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm transition hover:shadow-md">
      <div className="flex items-center justify-between">
        <div className={`h-4 w-4 rounded-full ${color}`} />

        <span className="text-sm font-semibold text-blue-600">
          {progress}%
        </span>
      </div>

      <h2 className="mt-5 text-xl font-bold">
        {title}
      </h2>

      <p className="mt-2 text-sm text-slate-500">
        {problems} Problems
      </p>

      <div className="mt-5 h-2 rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-blue-600"
          style={{
            width: `${progress}%`,
          }}
        />
      </div>
    </div>
  );
}