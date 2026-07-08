interface StatCardProps {
  title: string;
  value: string;
  icon: string;
}

export default function StatCard({
  title,
  value,
  icon,
}: StatCardProps) {
  return (
    <div className="rounded-xl border bg-card p-5 shadow-sm transition-all hover:shadow-md">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {title}
        </p>

        <span className="text-2xl">
          {icon}
        </span>
      </div>

      <h3 className="mt-4 text-3xl font-bold">
        {value}
      </h3>
    </div>
  );
}