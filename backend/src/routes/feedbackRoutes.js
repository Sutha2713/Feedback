import express from "express";
import { 
  submitFeedback, 
  getFeedbackByUser, 
  getFeedbackByCourse,
  getFeedbackByFaculty,
  getAdminReport 
} from "../controllers/feedbackController.js";

const router = express.Router();

router.post("/submit", submitFeedback);
router.get("/user/:userId", getFeedbackByUser);
router.get("/course/:courseCode", getFeedbackByCourse);
router.get("/faculty/:facultyId", getFeedbackByFaculty);
router.get("/admin/report", getAdminReport);

export default router;