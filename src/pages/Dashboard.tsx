import ActivityItem from "../components/ui/ActivityItem";
import PageHeader from "../components/ui/PageHeader";
import ProgressCard from "../components/ui/ProgressCard";
import SectionCard from "../components/ui/SectionCard";
import StatCard from "../components/ui/StatCard";

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Welcome Back 👋"
        subtitle="Track your coding interview preparation."
      />

      <div className="grid grid-cols-4 gap-6">
        <StatCard
          title="Problems Solved"
          value="156"
          description="+12 this week"
        />

        <StatCard
          title="Current Streak"
          value="18 Days"
          description="Keep it going!"
        />

        <StatCard
          title="Roadmaps"
          value="4"
          description="In Progress"
        />

        <StatCard
          title="Notes"
          value="21"
          description="Saved"
        />
      </div>

      <div className="grid grid-cols-2 gap-6">
        <ProgressCard
          title="DSA Roadmap"
          progress={62}
        />

        <ProgressCard
          title="Interview Readiness"
          progress={48}
        />
      </div>

      <SectionCard title="Recent Activity">
        <div className="space-y-3">
          <ActivityItem
            title="Solved Two Sum"
            time="2 hours ago"
          />

          <ActivityItem
            title="Completed Binary Search"
            time="Yesterday"
          />

          <ActivityItem
            title="Added Graph Notes"
            time="2 days ago"
          />
        </div>
      </SectionCard>
    </div>
  );
}