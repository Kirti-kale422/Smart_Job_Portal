const mongoose = require("mongoose");

const educationSchema = new mongoose.Schema({
  degree: String,
  college: String,
  year: String
});

const skillSchema = new mongoose.Schema({
  name: String,
  level: Number
});

const profileSchema = new mongoose.Schema({
  candidate: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true   // one profile per candidate
  },
  name: String,
  email: String,
  phone: String,
  education: [educationSchema],
  skills: [skillSchema]
}, { timestamps: true });

module.exports = mongoose.model("Profile", profileSchema);