export default function WeeklyProgress() {
  const data = [3, 5, 4, 6, 2, 7, 4];

  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-lg font-semibold">
        Weekly Progress
      </h2>

      <div className="flex h-40 items-end gap-3">
        {data.map((value, index) => (
          <div
            key={index}
            className="flex-1 rounded bg-blue-600"
            style={{
              height: `${value * 18}px`,
            }}
          />
        ))}
      </div>
    </div>
  );
}