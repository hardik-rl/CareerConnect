
import { Router } from "express";

import {
  getAdminDashboard,
  getAdminUsers,
  getAdminCompanies,
  assignAdminCompanyToUser,
  setAdminUserActiveStatus,
  getAdminJobs,
  approveAdminJob,
  getAdminApplications,
  createAdminCompany,
  updateAdminCompany,
} from "../controllers/admin.controller.js";

import {
  authenticate,
  authorize,
} from "../middleware/auth.middleware.js";

const router = Router();

// All Admin routes require a valid ADMIN login
router.use(authenticate, authorize("ADMIN"));

// Dashboard statistics
router.get("/dashboard", getAdminDashboard);

// Users management - list
router.get("/users", getAdminUsers);
router.patch("/users/:id/company", assignAdminCompanyToUser);
router.patch("/users/:id/status", setAdminUserActiveStatus);

// Companies management - list
router.get("/companies", getAdminCompanies);
router.post("/companies", createAdminCompany);

router.put("/companies/:id", updateAdminCompany);

// Jobs management - list
router.get("/jobs", getAdminJobs);
router.patch("/jobs/:id/approve", approveAdminJob);

// Applications management - list
router.get("/applications", getAdminApplications);

export default router;
