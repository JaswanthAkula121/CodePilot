interface SettingCardProps {
  title: string;
  description: string;
  enabled: boolean;
}

export default function SettingCard({
  title,
  description,
  enabled,
}: SettingCardProps) {
  return (
    <div className="flex items-center justify-between rounded-xl border bg-white p-6 shadow-sm">
      <div>
        <h3 className="text-lg font-semibold">
          {title}
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          {description}
        </p>
      </div>

      <button
        className={`rounded-full px-4 py-2 text-sm font-medium ${
          enabled
            ? "bg-green-100 text-green-700"
            : "bg-slate-200 text-slate-700"
        }`}
      >
        {enabled ? "Enabled" : "Disabled"}
      </button>
    </div>
  );
}