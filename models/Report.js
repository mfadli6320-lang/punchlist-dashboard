const mongoose = require("mongoose");

const ReportSchema = new mongoose.Schema({
  period: {
    type: Number,
    default: 25
  },

  system: String,
  equipment: String,
  problem: String,
  solution: String,

  status: {
    type: String,
    default: "OPEN"
  },

  progress: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },

  photo: {
    type: String,
    default: ""
  }

}, { timestamps: true });

module.exports = mongoose.model("punchlist", ReportSchema);