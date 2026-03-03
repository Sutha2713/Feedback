import mongoose from "mongoose";

const StudentFeedbackSchema = new mongoose.Schema({
  studentId: String,
  facultyId: String,
  courseId: String,
  rating: Number,
  comments: String,
  createdAt: { type: Date, default: Date.now }
});

const StudentFeedback = mongoose.model("StudentFeedback", StudentFeedbackSchema);

export default StudentFeedback;
