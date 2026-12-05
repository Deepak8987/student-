const express = require("express");
const { getDailyReport, getMonthlyReport } = require("../controllers/reportController");
const { verifyToken, isAdmin } = require("../middleware/auth");

const router = express.Router();
router.use(verifyToken, isAdmin);
router.get("/daily", getDailyReport);
router.get("/monthly", getMonthlyReport);

module.exports = router;
