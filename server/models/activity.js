const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema({
  title: String,
  description: String,
  rules: [String]   // ✅ FIXED
});

module.exports = mongoose.model("Activity", activitySchema);