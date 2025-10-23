const express = require("express");
const { analyzeLogs } = require("../controllers/logController");
const router = express.Router();

router.get("/analyze", analyzeLogs);

module.exports = router;
