import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import prisma from "./lib/prisma.js";
import authRoutes from "./routes/auth.routes.js";
import profileRoutes from "./routes/profile.routes.js";
import passwordRoutes from "./routes/passwordRoutes.js";
import applicationRoutes from "./routes/application.routes.js";
import jobRoutes from "./routes/job.routes.js";
import companyRoutes from "./routes/company.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import savedJobRoutes from "./routes/savedJob.routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware — ROUTES SE PEHLE
app.use(cors());
app.use(express.json());

// Routes
app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "CareerConnect API is running",
  });
});

// app.post("/api/auth/login", data);

app.get("/api/health", (_req, res) => {
  res.json({
    success: true,
    message: "Server is healthy",
  });
});

app.get("/api/test-db", async (_req, res) => {
  try {
    await prisma.$connect();

    res.json({
      success: true,
      message: "Database connected successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  } finally {
    await prisma.$disconnect();
  }
});

// Auth Routes
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/auth", passwordRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/saved-jobs", savedJobRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/companies", companyRoutes);
// app.use("/api/applications", applicationRoutes);
app.use("/api/admin", adminRoutes);

app.listen(PORT, () => {
  console.log(`CareerConnect server running on port ${PORT}`);
});