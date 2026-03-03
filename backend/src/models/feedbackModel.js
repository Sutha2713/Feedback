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
    type: String,  // Changed from ObjectId to String
    ref: "User"
  },
   facultyEmail: {  // ADD THIS - to store email explicitly
    type: String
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
  sentimentAnalysis: {
    overallRating: { type: Number },
    sentiment: { type: String },
    sentimentColor: { type: String },
    sentimentDescription: { type: String },
    suggestions: [{ type: String }],
    strengths: [{ type: String }],
    improvements: [{ type: String }],
    analyzedAt: { type: Date }
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

const Feedback = mongoose.model("Feedback", feedbackSchema);
export default Feedback;