const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  title: String,
  date: String,
  time: String,
  summary: String,
  participants: [String]
});

module.exports = mongoose.model("Event", eventSchema);