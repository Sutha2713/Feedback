import Feedback from "../models/Feedback.js";
import {
  getCourseQuestions,
  getFacultyQuestions,
  getFacultyFeedbackQuestions,
  getCourseQuestionGroups,
  getFacultyQuestionGroups,
  getFacultyFeedbackGroups
} from "../Utils/questionBank.js";

// Helper: build question stats from feedback array
const buildQuestionStats = (feedbacks, questions) => {
  const questionStats = {};

  questions.forEach((_, idx) => {
    questionStats[idx] = {
      question: questions[idx],
      ratings: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
      total: 0,
      sum: 0
    };
  });

  feedbacks.forEach(fb => {
    const feedbackData = fb.feedback instanceof Map
      ? Object.fromEntries(fb.feedback)
      : fb.feedback;

    Object.keys(feedbackData).forEach(key => {
      const idx = parseInt(key);
      const value = feedbackData[key];
      if (questionStats[idx]) {
        questionStats[idx].ratings[value] = (questionStats[idx].ratings[value] || 0) + 1;
        questionStats[idx].sum += value;
        questionStats[idx].total++;
      }
    });
  });

  const averages = {};
  Object.keys(questionStats).forEach(idx => {
    const stat = questionStats[idx];
    averages[idx] = stat.total > 0 ? (stat.sum / stat.total).toFixed(2) : "0.00";
  });

  return { questionStats, averages };
};

// Helper: aggregate sentiment from multiple feedbacks
const aggregateSentiment = (feedbacks) => {
  const allSuggestions = new Set();
  const allStrengths = new Set();
  const allImprovements = new Set();
  let sentimentScores = [];

  feedbacks.forEach(fb => {
    if (fb.sentimentAnalysis) {
      if (fb.sentimentAnalysis.overallRating) {
        sentimentScores.push(fb.sentimentAnalysis.overallRating);
      }
      (fb.sentimentAnalysis.suggestions || []).forEach(s => allSuggestions.add(s));
      (fb.sentimentAnalysis.strengths || []).forEach(s => allStrengths.add(s));
      (fb.sentimentAnalysis.improvements || []).forEach(s => allImprovements.add(s));
    }
  });

  if (sentimentScores.length === 0) return null;

  const avgScore = sentimentScores.reduce((a, b) => a + b, 0) / sentimentScores.length;

  let sentiment, color, description;
  if (avgScore >= 4.5) {
    sentiment = 'Very Positive'; color = '#4caf50'; description = 'Excellent performance with high satisfaction';
  } else if (avgScore >= 3.5) {
    sentiment = 'Positive'; color = '#8bc34a'; description = 'Good performance with room for minor improvements';
  } else if (avgScore >= 2.5) {
    sentiment = 'Neutral'; color = '#ffc107'; description = 'Satisfactory performance but needs attention';
  } else if (avgScore >= 1.5) {
    sentiment = 'Negative'; color = '#ff9800'; description = 'Below expectations, requires significant improvement';
  } else {
    sentiment = 'Very Negative'; color = '#f44336'; description = 'Poor performance, immediate action required';
  }

  return {
    overallRating: avgScore.toFixed(2),
    sentiment,
    sentimentColor: color,
    sentimentDescription: description,
    suggestions: [...allSuggestions].slice(0, 5),
    strengths: [...allStrengths].slice(0, 3),
    improvements: [...allImprovements].slice(0, 5)
  };
};

