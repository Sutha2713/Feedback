import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ["student_course", "student_faculty", "faculty"],
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  facultyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  courseCode: {
    type: String,
    required: true
  },
  feedback: {
    type: Map,
    of: Number,
    required: true
  },
  comments: {
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Feedback = mongoose.model("Feedback", feedbackSchema);
export default Feedback;
