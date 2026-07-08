export default function Heatmap() {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="mb-5 text-lg font-semibold">
        Activity
      </h2>

      <div className="grid grid-cols-20 gap-1">
        {Array.from({ length: 140 }).map((_, index) => (
          <div
            key={index}
            className={`h-4 w-4 rounded ${
              Math.random() > 0.6
                ? "bg-green-500"
                : "bg-slate-200"
            }`}
          />
        ))}
      </div>
    </div>
  );
}