const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,

  roll: {
    type: String,
    unique: true,
    sparse: true
  },

  password: String,

  provider: {
    type: String,
    default: "local" // 🔥 IMPORTANT
  },

  points: {
    type: Number,
    default: 0
  }
});

module.exports = mongoose.model("User", userSchema);