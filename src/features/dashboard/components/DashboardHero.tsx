import StatsCards from "./StatsCards";

interface DashboardHeroProps {
  username: string;
}

export default function DashboardHero({
  username,
}: DashboardHeroProps) {
  return (
    <section className="space-y-8">

      <div className="rounded-2xl border bg-card p-8 shadow-sm">

        <h1 className="text-4xl font-bold tracking-tight">
          Welcome back, {username} 👋
        </h1>

        <p className="mt-3 text-muted-foreground text-lg">
          Master your coding interview journey with CodePilot.
        </p>

      </div>

      <StatsCards />

    </section>
  );
}