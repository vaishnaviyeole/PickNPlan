const mongoose = require("mongoose");

const activityRecordSchema = new mongoose.Schema({
  activityId: String, // ✅ ADD THIS
  title: String,
  description: String,
  participants: Number,
  winners: [String],
  date: String
});

module.exports = mongoose.model("ActivityRecord", activityRecordSchema);