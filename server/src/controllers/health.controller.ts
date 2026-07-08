import { Request, Response } from "express";
import { db } from "../config/db";

export async function healthCheck(
  _req: Request,
  res: Response
) {
  try {
    const result = await db.query("SELECT NOW()");

    res.status(200).json({
      success: true,
      message: "CodePilot API is healthy",
      database: "Connected",
      timestamp: result.rows[0].now,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
}