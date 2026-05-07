const mongoose = require("mongoose");

const suggestionSchema = new mongoose.Schema({
  title: String,
  description: String,
   rules: [String], 
  status: {
    type: String,
    default: "Pending"
  },
  roll: String   // 🔥 ADD THIS
});

module.exports = mongoose.model("Suggestion", suggestionSchema);