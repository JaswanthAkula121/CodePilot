import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { authenticate } from "../middleware/auth.middleware";
import {
  create,
  getAll,
  getById,
  update,
  remove,
} from "../controllers/problem.controller";

const prisma = new PrismaClient();

const router = Router();

router.post("/", authenticate, create);
router.get("/", authenticate, getAll);
router.get("/:id", authenticate, getById);
router.delete("/:id", authenticate, remove);

export default router;
export async function deleteProblem(
  id: string,
  userId: string
) {
  return prisma.problem.deleteMany({
    where: {
      id,
      userId,
    },
  });
}