import type { Request, Response } from "express";
import type {
  ApplicationStatus,
  JobType,
  Role,
} from "../generated/prisma/enums.js";
import prisma from "../lib/prisma.js";

const parseDateRange = (req: Request) => {
  const fromValue = req.query.from;
  const toValue = req.query.to;
  if (
    (fromValue !== undefined && typeof fromValue !== "string") ||
    (toValue !== undefined && typeof toValue !== "string")
  ) {
    return { error: "Please provide a valid date range." as const };
  }
  const from = typeof fromValue === "string" ? new Date(fromValue) : null;
  const to = typeof toValue === "string" ? new Date(toValue) : null;

  if (
    (from && Number.isNaN(from.getTime())) ||
    (to && Number.isNaN(to.getTime())) ||
    (from && to && from > to)
  ) {
    return { error: "Please provide a valid date range." as const };
  }

  const end = to ?? new Date();
  const start = from ?? new Date(end);
  if (!from) start.setUTCDate(start.getUTCDate() - 29);
  end.setUTCHours(23, 59, 59, 999);

  return {
    where: {
      gte: start,
      lte: end,
    },
  };
};

const respondWithError = (
  res: Response,
  error: unknown,
  message: string,
) => {
  console.error(message, error);
  return res.status(500).json({
    success: false,
    message: "Unable to load report data.",
  });
};

export const getAdminReportOverview = async (req: Request, res: Response) => {
  const range = parseDateRange(req);
  if ("error" in range) {
    return res.status(400).json({ success: false, message: range.error });
  }
  const createdAt = range.where;

  try {
    const [
      totalUsers,
      totalJobSeekers,
      totalEmployers,
      totalCompanies,
      totalJobs,
      totalApplications,
    ] = await Promise.all([
      prisma.user.count({ where: { createdAt } }),
      prisma.user.count({ where: { createdAt, role: "JOB_SEEKER" } }),
      prisma.user.count({ where: { createdAt, role: "EMPLOYER" } }),
      prisma.company.count({ where: { createdAt } }),
      prisma.job.count({ where: { createdAt } }),
      prisma.application.count({ where: { createdAt } }),
    ]);

    return res.json({
      success: true,
      data: {
        totalUsers,
        totalJobSeekers,
        totalEmployers,
        totalCompanies,
        totalJobs,
        totalApplications,
      },
    });
  } catch (error) {
    return respondWithError(res, error, "Admin report overview error:");
  }
};

export const getAdminUserReport = async (req: Request, res: Response) => {
  const range = parseDateRange(req);
  if ("error" in range) {
    return res.status(400).json({ success: false, message: range.error });
  }
  const createdAt = range.where;

  try {
    const [roles, activeUsers, inactiveUsers] = await Promise.all([
      prisma.user.groupBy({
        by: ["role"],
        where: { createdAt },
        _count: { _all: true },
      }),
      prisma.user.count({ where: { createdAt, isActive: true } }),
      prisma.user.count({ where: { createdAt, isActive: false } }),
    ]);
    const roleCounts = Object.fromEntries(
      roles.map((item) => [item.role, item._count._all]),
    ) as Partial<Record<Role, number>>;

    return res.json({
      success: true,
      data: {
        jobSeekers: roleCounts.JOB_SEEKER ?? 0,
        employers: roleCounts.EMPLOYER ?? 0,
        activeUsers,
        inactiveUsers,
      },
    });
  } catch (error) {
    return respondWithError(res, error, "Admin user report error:");
  }
};

export const getAdminJobReport = async (req: Request, res: Response) => {
  const range = parseDateRange(req);
  if ("error" in range) {
    return res.status(400).json({ success: false, message: range.error });
  }
  const createdAt = range.where;
  const now = new Date();

  try {
    const [activeJobs, inactiveJobs, expiredJobs, categories] =
      await Promise.all([
        prisma.job.count({
          where: {
            createdAt,
            isActive: true,
            OR: [{ expiresAt: null }, { expiresAt: { gt: now } }],
          },
        }),
        prisma.job.count({
          where: {
            createdAt,
            isActive: false,
            OR: [{ expiresAt: null }, { expiresAt: { gt: now } }],
          },
        }),
        prisma.job.count({
          where: { createdAt, expiresAt: { lte: now } },
        }),
        prisma.job.groupBy({
          by: ["jobType"],
          where: { createdAt },
          _count: { _all: true },
        }),
      ]);
    const jobsByCategory = Object.fromEntries(
      categories.map((item) => [item.jobType, item._count._all]),
    ) as Partial<Record<JobType, number>>;

    return res.json({
      success: true,
      data: {
        activeJobs,
        inactiveJobs,
        expiredJobs,
        jobsByCategory,
      },
    });
  } catch (error) {
    return respondWithError(res, error, "Admin job report error:");
  }
};

export const getAdminApplicationReport = async (
  req: Request,
  res: Response,
) => {
  const range = parseDateRange(req);
  if ("error" in range) {
    return res.status(400).json({ success: false, message: range.error });
  }

  try {
    const statuses = await prisma.application.groupBy({
      by: ["status"],
      where: { createdAt: range.where },
      _count: { _all: true },
    });
    const statusCounts = Object.fromEntries(
      statuses.map((item) => [item.status, item._count._all]),
    ) as Partial<Record<ApplicationStatus, number>>;

    return res.json({
      success: true,
      data: {
        pending: statusCounts.PENDING ?? 0,
        reviewed:
          (statusCounts.REVIEWED ?? 0) + (statusCounts.INTERVIEW ?? 0),
        shortlisted: statusCounts.SHORTLISTED ?? 0,
        rejected: statusCounts.REJECTED ?? 0,
        accepted: statusCounts.ACCEPTED ?? 0,
      },
    });
  } catch (error) {
    return respondWithError(res, error, "Admin application report error:");
  }
};

export const getAdminCompanyReport = async (req: Request, res: Response) => {
  const range = parseDateRange(req);
  if ("error" in range) {
    return res.status(400).json({ success: false, message: range.error });
  }
  const createdAt = range.where;

  try {
    const [totalCompanies, activeCompanies, inactiveCompanies] =
      await Promise.all([
        prisma.company.count({ where: { createdAt } }),
        prisma.company.count({ where: { createdAt, isActive: true } }),
        prisma.company.count({ where: { createdAt, isActive: false } }),
      ]);

    return res.json({
      success: true,
      data: { totalCompanies, activeCompanies, inactiveCompanies },
    });
  } catch (error) {
    return respondWithError(res, error, "Admin company report error:");
  }
};
