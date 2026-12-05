const mongoose = require("mongoose");

// structure of one attendance record (one record per employee per day)
const attendanceSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // links this record to a user
      required: true,
    },
    date: {
      type: String, // stored like "2026-12-04"
      required: true,
    },
    checkIn: {
      type: Date,
      required: true,
    },
    checkOut: {
      type: Date,
      default: null,
    },
    workingHours: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ["present", "late", "half-day"],
      default: "present",
    },
  },
  { timestamps: true }
);

// one user can have only one record for a date
attendanceSchema.index({ user: 1, date: 1 }, { unique: true });

module.exports = mongoose.model("Attendance", attendanceSchema);
