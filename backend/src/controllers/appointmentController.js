import Appointment from "../models/Appointment.js";

function toDayStart(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

function combineDateAndTime(date, timeStr) {
  const [hh, mm] = timeStr.split(":").map(Number);
  const dt = new Date(date);
  dt.setHours(hh, mm, 0, 0);
  return dt;
}

function validateTimes(startTime, endTime) {
  const [sh, sm] = startTime.split(":").map(Number);
  const [eh, em] = endTime.split(":").map(Number);
  if (eh < sh) return false;
  if (eh === sh && em <= sm) return false;
  return true;
}

async function findConflicts({ doctorName, date, startTime, endTime, excludeId }) {
  const start = combineDateAndTime(date, startTime);
  const end = combineDateAndTime(date, endTime);

  // Carga citas del mismo doctor y misma fecha
  const sameDay = await Appointment.find({
    doctorName,
    date: toDayStart(date),
    ...(excludeId ? { _id: { $ne: excludeId } } : {}),
  }).lean();

  // Regla de solapamiento: (newStart < existEnd) && (newEnd > existStart)
  const conflicts = sameDay.filter((a) => {
    const aStart = combineDateAndTime(a.date, a.startTime);
    const aEnd = combineDateAndTime(a.date, a.endTime);
    return start < aEnd && end > aStart;
  });

  return conflicts;
}

export async function createAppointment(req, res, next) {
  try {
    const { patientName, doctorName, date, startTime, endTime, reason, status } = req.body;

    if (!validateTimes(startTime, endTime)) {
      return res.status(400).json({ message: "endTime debe ser posterior a startTime" });
    }

    const today = toDayStart(new Date());
    const onlyDate = toDayStart(date);
    if (onlyDate < today) {
      return res.status(400).json({ message: "La fecha no puede ser anterior a hoy" });
    }

    const conflicts = await findConflicts({ doctorName, date: onlyDate, startTime, endTime });
    if (conflicts.length) {
      return res.status(409).json({ message: "Conflicto de horarios", conflicts });
    }

    const created = await Appointment.create({
      patientName,
      doctorName,
      date: onlyDate,
      startTime,
      endTime,
      reason,
      status: status || "scheduled",
    });

    return res.status(201).json(created);
  } catch (err) {
    next(err);
  }
}

export async function listAppointments(req, res, next) {
  try {
    const { date, doctorName, status } = req.query;
    const filter = {};
    if (date) filter.date = toDayStart(date);
    if (doctorName) filter.doctorName = doctorName;
    if (status) filter.status = status;

    const items = await Appointment.find(filter).sort({ date: 1, startTime: 1 }).lean();
    res.json(items);
  } catch (err) {
    next(err);
  }
}

export async function getAppointment(req, res, next) {
  try {
    const item = await Appointment.findById(req.params.id).lean();
    if (!item) return res.status(404).json({ message: "Cita no encontrada" });
    res.json(item);
  } catch (err) {
    next(err);
  }
}

export async function updateAppointment(req, res, next) {
  try {
    const { patientName, doctorName, date, startTime, endTime, reason, status } = req.body;

    if (startTime && endTime && !validateTimes(startTime, endTime)) {
      return res.status(400).json({ message: "endTime debe ser posterior a startTime" });
    }

    const existing = await Appointment.findById(req.params.id);
    if (!existing) return res.status(404).json({ message: "Cita no encontrada" });

    const newDoctor = doctorName ?? existing.doctorName;
    const newDate = toDayStart(date ?? existing.date);
    const newStart = startTime ?? existing.startTime;
    const newEnd = endTime ?? existing.endTime;

    const conflicts = await findConflicts({
      doctorName: newDoctor,
      date: newDate,
      startTime: newStart,
      endTime: newEnd,
      excludeId: existing._id,
    });
    if (conflicts.length) {
      return res.status(409).json({ message: "Conflicto de horarios", conflicts });
    }

    existing.patientName = patientName ?? existing.patientName;
    existing.doctorName = newDoctor;
    existing.date = newDate;
    existing.startTime = newStart;
    existing.endTime = newEnd;
    existing.reason = reason ?? existing.reason;
    if (status) existing.status = status;

    const saved = await existing.save();
    res.json(saved);
  } catch (err) {
    next(err);
  }
}

export async function deleteAppointment(req, res, next) {
  try {
    const deleted = await Appointment.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Cita no encontrada" });
    res.json({ message: "Cita eliminada" });
  } catch (err) {
    next(err);
  }
}

export async function checkConflicts(req, res, next) {
  try {
    const { doctorName, date, startTime, endTime, excludeId } = req.query;
    if (!doctorName || !date || !startTime || !endTime) {
      return res.status(400).json({ message: "Parámetros incompletos" });
    }
    const conflicts = await findConflicts({
      doctorName,
      date: toDayStart(date),
      startTime,
      endTime,
      excludeId,
    });
    res.json(conflicts);
  } catch (err) {
    next(err);
  }
}
