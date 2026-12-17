import { apiFetch } from "./api";

interface DashboardCounts {
  solved: number;
  total: number;
  easy: number;
  medium: number;
  hard: number;
}

export function getDashboard(signal?: AbortSignal) {
  return apiFetch<DashboardCounts>("/dashboard", { signal });
}
