const express = require("express");
const router = express.Router();
const {
  checkIn,
  checkOut,
  getMyAttendance,
  getTodayStatus,
} = require("../controllers/attendanceController");
const { verifyToken } = require("../middleware/auth");

// all attendance routes need login (token)
router.post("/check-in", verifyToken, checkIn);
router.post("/check-out", verifyToken, checkOut);
router.get("/my", verifyToken, getMyAttendance);
router.get("/today", verifyToken, getTodayStatus);

module.exports = router;
