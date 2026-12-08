import type { Response } from "express";
import { z } from "zod";
import prisma from "../lib/prisma.js";
import type { AuthRequest } from "../middleware/auth.middleware.js";
import { getPlatformSettings } from "../utils/platformSettings.js";

const companySchema = z.object({
  name: z.string().trim().min(1).max(160),
  description: z.string().trim().max(3000).nullable().optional(),
  website: z.union([z.string().url(), z.literal("")]).optional(),
  location: z.string().trim().max(160).optional(),
  logo: z.union([z.string().url(), z.literal("")]).optional(),
});

export const createMyCompany = async (
  req: AuthRequest,
  res: Response,
) => {
  const parsed = companySchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      message: "Please check the company details",
      errors: parsed.error.flatten().fieldErrors,
    });
  }

  try {
    const settings = await getPlatformSettings();
    const company = await prisma.company.upsert({
      where: {
        userId: req.user!.userId,
      },
      create: {
        name: parsed.data.name,
        description: parsed.data.description ?? null,
        website: parsed.data.website || null,
        location: parsed.data.location || null,
        logo: parsed.data.logo || null,
        userId: req.user!.userId,
        isActive: !settings.companyApproval,
      },
      update: {
        name: parsed.data.name,
        description: parsed.data.description ?? null,
        website: parsed.data.website || null,
        location: parsed.data.location || null,
        logo: parsed.data.logo || null,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Company profile saved successfully",
      data: company,
    });
  } catch (error) {
    console.error("Create company profile error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to save company profile",
    });
  }
};


export const getMyCompany = async (
  req: AuthRequest,
  res: Response,
) => {
  try {
    const company = await prisma.company.findUnique({
      where: {
        userId: req.user!.userId,
      },
    });

    if (!company) {
      return res.status(404).json({
        success: false,
        message: "No company is linked to your employer account.",
      });
    }

    return res.status(200).json({
      success: true,
      data: company,
    });
  } catch (error) {
    console.error("Get my company error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load company profile",
    });
  }
};



// Get all public companies
export const getCompanies = async (
  _req: AuthRequest,
  res: Response,
) => {
  try {
    const companies = await prisma.company.findMany({
      where: {
        isActive: true,
        jobs: {
          some: {
            isActive: true,
          },
        },
      },
      select: {
        id: true,
        name: true,
        description: true,
        website: true,
        location: true,
        logo: true,
        createdAt: true,
        _count: {
          select: {
            jobs: {
              where: {
                isActive: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.status(200).json({
      success: true,
      count: companies.length,
      data: companies,
    });
  } catch (error) {
    console.error("Get companies error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch companies",
    });
  }
};


// Get public company details with active jobs
export const getCompanyById = async (
  req: AuthRequest,
  res: Response,
) => {
  try {
    const company = await prisma.company.findUnique({
      where: {
        id: req.params.id,
        isActive: true,
      },
      select: {
        id: true,
        name: true,
        description: true,
        website: true,
        location: true,
        logo: true,
        createdAt: true,
        jobs: {
          where: {
            isActive: true,
          },
          orderBy: {
            createdAt: "desc",
          },
        },
      },
    });

    if (!company) {
      return res.status(404).json({
        success: false,
        message: "Company not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: company,
    });
  } catch (error) {
    console.error("Get company details error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch company details",
    });
  }
};

