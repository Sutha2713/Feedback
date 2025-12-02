import express from "express";
import { submitFeedback, getFeedbackByUser, getAdminReport } from "../controllers/feedbackController.js";

const router = express.Router();

router.post("/submit", submitFeedback);
router.get("/user/:userId", getFeedbackByUser);
router.get("/admin/report", getAdminReport);

export default router;
