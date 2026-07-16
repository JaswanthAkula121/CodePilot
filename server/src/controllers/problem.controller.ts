import { Response } from "express";
import { updateProblem } from "../services/problem.service";
import { AuthRequest } from "../middleware/auth.middleware";
import { deleteProblem } from "../services/problem.service";
import {
  createProblem,
  getProblems,
  getProblemById,
} from "../services/problem.service";

export async function create(
  req: AuthRequest,
  res: Response
) {
  try {
    const problem = await createProblem(
      req.userId!,
      req.body
    );

    return res.status(201).json(problem);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to create problem",
    });
  }
}

export async function getAll(
  req: AuthRequest,
  res: Response
) {
  try {
    const problems = await getProblems(req.userId!);

    return res.json(problems);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch problems",
    });
  }
}

export async function getById(
  req: AuthRequest,
  res: Response
) {
  try {
    const idParam = Array.isArray(req.params.id)
      ? req.params.id[0]
      : req.params.id;

    if (!idParam) {
      return res.status(400).json({
        success: false,
        message: "Invalid problem id",
      });
    }

    const problem = await getProblemById(
      idParam,
      req.userId!
    );

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: "Problem not found",
      });
    }

    return res.json(problem);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
        success: false,
        message: "Failed to fetch problem",
    });
  }
}
export async function update(
  req: AuthRequest,
  res: Response
) {
  try {
    const idParam = Array.isArray(req.params.id)
      ? req.params.id[0]
      : req.params.id;

    if (!idParam) {
      return res.status(400).json({
        success: false,
        message: "Invalid problem id",
      });
    }

    const result = await updateProblem(
      idParam,
      req.userId!,
      req.body
    );

    if (result.count === 0) {
      return res.status(404).json({
        success: false,
        message: "Problem not found",
      });
    }

    return res.json({
      success: true,
      message: "Problem updated",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to update problem",
    });
  }
}
export async function remove(
  req: AuthRequest,
  res: Response
) {
  try {
    const idParam = Array.isArray(req.params.id)
      ? req.params.id[0]
      : req.params.id;

    if (!idParam) {
      return res.status(400).json({
        success: false,
        message: "Invalid problem id",
      });
    }

    const result = await deleteProblem(
      idParam,
      req.userId!
    );

    if (result.count === 0) {
      return res.status(404).json({
        success: false,
        message: "Problem not found",
      });
    }

    return res.json({
      success: true,
      message: "Problem deleted",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete problem",
    });
  }
}