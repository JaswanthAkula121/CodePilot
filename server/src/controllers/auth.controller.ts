import { Request, Response } from "express";
import { registerUser } from "../services/auth.service";

export async function register(
  req: Request,
  res: Response
) {
  try {
    const result = await registerUser(req.body);

    res.status(201).json(result);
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