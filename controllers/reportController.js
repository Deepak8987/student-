const mongoose = require("mongoose");
const User = require("../models/User");
const Attendance = require("../models/Attendance");

// today's date in India time like "2026-12-04"
const getToday = () => {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
};

// check if month is in correct format YYYY-MM
const isValidMonth = (month) => /^\d{4}-\d{2}$/.test(month);

// check if date is in correct format YYYY-MM-DD
const isValidDate = (date) => /^\d{4}-\d{2}-\d{2}$/.test(date);

// helper: count present / late / half-day and total hours from a list of records
const makeSummary = (records) => {
  let present = 0;
  let late = 0;
  let halfDay = 0;
  let totalHours = 0;

  records.forEach((r) => {
    if (r.status === "present") present++;
    if (r.status === "late") late++;
    if (r.status === "half-day") halfDay++;
    totalHours += r.workingHours || 0;
  });

  return {
    daysAttended: records.length,
    present,
    late,
    halfDay,
    totalHours: Math.round(totalHours * 100) / 100,
  };
};

// 1. LIST ALL EMPLOYEES - GET /api/reports/employees
const getAllEmployees = async (req, res) => {
  try {
    const employees = await User.find({ role: "employee" })
      .select("-password")
      .sort({ name: 1 });

    res.json({ total: employees.length, employees });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// 2. VIEW ALL ATTENDANCE - GET /api/reports/attendance
// optional: ?date=2026-12-04  or  ?month=2026-12
const getAllAttendance = async (req, res) => {
  try {
    const { date, month } = req.query;
    const filter = {};

    if (date) {
      if (!isValidDate(date)) {
        return res.status(400).json({ message: "Date must be like 2026-12-04" });
      }
      filter.date = date;
    } else if (month) {
      if (!isValidMonth(month)) {
        return res.status(400).json({ message: "Month must be like 2026-12" });
      }
      filter.date = { $regex: "^" + month };
    }

    const records = await Attendance.find(filter)
      .populate("user", "name email")
      .sort({ date: -1 });

    res.json({ total: records.length, records });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// 3. DAILY REPORT - GET /api/reports/daily
// optional: ?date=2026-12-04 (default is today)
const getDailyReport = async (req, res) => {
  try {
    const date = req.query.date || getToday();

    if (!isValidDate(date)) {
      return res.status(400).json({ message: "Date must be like 2026-12-04" });
    }

    const records = await Attendance.find({ date }).populate("user", "name email");
    const employees = await User.find({ role: "employee" }).select("name email");

    // find who did not come today
    const presentIds = records.filter((r) => r.user).map((r) => String(r.user._id));
    const absentEmployees = employees.filter((e) => !presentIds.includes(String(e._id)));

    res.json({
      date,
      totalEmployees: employees.length,
      summary: makeSummary(records),
      absentCount: absentEmployees.length,
      absentEmployees,
      records,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// 4. MONTHLY REPORT - GET /api/reports/monthly
// optional: ?month=2026-12 (default is this month)
const getMonthlyReport = async (req, res) => {
  try {
    const month = req.query.month || getToday().slice(0, 7);

    if (!isValidMonth(month)) {
      return res.status(400).json({ message: "Month must be like 2026-12" });
    }

    const records = await Attendance.find({ date: { $regex: "^" + month } });
    const employees = await User.find({ role: "employee" }).select("name email");

    // make one row for each employee
    const report = employees.map((emp) => {
      const empRecords = records.filter((r) => String(r.user) === String(emp._id));
      return {
        employeeId: emp._id,
        name: emp.name,
        email: emp.email,
        ...makeSummary(empRecords),
      };
    });

    res.json({
      month,
      totalEmployees: employees.length,
      report,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// 5. ONE EMPLOYEE REPORT - GET /api/reports/employee/:id
// optional: ?month=2026-12
const getEmployeeReport = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid employee id" });
    }

    const employee = await User.findById(id).select("-password");
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    const filter = { user: id };
    if (req.query.month) {
      if (!isValidMonth(req.query.month)) {
        return res.status(400).json({ message: "Month must be like 2026-12" });
      }
      filter.date = { $regex: "^" + req.query.month };
    }

    const records = await Attendance.find(filter).sort({ date: -1 });

    res.json({
      employee,
      summary: makeSummary(records),
      records,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  getAllEmployees,
  getAllAttendance,
  getDailyReport,
  getMonthlyReport,
  getEmployeeReport,
};
