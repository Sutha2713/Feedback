import express from "express";
import { 
  getCoursesByYearSemester, 
  getCoursesByFaculty,
  createCourse,
  getAllCourses 
} from "../controllers/courseController.js";

const router = express.Router();

router.get("/", getAllCourses);
router.get("/student", getCoursesByYearSemester);
router.get("/faculty/:facultyId", getCoursesByFaculty);
router.post("/create", createCourse);

export default router;