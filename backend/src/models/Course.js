import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  year: { type: Number, required: true },
  semester: { type: Number, required: true },
  facultyId: { type: String, required: true },
  faculty: { type: String, required: true }
}, { timestamps: true });

const Course = mongoose.model("Course", courseSchema);
export default Course;
