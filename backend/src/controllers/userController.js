import mongoose from "mongoose";
import User from "../models/User.js";

// Create user
export const createUser = async (req, res) => {
  try {
    const { name, email, role, year, semester } = req.body;

    const newUser = await User.create({
      name,
      email,
      role,
      year: role === "student" ? year : undefined,
      semester: role === "student" ? semester : undefined
    });

    res.status(201).json({ message: "User created", user: newUser });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// Get all users
export const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
