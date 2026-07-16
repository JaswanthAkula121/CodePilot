import { Request, Response } from "express";
import { registerUser, loginUser } from "../services/auth.service";
import prisma from "../config/prisma";
import { AuthRequest } from "../middleware/auth.middleware";
export async function register(
  req: Request,
  res: Response
) {
  try {
    const result = await registerUser(req.body);

    return res.status(201).json(result);
  } catch (error) {
    if (error instanceof Error) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
}

export async function login(
  req: Request,
  res: Response
) {
  try {
    const result = await loginUser(req.body);

    return res.status(200).json(result);
  } catch (error) {
    if (error instanceof Error) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
}
export async function me(
  req: AuthRequest,
  res: Response
) {
  try {
    const user = await prisma.user.findUnique({
      where: {
        id: req.userId,
      },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
      },
    });

    return res.json(user);
  } catch {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
}