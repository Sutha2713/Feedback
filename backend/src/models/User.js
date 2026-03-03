import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // added password
  role: { type: String, enum: ["student", "faculty", "admin"], required: true },
  year: { type: Number },        // only for students
  semester: { type: Number },    // only for students
  facultyId: { type: String }    // only for faculty
}, { timestamps: true });

const User = mongoose.model("User", userSchema);
export default User;
