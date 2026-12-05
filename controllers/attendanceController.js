const Attendance = require("../models/Attendance");

const today = () =>
  new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

const isLate = (date) => {
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(date);
  const [hour, minute] = time.split(":").map(Number);
  return hour > 9 || (hour === 9 && minute > 30);
};

const checkIn = async (req, res) => {
  try {
    const date = today();
    const oldRecord = await Attendance.findOne({ user: req.user.id, date });

    if (oldRecord) {
      return res.status(400).json({ message: "You have already checked in today" });
    }

    const now = new Date();
    const attendance = await Attendance.create({
      user: req.user.id,
      date,
      checkIn: now,
      status: isLate(now) ? "late" : "present",
    });

    res.status(201).json({ attendance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const checkOut = async (req, res) => {
  try {
    const attendance = await Attendance.findOne({ user: req.user.id, date: today() });

    if (!attendance) {
      return res.status(400).json({ message: "Check in before checking out" });
    }
    if (attendance.checkOut) {
      return res.status(400).json({ message: "You have already checked out today" });
    }

    const now = new Date();
    const hours = (now - attendance.checkIn) / (1000 * 60 * 60);
    attendance.checkOut = now;
    attendance.workingHours = Math.round(hours * 100) / 100;
    if (hours < 4) attendance.status = "half-day";
    await attendance.save();

    res.json({ attendance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyAttendance = async (req, res) => {
  try {
    const filter = { user: req.user.id };
    if (req.query.month) {
      if (!/^\d{4}-\d{2}$/.test(req.query.month)) {
        return res.status(400).json({ message: "Month must look like 2026-12" });
      }
      filter.date = { $regex: `^${req.query.month}` };
    }

    const records = await Attendance.find(filter).sort({ date: -1 });
    res.json({ total: records.length, records });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getTodayStatus = async (req, res) => {
  try {
    const attendance = await Attendance.findOne({ user: req.user.id, date: today() });
    res.json({ attendance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { checkIn, checkOut, getMyAttendance, getTodayStatus };
