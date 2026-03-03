import Course from "../models/Course.js";
import User from "../models/User.js";

export const createCourse = async (req, res) => {
  try {
    const { code, name, year, semester, facultyId, faculty } = req.body;
    
    const existingCourse = await Course.findOne({ code });
    if (existingCourse) {
      return res.status(400).json({ message: "Course already exists" });
    }

    const newCourse = await Course.create({
      code, name, year, semester, facultyId, faculty
    });
    
    res.status(201).json({ message: "Course created", course: newCourse });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCoursesByYearSemester = async (req, res) => {
  try {
    const { year, semester } = req.query;
    
    if (!year || !semester) {
      return res.status(400).json({ message: "Year and semester required" });
    }

    const courses = await Course.find({ 
      year: Number(year), 
      semester: Number(semester) 
    }).select('-__v');
    
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCoursesByFaculty = async (req, res) => {
  try {
    const { facultyId } = req.params;
    
    const courses = await Course.find({ facultyId }).select('-__v');
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find().select('-__v');
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
