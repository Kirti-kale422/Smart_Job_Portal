const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({

  title: {
    type: String,
    required: true
  },

  description: String,
  company: String,
  location: String,
  salary: String,
  jobType: String,
  experience: String,
  skills: [String],

  recruiter: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  }

}, { timestamps: true });

module.exports = mongoose.model("Job", jobSchema);