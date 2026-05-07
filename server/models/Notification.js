const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({
  message: String,
  roll: String, // user-specific
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Notification", notificationSchema);