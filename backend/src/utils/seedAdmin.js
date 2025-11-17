// src/utils/seedAdmin.js
import dotenv from "dotenv";
dotenv.config();
import bcrypt from "bcryptjs";
import userModel from "../models/User.js";
import connectDB from "../config/db.js";

await connectDB();

const seed = async () => {
  try {
    const adminEmail = process.env.ADMIN_EMAIL || "admin@example.com";
    const exists = await userModel.findOne({ email: adminEmail });
    if (exists) {
      console.log("Admin already exists:", adminEmail);
      process.exit(0);
    }
    const hashed = await bcrypt.hash(process.env.ADMIN_PASSWORD || "admin123", 10);
    const admin = await userModel.create({
      name: "Admin",
      email: adminEmail,
      password: hashed,
      role: "admin"
    });
    console.log("Created admin:", admin.email);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
