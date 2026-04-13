const express = require("express");
const router = express.Router();
const Job = require("../models/Job");
const authMiddleware = require("../middleware/authMiddleware");
const Application = require("../models/Application");
const Interview=require("../models/Interview");

// CREATE JOB (Recruiter only)
router.post("/", authMiddleware, async (req, res) => {
  try {

    if (req.user.role !== "RECRUITER") {
      return res.status(403).json({ message: "Access denied" });
    }

    const job = await Job.create({
      ...req.body,
      recruiter: req.user.id,
    });

    res.status(201).json(job);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});


// GET ALL JOBS
router.get("/", async (req, res) => {
  try {

    const jobs = await Job.find();

    res.status(200).json({
      success: true,
      count: jobs.length,
      jobs: jobs
    });

  } catch (error) {

    console.error("Error fetching jobs:", error);

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
});


// GET RECRUITER'S JOBS
router.get("/my", authMiddleware, async (req, res) => {
  try {

    const jobs = await Job.find({ recruiter: req.user.id });

    res.json(jobs);

  } catch (error) {

    res.status(500).json({ message: "Server error" });

  }
});


// GET APPLICANTS FOR A JOB
router.get("/:jobId/applicants", authMiddleware, async (req, res) => {
  try {

    if (req.user.role !== "RECRUITER") {
      return res.status(403).json({ message: "Access denied" });
    }

    const applications = await Application.find({
      job: req.params.jobId
    }).populate("candidate", "name email");

    res.json(applications);

  } catch (error) {

    res.status(500).json({ message: "Server error" });

  }
});


/*DASHBOARD STATS

router.get("/stats/dashboard", async (req, res) => {
  try {

    const Job = require("../models/Job");
    const Application = require("../models/Application");

    const jobs = await Job.find();

    const jobIds = jobs.map(job => job._id);

    const totalApplicants = await Application.countDocuments({
      job: { $in: jobIds }
    });

    res.json({
      totalJobs: jobs.length,
      totalApplicants
    });

  } catch (error) {

    console.log("DASHBOARD ERROR:", error);

    res.status(500).json({
      message: error.message
    });

  }
});*/



router.get("/stats/dashboard", async (req, res) => {
  try {

    // total jobs
    const totalJobs = await Job.countDocuments();

    // total applicants
    const totalApplicants = await Application.countDocuments();

    // total interviews
    const interviews = await Interview.countDocuments();

    // hired candidates
    const offers = await Application.countDocuments({
      status: "Hired"
    });

    res.json({
      totalJobs,
      totalApplicants,
      interviews,
      offers
    });

  } catch (error) {

    console.log("DASHBOARD ERROR:", error);

    res.status(500).json({
      message: error.message
    });

  }
});
//Delete job
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Job.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Job not found" });
    res.json({ message: "Job deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET job by ID
router.get("/:id", async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json(job);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE job
router.put("/:id", async (req, res) => {
  try {
    const updatedJob = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedJob) return res.status(404).json({ message: "Job not found" });
    res.json(updatedJob);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});



module.exports = router;