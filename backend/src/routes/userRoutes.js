import express from "express";
import { createUser, loginUser, getUsers, getUserById } from "../controllers/userController.js";
import { protect } from '../middleware/authMiddleware.js';
const router = express.Router();
router.get('/', protect, getUsers);
router.post("/create", createUser);
router.post("/login", loginUser);
router.get("/", getUsers);
router.get("/:id", getUserById);

export default router;
