import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";
import { getDashboard } from "../services/dashboard.service";

export async function stats(
  req: AuthRequest,
  res: Response
) {
  const data = await getDashboard(req.userId!);
  res.json(data);
}