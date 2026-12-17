import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";
import { createProblem, deleteProblem, getProblemById, getProblems, updateProblem } from "../services/problem.service";

const statuses = ["Todo", "Attempted", "Solved"];
const difficulties = ["Easy", "Medium", "Hard"];

export async function create(req: AuthRequest, res: Response) {
  const { title, platform, difficulty, status = "Todo", tags = [], notes } = req.body ?? {};
  if (typeof title !== "string" || !title.trim() || title.length > 160 ||
      typeof platform !== "string" || !platform.trim() || platform.length > 80 ||
      !difficulties.includes(difficulty) || !statuses.includes(status) ||
      !Array.isArray(tags) || tags.length > 20 ||
      !tags.every((tag: unknown) => typeof tag === "string" && tag.length <= 60) ||
      (notes !== undefined && (typeof notes !== "string" || notes.length > 5000))) {
    return res.status(400).json({ message: "Enter a valid title, platform, and difficulty." });
  }
  const problem = await createProblem(req.userId!, {
    title: title.trim(), platform: platform.trim(), difficulty, status,
    tags: [...new Set(tags.map((tag: string) => tag.trim()).filter(Boolean))], notes,
  });
  return res.status(201).json(problem);
}

export async function getAll(req: AuthRequest, res: Response) {
  return res.json(await getProblems(req.userId!));
}

function getId(req: AuthRequest) {
  return typeof req.params.id === "string" ? req.params.id : "";
}

export async function getById(req: AuthRequest, res: Response) {
  const problem = await getProblemById(getId(req), req.userId!);
  return problem ? res.json(problem) : res.status(404).json({ message: "Problem not found." });
}

export async function update(req: AuthRequest, res: Response) {
  const { status } = req.body ?? {};
  if (!statuses.includes(status)) {
    return res.status(400).json({ message: "Choose Todo, Attempted, or Solved." });
  }
  const result = await updateProblem(getId(req), req.userId!, { status });
  return result.count
    ? res.json({ success: true, status })
    : res.status(404).json({ message: "Problem not found." });
}

export async function remove(req: AuthRequest, res: Response) {
  const result = await deleteProblem(getId(req), req.userId!);
  return result.count ? res.status(204).end() : res.status(404).json({ message: "Problem not found." });
}
