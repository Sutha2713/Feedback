import express from "express";
import {
  getAcademicYears,
  getStudentCourseReport,
  getStudentFacultyReport,
  getFacultyFeedbackReport,
  getFacultyWithFeedback
} from "../controllers/reportController.js";

const router = express.Router();

router.get("/academic-years", getAcademicYears);
router.get("/student-course", getStudentCourseReport);
router.get("/student-faculty", getStudentFacultyReport);
router.get("/faculty-feedback", getFacultyFeedbackReport);
router.get("/faculty-list", getFacultyWithFeedback);

export default router;