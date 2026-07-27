import { apiFetch } from "./api";

export interface SearchProblemResult {
  id: string;
  title: string;
  difficulty: string;
  status: string;
}

export interface SearchNoteResult {
  id: string;
  title: string;
  preview: string;
}

export interface SearchGoalResult {
  id: string;
  title: string;
  completed: boolean;
}

export interface SearchRoadmapResult {
  id: string;
  title: string;
  progress: number;
}

export interface GlobalSearchResponse {
  problems: SearchProblemResult[];
  notes: SearchNoteResult[];
  goals: SearchGoalResult[];
  roadmaps: SearchRoadmapResult[];
}

export function searchAll(
  query: string,
  limit = 5
): Promise<GlobalSearchResponse> {
  const params = new URLSearchParams({
    q: query,
    limit: String(limit),
  });

  return apiFetch(`/search?${params.toString()}`);
}
