// backend/db.js
const mongoose = require("mongoose");

async function connectDB() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/eventhub");
    console.log("Connected to MongoDB ✔️");
  } catch (err) {
    console.error("MongoDB connection error ❌", err.message);
  }
}

module.exports = connectDB;
