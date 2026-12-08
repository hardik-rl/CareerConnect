import { Router } from "express";
import { createMyCompany, getCompanies, getCompanyById, getMyCompany } from "../controllers/company.controller.js";
import {
  authenticate,
  authorize,
} from "../middleware/auth.middleware.js";

const router = Router();

// Get logged-in employer's company
router.get(
  "/me",
  authenticate,
  authorize("EMPLOYER"),
  getMyCompany,
);


// Public routes
router.get("/", getCompanies);
router.get("/:id", getCompanyById);

router.post(
  "/me",
  authenticate,
  authorize("EMPLOYER"),
  createMyCompany,
);

export default router;