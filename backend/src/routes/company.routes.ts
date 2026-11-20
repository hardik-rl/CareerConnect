import { Router } from "express";
import { createMyCompany, getMyCompany } from "../controllers/company.controller.js";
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

router.post(
  "/me",
  authenticate,
  authorize("EMPLOYER"),
  createMyCompany,
);

export default router;