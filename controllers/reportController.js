const User = require("../models/User");
const Attendance = require("../models/Attendance");

const today = () =>
  new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

const getSummary = (records) => ({
  daysAttended: records.length,
  present: records.filter((record) => record.status === "present").length,
  late: records.filter((record) => record.status === "late").length,
  halfDay: records.filter((record) => record.status === "half-day").length,
  totalHours: Math.round(
    records.reduce((total, record) => total + (record.workingHours || 0), 0) * 100
  ) / 100,
});

const getDailyReport = async (req, res) => {
  try {
    const date = req.query.date || today();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({ message: "Date must look like 2026-12-05" });
    }

    const records = await Attendance.find({ date }).populate("user", "name email");
    const employees = await User.find({ role: "employee" }).select("name email");
    const presentIds = records
      .filter((record) => record.user)
      .map((record) => String(record.user._id));
    const absentEmployees = employees.filter(
      (employee) => !presentIds.includes(String(employee._id))
    );

    res.json({
      date,
      totalEmployees: employees.length,
      summary: getSummary(records),
      absentEmployees,
      records,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMonthlyReport = async (req, res) => {
  try {
    const month = req.query.month || today().slice(0, 7);
    if (!/^\d{4}-\d{2}$/.test(month)) {
      return res.status(400).json({ message: "Month must look like 2026-12" });
    }

    const records = await Attendance.find({ date: { $regex: `^${month}` } });
    const employees = await User.find({ role: "employee" }).select("name email");
    const report = employees.map((employee) => {
      const employeeRecords = records.filter(
        (record) => String(record.user) === String(employee._id)
      );
      return {
        employeeId: employee._id,
        name: employee.name,
        email: employee.email,
        ...getSummary(employeeRecords),
      };
    });

    res.json({ month, totalEmployees: employees.length, report });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getDailyReport, getMonthlyReport };
