import { apiFetch } from "./api";

export function getProblems() {
  return apiFetch("/problems");
}

export function createProblem(data: unknown) {
  return apiFetch("/problems", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateProblem(id: string, data: unknown) {
  return apiFetch(`/problems/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function deleteProblem(id: string) {
  return apiFetch(`/problems/${id}`, {
    method: "DELETE",
  });
}