const Application = require("../models/Application");

exports.getTotalApplications = async (req, res) => {
  try {

    const candidateId = req.params.id;

    // ✅ Check if id exists
    if (!candidateId || candidateId === "undefined") {
      return res.status(400).json({
        message: "Candidate ID is required"
      });
    }

    const totalApplications = await Application.countDocuments({
      candidate: candidateId
    });

    res.json({
      totalApplications
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: "Server Error"
    });

  }
};