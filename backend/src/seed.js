import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";
import Course from "./models/Course.js";
import connectDB from "./config/db.js";

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    console.log("🗑️  Clearing existing data...");
    await User.deleteMany({});
    await Course.deleteMany({});

    console.log("👥 Creating users...");
    const users = await User.insertMany([
      {
        name: "John Doe",
        email: "student@test.com",
        role: "student",
        year: 3,
        semester: 5
      },
      {
        name: "Dr. Smith",
        email: "faculty@test.com",
        role: "faculty",
        facultyId: "FAC001"
      },
      {
        name: "Admin User",
        email: "admin@test.com",
        role: "admin"
      }
    ]);

    console.log(`✅ Created ${users.length} users`);

    console.log("📚 Creating courses...");
    const courses = await Course.insertMany([
      {
        code: "CS501",
        name: "Data Structures and Algorithms",
        year: 3,
        semester: 5,
        facultyId: "FAC001",
        faculty: "Dr. Smith"
      },
      {
        code: "CS504",
        name: "Computer Networks",
        year: 3,
        semester: 5,
        facultyId: "FAC001",
        faculty: "Dr. Smith"
      },
      {
        code: "CS601",
        name: "Artificial Intelligence",
        year: 3,
        semester: 6,
        facultyId: "FAC001",
        faculty: "Dr. Smith"
      }
    ]);

    console.log(`✅ Created ${courses.length} courses`);
    console.log("\n🎉 Database seeded successfully!");
    console.log("\n📧 Test Credentials:");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("Student: student@test.com");
    console.log("Faculty: faculty@test.com");
    console.log("Admin:   admin@test.com");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━\n");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
};

seedData();