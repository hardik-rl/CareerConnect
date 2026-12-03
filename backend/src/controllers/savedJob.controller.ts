import type { Response } from "express";
import prisma from "../lib/prisma.js";
import type { AuthRequest } from "../middleware/auth.middleware.js";

export const getMySavedJobs = async (req: AuthRequest, res: Response) => {
  try {
    const savedJobs = await prisma.savedJob.findMany({
      where: { userId: req.user!.userId },
      select: { jobId: true },
    });

    return res.status(200).json({
      success: true,
      data: savedJobs.map(({ jobId }) => jobId),
    });
  } catch (error) {
    console.error("Get saved jobs error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load saved jobs",
    });
  }
};

export const getMySavedJobDetails = async (
  req: AuthRequest,
  res: Response,
) => {
  try {
    const savedJobs = await prisma.savedJob.findMany({
      where: { userId: req.user!.userId },
      orderBy: { createdAt: "desc" },
      select: {
        createdAt: true,
        job: {
          select: {
            id: true,
            title: true,
            location: true,
            salaryMin: true,
            salaryMax: true,
            jobType: true,
            experienceLevel: true,
            isActive: true,
            company: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
    });

    return res.status(200).json({
      success: true,
      data: savedJobs,
    });
  } catch (error) {
    console.error("Get saved job details error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load saved jobs",
    });
  }
};

export const saveJob = async (req: AuthRequest, res: Response) => {
  const { jobId } = req.params;

  if (typeof jobId !== "string") {
    return res.status(400).json({
      success: false,
      message: "Job ID is required",
    });
  }

  try {
    const job = await prisma.job.findUnique({
      where: { id: jobId },
      select: { id: true },
    });

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    await prisma.savedJob.upsert({
      where: {
        userId_jobId: {
          userId: req.user!.userId,
          jobId: job.id,
        },
      },
      create: {
        userId: req.user!.userId,
        jobId: job.id,
      },
      update: {},
    });

    return res.status(200).json({
      success: true,
      message: "Job saved successfully",
    });
  } catch (error) {
    console.error("Save job error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to save job",
    });
  }
};

export const unsaveJob = async (req: AuthRequest, res: Response) => {
  const { jobId } = req.params;

  if (typeof jobId !== "string") {
    return res.status(400).json({
      success: false,
      message: "Job ID is required",
    });
  }

  try {
    await prisma.savedJob.deleteMany({
      where: {
        userId: req.user!.userId,
        jobId,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Job removed from saved jobs",
    });
  } catch (error) {
    console.error("Remove saved job error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to remove saved job",
    });
  }
};
