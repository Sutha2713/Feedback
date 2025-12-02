import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  role: { type: String, enum: ["student", "faculty", "admin"], required: true },
  year: { type: Number },       // only for students
  semester: { type: Number }    // only for students
});

const User = mongoose.model("User", userSchema);
export default User;
