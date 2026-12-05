const express = require("express");
const router = express.Router();
const {
  getAllEmployees,
  getAllAttendance,
  getDailyReport,
  getMonthlyReport,
  getEmployeeReport,
} = require("../controllers/reportController");
const { verifyToken, isAdmin } = require("../middleware/auth");

// all report routes are only for admin
// first check token, then check if user is admin
router.use(verifyToken, isAdmin);

router.get("/employees", getAllEmployees);
router.get("/attendance", getAllAttendance);
router.get("/daily", getDailyReport);
router.get("/monthly", getMonthlyReport);
router.get("/employee/:id", getEmployeeReport);

module.exports = router;
