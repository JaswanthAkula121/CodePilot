import { NextFunction, Request, Response } from "express";
import { verifyToken } from "../utils/jwt";

export interface AuthRequest extends Request {
  userId?: string;
}

export function authenticate(req: AuthRequest, res: Response, next: NextFunction) {
  const match = req.get("authorization")?.match(/^Bearer\s+(\S+)$/i);
  if (!match) return res.status(401).json({ message: "Sign in to continue." });

  try {
    const payload = verifyToken(match[1]);
    if (typeof payload === "string" || typeof payload.userId !== "string" || !payload.userId) {
      return res.status(401).json({ message: "Invalid session." });
    }
    req.userId = payload.userId;
    next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired session." });
  }
}
