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
  facultyEmail: {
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
    type: String,
    default: ""
  },
  year: {
    type: Number
  },
  semester: {
    type: Number
  },
  academicYear: {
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

feedbackSchema.index({ courseCode: 1, academicYear: 1, semester: 1 });
feedbackSchema.index({ facultyEmail: 1 });
feedbackSchema.index({ type: 1, year: 1, semester: 1 });

const Feedback = mongoose.model("Feedback", feedbackSchema);
export default Feedback;