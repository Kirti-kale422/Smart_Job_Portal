const express = require("express");
const router = express.Router();

const Application = require("../models/Application");
const upload = require("../middleware/upload");

router.post("/apply", upload.single("resume"), async (req, res) => {
  
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    const { jobId, candidateId } = req.body;

    const application = new Application({
      job: jobId,
      candidate: candidateId,
      resume: req.file ? req.file.path : null,
    });

    await application.save();

    res.status(201).json({
      message: "Applied Successfully",
      application,
    });
  } catch (error) {
    console.log("ERROR:", error.message);
    res.status(500).json({ error: error.message });
  }
});

// GET MY APPLICATIONS (Candidate Dashboard)
router.get("/my/:candidateId", async (req, res) => {
  try {
    const applications = await Application.find({
      candidate: req.params.candidateId,
    })
      .populate("job", "title company location")
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

//get  all applicatnt for recruiter
// GET ALL APPLICATIONS (Recruiter View)
router.get("/", async (req, res) => {
  try {

    const applications = await Application.find()
      .populate("candidate", "name email")
      .populate("job", "title company location")
      .sort({ createdAt: -1 });

    res.json(applications);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }
});
router.get("/job/:jobId", async (req, res) => {

  try {

    const applications = await Application.find({
      job: req.params.jobId
    })
    .populate("candidate")
    .populate("job");

    res.json(applications);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

});
// DELETE APPLICATION
router.delete("/:id", async (req, res) => {
  try {

    const deleted = await Application.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Application not found" });
    }

    res.json({ message: "Application deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// UPDATE APPLICATION STATUS
router.put("/:id", async (req, res) => {

  try {

    const updated = await Application.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

});


module.exports = router;