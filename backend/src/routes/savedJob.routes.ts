import { Router } from "express";
import {
  getMySavedJobDetails,
  getMySavedJobs,
  saveJob,
  unsaveJob,
} from "../controllers/savedJob.controller.js";
import { authenticate, authorize } from "../middleware/auth.middleware.js";

const router = Router();

router.use(authenticate, authorize("JOB_SEEKER"));
router.get("/", getMySavedJobs);
router.get("/jobs", getMySavedJobDetails);
router.post("/:jobId", saveJob);
router.delete("/:jobId", unsaveJob);

export default router;
