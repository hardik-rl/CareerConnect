import bcrypt from "bcrypt";
import type { Response } from "express";
import { z } from "zod";
import type { AuthRequest } from "../middleware/auth.middleware.js";
import prisma from "../lib/prisma.js";
import {
  getPasswordPolicyError,
  getPlatformSettings,
  savePlatformSettings,
} from "../utils/platformSettings.js";

const settingsSchema = z.object({
  siteName: z.string().trim().min(1).max(100),
  siteLogo: z.union([z.string().url(), z.literal("")]),
  supportEmail: z.string().trim().email(),
  siteInfo: z.string().trim().max(2000),
  allowRegistration: z.boolean(),
  employerRegistration: z.boolean(),
  jobSeekerRegistration: z.boolean(),
  jobApproval: z.boolean(),
  jobExpiryDays: z.number().int().min(1).max(365),
  jobPublishing: z.boolean(),
  companyApproval: z.boolean(),
  emailNotifications: z.boolean(),
  applicationNotifications: z.boolean(),
  employerNotifications: z.boolean(),
  jobSeekerNotifications: z.boolean(),
  passwordMinLength: z.number().int().min(8).max(64),
  passwordRequireUppercase: z.boolean(),
  passwordRequireNumber: z.boolean(),
  passwordRequireSpecial: z.boolean(),
  sessionDurationDays: z.number().int().min(1).max(30),
  adminSecurityAlerts: z.boolean(),
});

const profileSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email(),
});

export const getAdminSettings = async (_req: AuthRequest, res: Response) => {
  try {
    const [settings, profile] = await Promise.all([
      getPlatformSettings(),
      prisma.user.findUnique({
        where: { id: _req.user!.userId },
        select: { id: true, name: true, email: true },
      }),
    ]);
    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Administrator account was not found.",
      });
    }
    return res.json({ success: true, data: { settings, profile } });
  } catch (error) {
    console.error("Get admin settings error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to load administrator settings.",
    });
  }
};

export const updateAdminSettings = async (
  req: AuthRequest,
  res: Response,
) => {
  const parsed = settingsSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      message: "Please check the settings and try again.",
      errors: parsed.error.flatten().fieldErrors,
    });
  }

  try {
    await savePlatformSettings(parsed.data);
    return res.json({
      success: true,
      message: "Platform settings saved.",
      data: parsed.data,
    });
  } catch (error) {
    console.error("Update admin settings error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to save platform settings.",
    });
  }
};

export const updateAdminProfile = async (
  req: AuthRequest,
  res: Response,
) => {
  const parsed = profileSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      message: "Enter a valid name and email address.",
    });
  }

  try {
    const existing = await prisma.user.findUnique({
      where: { email: parsed.data.email },
      select: { id: true },
    });
    if (existing && existing.id !== req.user!.userId) {
      return res.status(409).json({
        success: false,
        message: "That email address is already in use.",
      });
    }

    const profile = await prisma.user.update({
      where: { id: req.user!.userId },
      data: parsed.data,
      select: { id: true, name: true, email: true },
    });
    return res.json({
      success: true,
      message: "Administrator profile updated.",
      data: profile,
    });
  } catch (error) {
    console.error("Update admin profile error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to update administrator profile.",
    });
  }
};

const passwordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(1),
});

export const updateAdminPassword = async (
  req: AuthRequest,
  res: Response,
) => {
  const parsed = passwordSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      message: "Current and new passwords are required.",
    });
  }

  try {
    const admin = await prisma.user.findUnique({
      where: { id: req.user!.userId },
      select: { password: true },
    });
    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Administrator account was not found.",
      });
    }
    if (!(await bcrypt.compare(parsed.data.currentPassword, admin.password))) {
      return res.status(400).json({
        success: false,
        message: "Current password is incorrect.",
      });
    }

    const settings = await getPlatformSettings();
    const policyError = getPasswordPolicyError(
      parsed.data.newPassword,
      settings,
    );
    if (policyError) {
      return res.status(400).json({ success: false, message: policyError });
    }
    if (parsed.data.currentPassword === parsed.data.newPassword) {
      return res.status(400).json({
        success: false,
        message: "Choose a new password different from your current password.",
      });
    }

    await prisma.user.update({
      where: { id: req.user!.userId },
      data: { password: await bcrypt.hash(parsed.data.newPassword, 12) },
    });
    return res.json({ success: true, message: "Password updated." });
  } catch (error) {
    console.error("Update admin password error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to update administrator password.",
    });
  }
};
