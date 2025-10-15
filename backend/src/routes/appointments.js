import { Router } from "express";
import {
  createAppointment,
  listAppointments,
  getAppointment,
  updateAppointment,
  deleteAppointment,
  checkConflicts,
} from "../controllers/appointmentController.js";

const router = Router();

router.get("/conflicts/check", checkConflicts);
router.post("/", createAppointment);
router.get("/", listAppointments);
router.get("/:id", getAppointment);
router.put("/:id", updateAppointment);
router.delete("/:id", deleteAppointment);

export default router;
