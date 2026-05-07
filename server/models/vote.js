const mongoose = require("mongoose");

const voteSchema = new mongoose.Schema({
  roll: String,
  pollId: String,
  option: String
});

module.exports = mongoose.model("Vote", voteSchema);