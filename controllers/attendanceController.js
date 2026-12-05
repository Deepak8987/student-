const Attendance = require("../models/Attendance");

// Office rules (change these if needed)
const LATE_HOUR = 9;
const LATE_MINUTE = 30; // check-in after 9:30 AM is "late"
const HALF_DAY_HOURS = 4; // less than 4 hours of work is "half-day"

// get today's date in India time like "2026-12-04"
// (Render server runs on UTC, so we set the timezone ourselves)
const getToday = () => {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
};

// check if the given time is after 9:30 AM (India time)
const isLate = (time) => {
  const t = time.toLocaleTimeString("en-GB", {
    timeZone: "Asia/Kolkata",
    hour12: false,
  }); // looks like "09:45:12"
  const hour = parseInt(t.split(":")[0]);
  const minute = parseInt(t.split(":")[1]);

  if (hour > LATE_HOUR) return true;
  if (hour === LATE_HOUR && minute > LATE_MINUTE) return true;
  return false;
};

// CHECK-IN - POST /api/attendance/check-in
const checkIn = async (req, res) => {
  try {
    const today = getToday();

    // user cannot check in twice on the same day
    const alreadyCheckedIn = await Attendance.findOne({
      user: req.user.id,
      date: today,
    });
    if (alreadyCheckedIn) {
      return res.status(400).json({ message: "You have already checked in today" });
    }

    const now = new Date();

    const attendance = await Attendance.create({
      user: req.user.id,
      date: today,
      checkIn: now,
      status: isLate(now) ? "late" : "present",
    });

    res.status(201).json({
      message: "Check-in successful",
      attendance,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// CHECK-OUT - POST /api/attendance/check-out
const checkOut = async (req, res) => {
  try {
    const today = getToday();

    // find today's record of this user
    const attendance = await Attendance.findOne({
      user: req.user.id,
      date: today,
    });

    if (!attendance) {
      return res.status(400).json({ message: "You have not checked in today" });
    }

    if (attendance.checkOut) {
      return res.status(400).json({ message: "You have already checked out today" });
    }

    const now = new Date();

    // working hours = checkOut time - checkIn time (converted to hours)
    const hours = (now - attendance.checkIn) / (1000 * 60 * 60);

    attendance.checkOut = now;
    attendance.workingHours = Math.round(hours * 100) / 100;

    if (hours < HALF_DAY_HOURS) {
      attendance.status = "half-day";
    }

    await attendance.save();

    res.json({
      message: "Check-out successful",
      attendance,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// MY ATTENDANCE HISTORY - GET /api/attendance/my
// optional: /api/attendance/my?month=2026-12
const getMyAttendance = async (req, res) => {
  try {
    const filter = { user: req.user.id };

    // if month is given, only get records of that month
    if (req.query.month) {
      filter.date = { $regex: "^" + req.query.month };
    }

    const records = await Attendance.find(filter).sort({ date: -1 });

    res.json({
      total: records.length,
      records,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// TODAY'S STATUS - GET /api/attendance/today
const getTodayStatus = async (req, res) => {
  try {
    const record = await Attendance.findOne({
      user: req.user.id,
      date: getToday(),
    });

    if (!record) {
      return res.json({ message: "Not checked in yet today", attendance: null });
    }
    res.json({ attendance: record });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { checkIn, checkOut, getMyAttendance, getTodayStatus };
