import RoadmapCard from "./RoadmapCard";
import { roadmaps } from "../data/roadmaps";

export default function RoadmapSection() {
  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold">
          Company Roadmaps
        </h2>

        <p className="text-muted-foreground">
          Track your interview preparation company-wise.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {roadmaps.map((roadmap) => (
          <RoadmapCard
            key={roadmap.id}
            roadmap={roadmap}
          />
        ))}
      </div>
    </section>
  );
}