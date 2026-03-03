import mongoose from "mongoose";

const FacultyFeedbackSchema = new mongoose.Schema({
  facultyId: String,
  courseId: String,
  curriculum: String,
  syllabus: String,
  resources: String,
  outcomes: String,
  createdAt: { type: Date, default: Date.now }
});

const FacultyFeedback = mongoose.model("FacultyFeedback", FacultyFeedbackSchema);

export default FacultyFeedback;