// ------------------ GET ACADEMIC YEARS ------------------
export const getAcademicYears = async (req, res) => {
  try {
    const years = await Feedback.distinct('academicYear');
    const filtered = years.filter(Boolean).sort().reverse();
    // Provide defaults if none found
    if (filtered.length === 0) {
      return res.json({ academicYears: ['2024-2025', '2023-2024', '2022-2023'] });
    }
    res.json({ academicYears: filtered });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ------------------ STUDENT COURSE REPORT ------------------
export const getStudentCourseReport = async (req, res) => {
  try {
    const { academicYear, year, semester } = req.query;

    console.log("📊 Student course report query:", { academicYear, year, semester });

    const query = { type: "student_course" };
    if (academicYear) query.academicYear = academicYear;
    if (year) query.year = parseInt(year);
    if (semester) query.semester = parseInt(semester);

    const feedbacks = await Feedback.find(query).populate('userId', 'name');

    if (feedbacks.length === 0) {
      return res.status(404).json({ message: "No feedback found for the selected criteria" });
    }

    // Group by course
    const courseGroups = {};
    feedbacks.forEach(fb => {
      if (!courseGroups[fb.courseCode]) courseGroups[fb.courseCode] = [];
      courseGroups[fb.courseCode].push(fb);
    });

    const questions = getCourseQuestions();
    const questionGroups = getCourseQuestionGroups();

    const reports = Object.keys(courseGroups).map(courseCode => {
      const courseFeedbacks = courseGroups[courseCode];
      const { questionStats, averages } = buildQuestionStats(courseFeedbacks, questions);

      const overallValues = Object.values(averages).map(v => parseFloat(v));
      const overallAverage = overallValues.reduce((a, b) => a + b, 0) / overallValues.length;

      const aggregated = aggregateSentiment(courseFeedbacks);

      return {
        courseCode,
        academicYear,
        year: parseInt(year),
        semester: parseInt(semester),
        totalResponses: courseFeedbacks.length,
        questionStats,
        averages,
        overallAverage: overallAverage.toFixed(2),
        sentiment: aggregated,
        questions,
        questionGroups
      };
    });

    res.json({ reports });
  } catch (error) {
    console.error("❌ Error generating student course report:", error);
    res.status(500).json({ message: error.message });
  }
};

// ------------------ STUDENT FACULTY REPORT ------------------
export const getStudentFacultyReport = async (req, res) => {
  try {
    const { academicYear, year, semester, facultyEmail } = req.query;

    console.log("📊 Student faculty report query:", { academicYear, year, semester, facultyEmail });

    const query = { type: "student_faculty" };
    if (academicYear) query.academicYear = academicYear;
    if (year) query.year = parseInt(year);
    if (semester) query.semester = parseInt(semester);
    if (facultyEmail) query.facultyEmail = facultyEmail;

    const feedbacks = await Feedback.find(query).populate('userId', 'name');

    if (feedbacks.length === 0) {
      return res.status(404).json({ message: "No feedback found for the selected criteria" });
    }

    // Group by facultyEmail
    const facultyGroups = {};
    feedbacks.forEach(fb => {
      const key = fb.facultyEmail || "unknown";
      if (!facultyGroups[key]) facultyGroups[key] = [];
      facultyGroups[key].push(fb);
    });

    const questions = getFacultyQuestions();
    const questionGroups = getFacultyQuestionGroups();

    const reports = Object.keys(facultyGroups).map(fEmail => {
      const fFeedbacks = facultyGroups[fEmail];
      const { questionStats, averages } = buildQuestionStats(fFeedbacks, questions);

      const overallValues = Object.values(averages).map(v => parseFloat(v));
      const overallAverage = overallValues.reduce((a, b) => a + b, 0) / overallValues.length;

      const aggregated = aggregateSentiment(fFeedbacks);

      // Get course codes taught by this faculty
      const courseCodes = [...new Set(fFeedbacks.map(fb => fb.courseCode))];

      return {
        facultyEmail: fEmail,
        courseCodes,
        academicYear,
        year: parseInt(year),
        semester: parseInt(semester),
        totalResponses: fFeedbacks.length,
        questionStats,
        averages,
        overallAverage: overallAverage.toFixed(2),
        sentiment: aggregated,
        questions,
        questionGroups
      };
    });

    res.json({ reports });
  } catch (error) {
    console.error("❌ Error generating student faculty report:", error);
    res.status(500).json({ message: error.message });
  }
};

// ------------------ FACULTY FEEDBACK REPORT ------------------
export const getFacultyFeedbackReport = async (req, res) => {
  try {
    const { academicYear, year, semester } = req.query;

    console.log("📊 Faculty feedback report query:", { academicYear, year, semester });

    const query = { type: "faculty" };
    if (academicYear) query.academicYear = academicYear;
    if (year) query.year = parseInt(year);
    if (semester) query.semester = parseInt(semester);

    const feedbacks = await Feedback.find(query);

    if (feedbacks.length === 0) {
      return res.status(404).json({ message: "No feedback found for the selected criteria" });
    }

    // Group by course
    const courseGroups = {};
    feedbacks.forEach(fb => {
      if (!courseGroups[fb.courseCode]) courseGroups[fb.courseCode] = [];
      courseGroups[fb.courseCode].push(fb);
    });

    const questions = getFacultyFeedbackQuestions();
    const questionGroups = getFacultyFeedbackGroups();

    const reports = Object.keys(courseGroups).map(courseCode => {
      const courseFeedbacks = courseGroups[courseCode];
      const { questionStats, averages } = buildQuestionStats(courseFeedbacks, questions);

      const overallValues = Object.values(averages).map(v => parseFloat(v));
      const overallAverage = overallValues.reduce((a, b) => a + b, 0) / overallValues.length;

      const aggregated = aggregateSentiment(courseFeedbacks);

      const comments = courseFeedbacks
        .map(fb => fb.comments)
        .filter(c => c && c.trim().length > 0);

      return {
        courseCode,
        academicYear,
        year: parseInt(year),
        semester: parseInt(semester),
        totalResponses: courseFeedbacks.length,
        questionStats,
        averages,
        overallAverage: overallAverage.toFixed(2),
        sentiment: aggregated,
        comments,
        questions,
        questionGroups
      };
    });

    res.json({ reports });
  } catch (error) {
    console.error("❌ Error generating faculty feedback report:", error);
    res.status(500).json({ message: error.message });
  }
};

// ------------------ GET FACULTY LIST WITH FEEDBACK ------------------
export const getFacultyWithFeedback = async (req, res) => {
  try {
    const { academicYear } = req.query;

    const query = { type: "student_faculty" };
    if (academicYear) query.academicYear = academicYear;

    const emails = await Feedback.distinct('facultyEmail', query);
    res.json({ facultyEmails: emails.filter(Boolean) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};