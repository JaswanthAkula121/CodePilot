interface ProgressCardProps {
  title: string;
  progress: number;
}

export default function ProgressCard({
  title,
  progress,
}: ProgressCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-slate-800">
          {title}
        </h3>

        <span className="text-sm font-medium text-blue-600">
          {progress}%
        </span>
      </div>

      <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-blue-600 transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}