import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PageHeader from "../components/ui/PageHeader";
import StatCard from "../components/ui/StatCard";
import { readToken } from "../services/api";
import { getDashboard } from "../services/dashboard";

export default function Dashboard() {
  const [signedIn] = useState(() => Boolean(readToken()));
  const [stats, setStats] = useState<Awaited<ReturnType<typeof getDashboard>> | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!signedIn) return;
    const controller = new AbortController();
    getDashboard(controller.signal).then((data) => {
      if (!controller.signal.aborted) setStats(data);
    }).catch((error: unknown) => {
      if (!controller.signal.aborted) setError(error instanceof Error ? error.message : "Couldn’t load your progress.");
    });
    return () => controller.abort();
  }, [signedIn]);

  return (
    <section className="space-y-6">
      <PageHeader title="Dashboard" subtitle="See your saved coding practice progress." />
      {error && <p role="alert" className="text-red-800">{error}</p>}
      {!signedIn ? <p>Sign in to see your own stats.</p> : !stats && !error ? <p role="status">Loading your progress…</p> : null}
      {stats && <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard title="Problems solved" value={String(stats.solved)} description={"Out of " + stats.total + " tracked"} />
        <StatCard title="Easy" value={String(stats.easy)} description="Problems tracked" />
        <StatCard title="Medium" value={String(stats.medium)} description="Problems tracked" />
        <StatCard title="Hard" value={String(stats.hard)} description="Problems tracked" />
      </div>}
      <Link className="inline-block rounded-lg bg-blue-700 px-4 py-2 text-white" to="/practice">{signedIn ? "Open Practice" : "Sign in from Practice"}</Link>
    </section>
  );
}
