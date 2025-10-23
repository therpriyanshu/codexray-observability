const express = require("express");
const { collectMetrics } = require("../controllers/metricController");
const { authMiddleware } = require("../middlewares/authMiddleware");
const router = express.Router();

router.get("/summary", authMiddleware, collectMetrics);

module.exports = router;
