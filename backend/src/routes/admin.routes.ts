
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
  assignAdminCompanyEmployer,
  setAdminCompanyActiveStatus,
} from "../controllers/admin.controller.js";
import {
  getAdminApplicationReport,
  getAdminCompanyReport,
  getAdminJobReport,
  getAdminReportOverview,
  getAdminUserReport,
} from "../controllers/adminReports.controller.js";
import {
  getAdminSettings,
  updateAdminPassword,
  updateAdminProfile,
  updateAdminSettings,
} from "../controllers/adminSettings.controller.js";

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
router.patch("/companies/:id/employer", assignAdminCompanyEmployer);
router.patch("/companies/:id/status", setAdminCompanyActiveStatus);

// Jobs management - list
router.get("/jobs", getAdminJobs);
router.patch("/jobs/:id/approve", approveAdminJob);

// Applications management - list
router.get("/applications", getAdminApplications);

// Platform analytics and configuration
router.get("/reports/overview", getAdminReportOverview);
router.get("/reports/users", getAdminUserReport);
router.get("/reports/jobs", getAdminJobReport);
router.get("/reports/applications", getAdminApplicationReport);
router.get("/reports/companies", getAdminCompanyReport);

router.get("/settings", getAdminSettings);
router.put("/settings", updateAdminSettings);
router.put("/settings/profile", updateAdminProfile);
router.put("/settings/password", updateAdminPassword);

export default router;
