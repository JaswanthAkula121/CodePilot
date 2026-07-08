interface ActivityItemProps {
  title: string;
  time: string;
}

export default function ActivityItem({
  title,
  time,
}: ActivityItemProps) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-slate-200 p-4">
      <div>
        <h4 className="font-medium">{title}</h4>

        <p className="text-sm text-slate-500">
          {time}
        </p>
      </div>
    </div>
  );
}