import { NextFunction, Request, Response } from "express";
import { verifyToken } from "../utils/jwt";

export interface AuthRequest extends Request {
  userId?: string;
}

export function authenticate(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      success: false,
      message: "Authorization token missing",
    });
  }

  const token = authHeader.split(" ")[1];
  console.log("Auth Header:", authHeader);
console.log("Token:", token);

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Invalid authorization header",
    });
  }

  try {
    const payload = verifyToken(token) as { userId: string };

    req.userId = payload.userId;

    next();
  } catch (error) {
  console.error("JWT ERROR:", error);

  return res.status(401).json({
    success: false,
    message: "Invalid or expired token",
  });
}
}