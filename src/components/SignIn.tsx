import { FormEvent, useState } from 'react';
import { db } from '@/storage/db';
import { Button } from '@/components/ui/button';
import { verifyUser } from '@/api/leetcode';
import { trackUserSignedIn } from '@/utils/analytics';
import { useToast } from './ui/toast';

const DEMO_USERNAME = import.meta.env.VITE_DEMO_USERNAME;

function InfoBox({ className }: { className?: string }) {
  return (
    <div
      className={`w-full rounded-xl border border-border bg-muted/60 p-4 text-sm text-muted-foreground ${className}`}
    >
      <p>
        <span className="font-semibold text-foreground">Local Storage Notice</span>
      </p>

      <p className="mt-2">
        CodePilot currently stores your progress locally in your browser. This allows you to use
        the application without creating an account.
      </p>

      <p className="mt-2">
        Clearing your browser data will remove your saved progress. Cloud synchronization will be
        introduced in a future update.
      </p>
    </div>
  );
}

export default function SignIn() {
  const toast = useToast();

  const [username, setUsername] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    if (saving) return;

    e.preventDefault();

    const trimmed = username.trim();

    if (!trimmed) return;

    setSaving(true);

    try {
      try {
        const res = await verifyUser(trimmed);

        if (!res.exists || !res.username) {
          setSaving(false);

          toast('User not found. Please check your username and try again.', 'error');

          return;
        }

        await db.setUsername(res.username);
      } catch (err) {
        console.error('[SignIn] an error occurred while verifying user', err);

        setSaving(false);

        toast('An unexpected error occurred. Please try again later.', 'error');

        return;
      }

      trackUserSignedIn(false);

      window.location.reload();
    } catch (err) {
      console.error('[SignIn] failed to save username', err);

      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="w-full max-w-md space-y-6">
        <InfoBox />

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border bg-card p-8 shadow-lg space-y-6"
        >
          <div className="text-center space-y-3">
            <h1 className="text-4xl font-bold tracking-tight">CodePilot</h1>

            <p className="text-muted-foreground">
              Master your coding interview journey.
            </p>

            <div className="text-sm text-muted-foreground space-y-1 pt-2">
              <p>📊 Track your progress</p>
              <p>🗺️ Follow structured roadmaps</p>
              <p>🎯 Achieve your learning goals</p>
              <p>🤖 AI-powered guidance (Coming Soon)</p>
            </div>
          </div>

          <div className="space-y-3">
            <label htmlFor="username" className="block text-sm font-medium">
              LeetCode Username
            </label>

            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-lg border bg-background px-4 py-3 outline-none transition focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your LeetCode username"
              autoComplete="username"
              autoFocus
              disabled={saving}
            />

            <Button
              type="submit"
              className="w-full"
              disabled={saving || username.trim() === ''}
            >
              {saving ? 'Verifying Account...' : 'Continue'}
            </Button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>

            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">
                or
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={async () => {
                setSaving(true);

                await db.setUsername(DEMO_USERNAME);

                trackUserSignedIn(true);

                setSaving(false);

                window.location.reload();
              }}
            >
              Explore Demo
            </Button>

            <p className="text-center text-xs text-muted-foreground">
              No account required to explore the platform.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}