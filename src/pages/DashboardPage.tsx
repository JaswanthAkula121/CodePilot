import DashboardLayout from '@/layouts/DashboardLayout';

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">

        <div>
          <h1 className="text-4xl font-bold">
            Welcome Back 👋
          </h1>

          <p className="text-muted-foreground mt-2">
            Continue your coding interview preparation.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">

          <div className="rounded-xl border p-6">
            <h2 className="font-semibold">
              Today's Goal
            </h2>

            <p className="text-3xl font-bold mt-4">
              5 Problems
            </p>
          </div>

          <div className="rounded-xl border p-6">
            <h2 className="font-semibold">
              Current Streak
            </h2>

            <p className="text-3xl font-bold mt-4">
              🔥 12 Days
            </p>
          </div>

          <div className="rounded-xl border p-6">
            <h2 className="font-semibold">
              Weekly Progress
            </h2>

            <p className="text-3xl font-bold mt-4">
              18 / 25
            </p>
          </div>

        </div>

      </div>
    </DashboardLayout>
  );
}