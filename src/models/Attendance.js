import { DataTypes } from "sequelize";
import { sequelize } from "../database/database.js";

export const Attendance = sequelize.define("attendance", {
  attendance_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM("present", "absent", "late", "on leave", "not set"),
    allowNull: false,
    defaultValue: "not set",
  },
});