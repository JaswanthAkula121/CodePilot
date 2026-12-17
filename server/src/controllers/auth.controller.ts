import { Request, Response } from "express";
import { AccountError, registerUser, loginUser } from "../services/auth.service";
import prisma from "../config/prisma";
import { AuthRequest } from "../middleware/auth.middleware";

function validEmail(email: unknown): email is string {
  return typeof email === "string" && email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export async function register(req: Request, res: Response) {
  const { name, email, password } = req.body ?? {};
  if (typeof name !== "string" || !name.trim() || name.length > 80 ||
      !validEmail(email) || typeof password !== "string" ||
      password.length < 8 || Buffer.byteLength(password, "utf8") > 72) {
    return res.status(400).json({ message: "Enter a name, valid email, and password of at least 8 characters and at most 72 bytes." });
  }
  try {
    return res.status(201).json(await registerUser({ name: name.trim(), email: email.trim(), password }));
  } catch (error) {
    if (error instanceof AccountError || (typeof error === "object" && error && "code" in error && error.code === "P2002")) {
      return res.status(409).json({ message: "An account with this email already exists." });
    }
    throw error;
  }
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body ?? {};
  if (!validEmail(email) || typeof password !== "string" || !password || Buffer.byteLength(password, "utf8") > 72) {
    return res.status(400).json({ message: "Enter a valid email and password." });
  }
  try {
    return res.json(await loginUser({ email: email.trim(), password }));
  } catch (error) {
    if (error instanceof AccountError) return res.status(401).json({ message: error.message });
    throw error;
  }
}

export async function me(req: AuthRequest, res: Response) {
  const user = await prisma.user.findUnique({
    where: { id: req.userId },
    select: { id: true, name: true, email: true, createdAt: true },
  });
  return user ? res.json(user) : res.status(404).json({ message: "Account not found." });
}
