const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  roll: String,
  name: String,
  activityId: String,
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Attendance", attendanceSchema);