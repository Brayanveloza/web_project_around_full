import { Router } from "express";
import {
  getUsers,
  getUserById,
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

export default router;