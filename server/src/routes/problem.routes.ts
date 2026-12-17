import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware";
import { create, getAll, getById, update, remove } from "../controllers/problem.controller";

const router = Router();
router.use(authenticate);
router.post("/", create);
router.get("/", getAll);
router.get("/:id", getById);
router.patch("/:id", update);
router.delete("/:id", remove);

export default router;
