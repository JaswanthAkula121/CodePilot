import StatCard from "./StatCard";

export default function StatsCards() {
  return (
    <section className="grid gap-5 md:grid-cols-3">
      <StatCard
        title="Current Streak"
        value="12 Days"
        icon="🔥"
      />

      <StatCard
        title="Today's Goal"
        value="5 Problems"
        icon="🎯"
      />

      <StatCard
        title="Weekly Progress"
        value="18 / 25"
        icon="📈"
      />
    </section>
  );
}