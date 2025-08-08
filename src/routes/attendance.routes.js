import express from "express";
import {
  getAttendance,
  getAttendanceByDate,
  updateAttendanceByDate
} from "../controllers/attendanceController.js";

const router = express.Router();

router.get("/", getAttendance);
router.get("/employees/:date", getAttendanceByDate);
router.put("/employees/:date", updateAttendanceByDate);

export default router;