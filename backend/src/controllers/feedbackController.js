import Feedback from "../models/Feedback.js";
import { performSentimentAnalysis } from "../services/sentimentAnalysisService.js";
import {
  getCourseQuestions,
  getFacultyQuestions,
  getFacultyFeedbackQuestions
} from "../utils/questionBank.js";

// ------------------ SUBMIT FEEDBACK ------------------
export const submitFeedback = async (req, res) => {
  try {
    const {
      type,
      userId,
      courseCode,
      facultyEmail,
      feedback,
      comments,
      year,
      semester,
      academicYear
    } = req.body;

    if (!type || !userId || !courseCode || !feedback) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    console.log("📥 Received feedback submission:", req.body);

    const newFeedback = await Feedback.create({
      type,
      userId,
      courseCode,
      facultyEmail: facultyEmail || null,
      feedback,
      comments: comments || "",
      year,
      semester,
      academicYear
    });

    // Perform sentiment analysis
    try {
      const feedbackData = Object.fromEntries(newFeedback.feedback);

      let questions;
      if (type === "student_course") {
        questions = getCourseQuestions();
      } else if (type === "student_faculty") {
        questions = getFacultyQuestions();
      } else {
        questions = getFacultyFeedbackQuestions();
      }

      const analysis = await performSentimentAnalysis(feedbackData, questions);

      newFeedback.sentimentAnalysis = {
        overallRating: parseFloat(analysis.overallRating),
        sentiment: analysis.sentiment.sentiment,
        sentimentColor: analysis.sentiment.color,
        sentimentDescription: analysis.sentiment.description,
        suggestions: analysis.suggestions,
        strengths: analysis.detailedAnalysis?.strengths || [],
        improvements: analysis.detailedAnalysis?.improvements || [],
        analyzedAt: new Date()
      };

      await newFeedback.save();
      console.log("✅ Sentiment analysis completed");
    } catch (analysisError) {
      console.error("⚠️ Sentiment analysis failed:", analysisError);
    }

    res.status(201).json({
      message: "Feedback submitted successfully",
      feedback: newFeedback
    });
  } catch (error) {
    console.error("❌ Error submitting feedback:", error);
    res.status(500).json({ message: error.message });
  }
};

// ------------------ GET FEEDBACK BY USER ------------------
export const getFeedbackByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const feedbacks = await Feedback.find({ userId }).select('-__v').sort({ createdAt: -1 });
    res.json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ------------------ GET FEEDBACK BY COURSE ------------------
export const getFeedbackByCourse = async (req, res) => {
  try {
    const { courseCode } = req.params;
    const feedbacks = await Feedback.find({ courseCode }).select('-__v');
    res.json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ------------------ GET FEEDBACK BY FACULTY ------------------
export const getFeedbackByFaculty = async (req, res) => {
  try {
    const { facultyEmail } = req.params;
    const feedbacks = await Feedback.find({ facultyEmail }).select('-__v');
    res.json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ------------------ ADMIN REPORT ------------------
export const getAdminReport = async (req, res) => {
  try {
    const feedbacks = await Feedback.find();

    const studentCourse = feedbacks.filter(f => f.type === "student_course");
    const studentFaculty = feedbacks.filter(f => f.type === "student_faculty");
    const facultyFeedback = feedbacks.filter(f => f.type === "faculty");

    res.json({
      summary: {
        totalFeedbacks: feedbacks.length,
        studentCourseFeedbacks: studentCourse.length,
        studentFacultyFeedbacks: studentFaculty.length,
        facultyFeedbacks: facultyFeedback.length
      },
      feedbacks: {
        studentCourse,
        studentFaculty,
        faculty: facultyFeedback
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};