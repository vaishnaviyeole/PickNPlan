const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema({
  roll: String,
  activityId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Event"
  },
  rating: Number,
  comment: String
}, { timestamps: true });

module.exports = mongoose.model("Feedback", feedbackSchema);