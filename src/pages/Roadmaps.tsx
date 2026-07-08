import PageHeader from "../components/ui/PageHeader";
import RoadmapCard from "../components/ui/RoadmapCard";
import { roadmaps } from "../lib/roadmaps";
export default function Roadmaps() {
        return (
                <div>
                        <PageHeader
                                title="Roadmaps"
                                subtitle="Master DSA topic by topic."
                        />

                        <div className="grid grid-cols-3 gap-6">
                                {roadmaps.map((roadmap) => (
                                        <RoadmapCard
                                                key={roadmap.id}
                                                title={roadmap.title}
                                                progress={roadmap.progress}
                                                problems={roadmap.problems}
                                                color="blue"
                                        />
                                ))}
                        </div>
                </div>
        );
}