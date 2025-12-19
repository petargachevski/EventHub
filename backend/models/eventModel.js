// backend/models/eventModel.js
const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },        // Наслов на настан
  date: { type: String, required: true },         // Датум
  time: { type: String, default: "" },            // Време 
  location: { type: String, required: true },     // Локација
  category: { type: String, required: true },     // Категорија
  capacity: { type: Number, default: 50 },        // Максимум учесници
  description: { type: String, default: "" }      // Опис
});

module.exports = mongoose.model("Event", eventSchema);
