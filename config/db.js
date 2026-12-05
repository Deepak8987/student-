const mongoose = require("mongoose");

// function to connect with MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (error) {
    console.log("MongoDB connection failed:", error.message);
    process.exit(1); // stop the app if database is not connected
  }
};

module.exports = connectDB;
