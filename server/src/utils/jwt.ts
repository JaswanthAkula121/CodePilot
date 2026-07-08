import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "codepilot-secret";

export function generateToken(userId: string) {
  return jwt.sign(
    {
      userId,
    },
    JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
}