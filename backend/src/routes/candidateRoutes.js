const express = require("express");
const router = express.Router();

const { getTotalApplications } = require("../controllers/candidateController");

router.get("/total-applications/:id", getTotalApplications);

module.exports = router;