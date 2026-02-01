import mongoose from "mongoose";

let isConnected = false;

export const dbConnect = async () => {
  if (isConnected) return;

  const MONGO_URL = process.env.MONGODB_URL;

  if (!MONGO_URL) {
    throw new Error("MONGODB_URL is missing");
  }

  try {
    const db = await mongoose.connect(MONGO_URL);
    isConnected = !!db.connections[0].readyState;
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("MongoDB Connection Problem");
    throw error;
  }
};
