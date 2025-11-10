import mongoose from "mongoose";
import dotenv from "dotenv";
import Equipment from "./models/Equipment.js";
import User from "./models/User.js";

dotenv.config();

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Equipment.deleteMany({});
  await User.deleteMany({});

  await Equipment.insertMany([
    { name: "Microscope", category: "Science Lab", condition: "Good", quantity: 5, availableQty: 5 },
    { name: "Football Kit", category: "Sports", condition: "Excellent", quantity: 10, availableQty: 10 },
  ]);

  const admin = new User({ name: "Admin", email: "admin@school.com", password: "admin123", role: "admin" });
  await admin.save();

  console.log("✅ Database seeded!");
  process.exit();
};

seed();
