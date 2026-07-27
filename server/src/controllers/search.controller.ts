import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";
import { globalSearch } from "../services/search.service";

export async function search(
  req: AuthRequest,
  res: Response
) {
  const rawQuery = req.query.q;
  const query =
    typeof rawQuery === "string" ? rawQuery : "";

  const rawLimit = req.query.limit;
  const parsedLimit =
    typeof rawLimit === "string"
      ? Number.parseInt(rawLimit, 10)
      : undefined;
  const limit =
    parsedLimit !== undefined &&
    Number.isFinite(parsedLimit)
      ? parsedLimit
      : undefined;

  try {
    const results = await globalSearch(
      req.userId!,
      query,
      limit
    );

    return res.json(results);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to search user content",
    });
  }
}
