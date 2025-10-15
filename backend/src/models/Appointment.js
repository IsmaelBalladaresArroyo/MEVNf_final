import mongoose from "mongoose";

const timeRegex = /^(?:[01]\d|2[0-3]):[0-5]\d$/; // HH:mm 00:00-23:59

const AppointmentSchema = new mongoose.Schema(
  {
    patientName: { type: String, required: true, trim: true },
    doctorName: { type: String, required: true, trim: true, index: true },
    date: { type: Date, required: true, index: true },
    startTime: {
      type: String,
      required: true,
      validate: {
        validator: (v) => timeRegex.test(v),
        message: "Formato de hora inválido. Use HH:mm",
      },
    },
    endTime: {
      type: String,
      required: true,
      validate: {
        validator: (v) => timeRegex.test(v),
        message: "Formato de hora inválido. Use HH:mm",
      },
    },
    reason: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ["scheduled", "completed", "cancelled"],
      default: "scheduled",
      required: true,
      index: true,
    },
  },
  { timestamps: true }
);

AppointmentSchema.index({ doctorName: 1, date: 1 });

export default mongoose.model("Appointment", AppointmentSchema);
