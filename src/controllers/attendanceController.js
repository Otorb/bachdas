import { Attendance, Employee, Job } from "../models/index.js";

// GET /attendance
export const getAttendance = async (req, res, next) => {
  try {
    const attendance = await Attendance.findAll({ include: [Employee] });
    res.json(attendance);
  } catch (err) {
    next(err);
  }
};

// GET /attendance/employees/:date
export const getAttendanceByDate = async (req, res, next) => {
  try {
    const { date } = req.params;

    const employees = await Employee.findAll({
      include: [
        {
          model: Attendance,
          where: { date },
          required: false,
        },
        Job,
      ],
    });

    const result = employees.map((e) => ({
      employee_id: e.id,
      name: `${e.first_name} ${e.last_name}`,
      job_title: e.job?.job_title || null,
      status: e.attendances?.[0]?.status || "not set",
    }));

    res.json(result);
  } catch (err) {
    next(err);
  }
};

// PUT /attendance/employees/:date
export const updateAttendanceByDate = async (req, res, next) => {
  try {
    const { date } = req.params;
    const { attendance } = req.body;

    for (const record of attendance) {
      await Attendance.upsert({
        employee_id: record.employee_id,
        date,
        status: record.status,
      });
    }

    res.json({ message: "Attendance updated successfully." });
  } catch (err) {
    next(err);
  }
};