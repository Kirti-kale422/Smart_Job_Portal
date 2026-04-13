const Job = require("../models/Job");
const Application = require("../models/Application");

exports.getDashboardStats = async (req, res) => {

 try {

  const recruiterId = req.user.id;

  const jobs = await Job.find({ recruiter: recruiterId });

  const jobIds = jobs.map(job => job._id);

  const totalApplicants = await Application.countDocuments({
    job: { $in: jobIds }
  });

  res.json({
    totalJobs: jobs.length,
    totalApplicants
  });

 } catch (error) {

  res.status(500).json({ error: error.message });

 }

};