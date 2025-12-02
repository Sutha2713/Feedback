import mongoose from "mongoose";
import Feedback from "../models/Feedback.js";

// Submit feedback
export const submitFeedback = async (req, res) => {
  try {
    const { type, userId, courseCode, facultyId, feedback, comments } = req.body;

    const userObjectId = new mongoose.Types.ObjectId(userId);
    const facultyObjectId = facultyId ? new mongoose.Types.ObjectId(facultyId) : undefined;

    const newFeedback = await Feedback.create({
      type,
      userId: userObjectId,
      courseCode,
      facultyId: facultyObjectId,
      feedback,
      comments
    });

    res.status(201).json({ message: "Feedback submitted", feedback: newFeedback });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// Get feedback by user
export const getFeedbackByCourse = async (req, res) => {
  try {
    const { courseCode } = req.params;
    const feedbacks = await Feedback.find({ courseCode });
    res.json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const getFeedbackByFaculty = async (req, res) => {
  try {
    const { facultyId } = req.params;
    const feedbacks = await Feedback.find({ 
      facultyId: new mongoose.Types.ObjectId(facultyId) 
    });
    res.json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// Admin report
export const getAdminReport = async (req, res) => {
  try {
    const feedbacks = await Feedback.find();

    const studentCourse = feedbacks.filter(f => f.type === "student_course");
    const studentFaculty = feedbacks.filter(f => f.type === "student_faculty");
    const facultyFeedback = feedbacks.filter(f => f.type === "faculty");

    const calculateAverage = (arr) => {
      if (!arr.length) return {};
      const avg = {};
      arr.forEach(fb => {
        for (let [key, value] of fb.feedback) {
          if (!avg[key]) avg[key] = 0;
          avg[key] += value;
        }
      });
      for (let key in avg) {
        avg[key] = avg[key] / arr.length;
      }
      return avg;
    };

    const studentCourseAvg = calculateAverage(studentCourse);
    const studentFacultyAvg = calculateAverage(studentFaculty);
    const facultyAvg = calculateAverage(facultyFeedback);

    const getImprovementAreas = (avgObj) => {
      return Object.keys(avgObj).filter(q => avgObj[q] < 3);
    };

    res.json({
      studentCourseAvg,
      studentFacultyAvg,
      facultyAvg,
      studentCourseImprovements: getImprovementAreas(studentCourseAvg),
      studentFacultyImprovements: getImprovementAreas(studentFacultyAvg),
      facultyImprovements: getImprovementAreas(facultyAvg)
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
