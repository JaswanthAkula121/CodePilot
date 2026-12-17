import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import PageHeader from "../components/ui/PageHeader";
import PracticeToolbar from "../components/ui/PracticeToolbar";
import PracticeTable from "../components/ui/PracticeTable";
import { ApiError, clearToken, readToken, storeToken } from "../services/api";
import { login, register } from "../services/auth";
import { createProblem, getProblems, updateProblem } from "../services/problem";
import type { Difficulty, SavedProblem, PracticeStatus } from "../services/problem";

const inputClass = "rounded-lg border border-slate-300 px-3 py-2";
const buttonClass = "rounded-lg bg-blue-700 px-4 py-2 text-white disabled:opacity-50";

export default function Practice() {
  const [token, setToken] = useState(readToken);
  const [registering, setRegistering] = useState(false);
  const [problems, setProblems] = useState<SavedProblem[]>([]);
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("All");
  const [loading, setLoading] = useState(Boolean(token));
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [revision, setRevision] = useState(0);

  function signOut(message = "") {
    clearToken();
    setToken(null);
    setProblems([]);
    setSearch("");
    setDifficulty("All");
    setError(message);
  }

  function handleError(error: unknown) {
    if (error instanceof ApiError && error.status === 401) {
      signOut("Your session expired. Sign in again.");
    } else {
      setError(error instanceof Error ? error.message : "Something went wrong.");
    }
  }

  useEffect(() => {
    if (!token) return;
    const controller = new AbortController();
    getProblems(controller.signal).then((rows) => {
      if (!controller.signal.aborted) setProblems(rows);
    }).catch((error: unknown) => {
      if (controller.signal.aborted) return;
      if (error instanceof ApiError && error.status === 401) {
        clearToken();
        setToken(null);
        setProblems([]);
        setError("Your session expired. Sign in again.");
      } else {
        setError(error instanceof Error ? error.message : "Couldn’t load your problems.");
      }
    }).finally(() => {
      if (!controller.signal.aborted) setLoading(false);
    });
    return () => controller.abort();
  }, [token, revision]);

  async function authenticate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email"));
    const password = String(data.get("password"));
    setError("");
    setPending(true);
    try {
      const account = registering
        ? await register(String(data.get("name")), email, password)
        : await login(email, password);
      storeToken(account.token);
      form.reset();
      setLoading(true);
      setToken(account.token);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Couldn’t sign in.");
    } finally {
      setPending(false);
    }
  }

  async function addProblem(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setPending(true);
    setError("");
    try {
      const saved = await createProblem({
        title: String(data.get("title")),
        platform: String(data.get("platform")),
        difficulty: String(data.get("difficulty")) as Difficulty,
        tags: String(data.get("tags") || "").split(",").map((tag) => tag.trim()).filter(Boolean),
      });
      setProblems((current) => [saved, ...current]);
      setSearch("");
      setDifficulty("All");
      form.reset();
    } catch (error) {
      handleError(error);
    } finally {
      setPending(false);
    }
  }

  async function changeStatus(id: string, status: PracticeStatus) {
    setPending(true);
    setError("");
    try {
      const saved = await updateProblem(id, status);
      setProblems((current) => current.map((row) => row.id === id ? { ...row, status: saved.status } : row));
    } catch (error) {
      handleError(error);
    } finally {
      setPending(false);
    }
  }

  const filtered = problems.filter((row) =>
    (difficulty === "All" || row.difficulty.toLowerCase() === difficulty.toLowerCase()) &&
    [row.title, row.platform, ...row.tags].some((text) => text.toLowerCase().includes(search.trim().toLowerCase())),
  );

  return (
    <section className="space-y-6">
      <PageHeader title="Practice" subtitle="Track your coding problems and pick up where you left off." />
      {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-red-800">{error}</p>}
      {!token ? (
        <form onSubmit={authenticate} className="grid max-w-md gap-3 rounded-xl border bg-white p-5">
          <h2 className="text-xl font-semibold">{registering ? "Create an account" : "Sign in"}</h2>
          {registering && <label className="grid gap-1">Name<input name="name" required maxLength={80} autoComplete="name" className={inputClass} /></label>}
          <label className="grid gap-1">Email<input name="email" required type="email" autoComplete="email" className={inputClass} /></label>
          <label className="grid gap-1">Password<input name="password" required type="password" minLength={registering ? 8 : undefined}
            autoComplete={registering ? "new-password" : "current-password"} className={inputClass} /></label>
          <button className={buttonClass} disabled={pending}>{registering ? "Create account" : "Sign in"}</button>
          <button type="button" disabled={pending} className="text-blue-700" onClick={() => {
            setRegistering(!registering); setError("");
          }}>{registering ? "Already have an account? Sign in" : "New to CodePilot? Create an account"}</button>
        </form>
      ) : (
        <>
          <button type="button" disabled={pending} className="text-blue-700" onClick={() => signOut()}>Sign out</button>
          <form onSubmit={addProblem} className="grid gap-3 rounded-xl border bg-white p-5 sm:grid-cols-2">
            <h2 className="text-xl font-semibold sm:col-span-2">Add a problem</h2>
            <label className="grid gap-1">Title<input name="title" required maxLength={160} className={inputClass} /></label>
            <label className="grid gap-1">Platform<input name="platform" required maxLength={80} placeholder="e.g. LeetCode" className={inputClass} /></label>
            <label className="grid gap-1">Difficulty<select name="difficulty" className={inputClass}><option>Easy</option><option>Medium</option><option>Hard</option></select></label>
            <label className="grid gap-1">Tags (optional)<input name="tags" placeholder="arrays, two pointers" className={inputClass} /></label>
            <button className={buttonClass} disabled={pending || loading}>Add problem</button>
          </form>
          <PracticeToolbar search={search} setSearch={setSearch} difficulty={difficulty} setDifficulty={setDifficulty} />
          {loading ? <p role="status">Loading your problems…</p>
            : <PracticeTable problems={filtered} pending={pending} onStatus={changeStatus} />}
          {error && !loading && <button type="button" className="text-blue-700" disabled={pending} onClick={() => {
            setError(""); setLoading(true); setRevision((value) => value + 1);
          }}>Reload problems</button>}
        </>
      )}
    </section>
  );
}
