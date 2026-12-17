import { apiFetch } from "./api";

export type Difficulty = "Easy" | "Medium" | "Hard";
export type PracticeStatus = "Todo" | "Attempted" | "Solved";

export interface ProblemInput {
  title: string;
  platform: string;
  difficulty: Difficulty;
  tags: string[];
}

export interface SavedProblem extends ProblemInput {
  id: string;
  status: string;
}

export function getProblems(signal?: AbortSignal) {
  return apiFetch<SavedProblem[]>("/problems", { signal });
}

export function createProblem(data: ProblemInput) {
  return apiFetch<SavedProblem>("/problems", { method: "POST", body: JSON.stringify(data) });
}

export function updateProblem(id: string, status: PracticeStatus) {
  return apiFetch<{ status: PracticeStatus }>("/problems/" + encodeURIComponent(id), {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}
