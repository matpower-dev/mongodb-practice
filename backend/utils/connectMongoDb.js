import mongoose from "mongoose";
import { fileURLToPath } from "url";
import dotenv from "dotenv"
import path from "path";


const connectDB = async () => {
  try {
    console.log("process.env.MONGO_URI")
    console.log(process.env.MONGO_URI)
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB is connected!")
  } catch (err) {
    console.log("MONGODB CONNECTION ERROR", err);
  }
};

export default connectDB;