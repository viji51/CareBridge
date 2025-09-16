import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/User.js";
import CaregiverProfile from "./models/CaregiverProfile.js";

dotenv.config();
await mongoose.connect(process.env.MONGO_URI);

await User.deleteMany({});
await CaregiverProfile.deleteMany({});

const pass = await bcrypt.hash("password123", 10);
const caregivers = await User.insertMany([
  { name: "Asha", email: "asha@example.com", passwordHash: pass, role: "caregiver" },
  { name: "Ravi", email: "ravi@example.com", passwordHash: pass, role: "caregiver" }
]);
await CaregiverProfile.insertMany([
  { user: caregivers[0]._id, title: "Home Nurse", bio: "Compassionate care for seniors.", skills: ["night care","post-op"], services:["medication","mobility"], hourlyRate: 40, experienceYears: 4, city:"Coimbatore", state:"Tamil Nadu", pincode:"641001", ratingAvg:4.8, ratingCount:32 },
  { user: caregivers[1]._id, title: "Physiotherapy Assistant", bio: "At-home physio sessions.", skills: ["physio","exercise"], services:["massage","exercise"], hourlyRate: 55, experienceYears: 6, city:"Chennai", state:"Tamil Nadu", pincode:"600001", ratingAvg:4.6, ratingCount:21 }
]);

console.log("Seeded sample data.");
process.exit(0);
