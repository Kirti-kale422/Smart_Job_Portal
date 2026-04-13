const mongoose = require("mongoose");

const interviewSchema = new mongoose.Schema({

  application: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Application",
    required: true
  },

  candidate: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  job: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Job"
  },

  interviewDate: String,
  interviewTime: String,
  interviewer: String,
  mode: String,
  meetingLink: String,
  notes: String,

  status: {
    type: String,
    default: "Scheduled"
  }

}, { timestamps: true });

module.exports = mongoose.model("Interview", interviewSchema);