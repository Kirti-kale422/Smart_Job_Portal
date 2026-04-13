const express = require("express");
const router = express.Router();
const Interview = require("../models/Interview");


// GET all interviews
router.get("/", async (req, res) => {

  try {

    const interviews = await Interview.find()
      .populate({
        path: "application",
        populate: ["candidate", "job"]
      });

    res.json(interviews);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

});


// UPDATE interview status
router.put("/:id", async (req, res) => {

  try {

    const interview = await Interview.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    res.json(interview);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

});


module.exports = router;