import express from "express";
import connectDB from "./src/utils/connection.js";
import cors from "cors";
import morgan from "morgan";
import appointmentsRouter from "./src/routes/appointments.js";
import { notFound, errorHandler } from "./src/middleware/errorHandler.js";

await connectDB();

const app = express();
const port = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Health check
app.get("/", (req, res) => {
    res.send("Punto de pruebas");
});

// Routes
app.use("/api/appointments", appointmentsRouter);

// Error handling
app.use(notFound);
app.use(errorHandler);

app.listen(port, () => {
    console.log(`Backend server listening at http://localhost:${port}`);
});
