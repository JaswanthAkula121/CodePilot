import { Roadmap } from "../types";

interface Props {
  roadmap: Roadmap;
}

export default function RoadmapCard({ roadmap }: Props) {
  return (
    <div className="rounded-xl border bg-card p-5 shadow-sm">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">{roadmap.company}</h3>

        <span className="text-sm font-medium text-blue-600">
          {roadmap.progress}%
        </span>
      </div>

      <div className="mt-3 h-2 rounded-full bg-muted overflow-hidden">
        <div
          className="h-full bg-blue-600 transition-all"
          style={{ width: `${roadmap.progress}%` }}
        />
      </div>

      <p className="mt-3 text-sm text-muted-foreground">
        {roadmap.completedTopics} / {roadmap.totalTopics} Topics Completed
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {roadmap.topics.map((topic) => (
          <span
            key={topic.name}
            className={`rounded-full px-3 py-1 text-xs ${
              topic.completed
                ? "bg-green-100 text-green-700"
                : "bg-muted text-muted-foreground"
            }`}
          >
            {topic.completed ? "✓" : "○"} {topic.name}
          </span>
        ))}
      </div>
    </div>
  );
}