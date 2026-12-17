import { Request, Response } from "express";
import prisma from "../config/prisma";

export async function healthCheck(_req: Request, res: Response) {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return res.json({ success: true, database: "Connected" });
  } catch {
    return res.status(503).json({ success: false, message: "Database unavailable" });
  }
}
