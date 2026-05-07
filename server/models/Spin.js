const mongoose = require("mongoose");

const spinSchema = new mongoose.Schema({
  options: [String] // simple list
});

module.exports = mongoose.model("Spin", spinSchema);