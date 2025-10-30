const express = require("express");
const router = express.Router();
const { getDistrictPerformance } = require("../controllers/performanceController");

router.get("/:state/:district", getDistrictPerformance);

module.exports = router;
