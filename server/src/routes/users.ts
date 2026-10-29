import { Router } from "express";
import {
  getUsers,
  getUserById,
  createUser,
  getCurrentUser,
  updateProfile,
  updateAvatar,
} from "../controllers/users.js";

const router = Router();

router.get("/", getUsers);
router.get("/me", getCurrentUser);
router.patch("/me", updateProfile);
router.patch("/me/avatar", updateAvatar);
router.get("/:id", getUserById);
router.post("/", createUser);

export default router;