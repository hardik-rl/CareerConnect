import prisma from "../lib/prisma.js";

export interface PlatformSettings {
  siteName: string;
  siteLogo: string;
  supportEmail: string;
  siteInfo: string;
  allowRegistration: boolean;
  employerRegistration: boolean;
  jobSeekerRegistration: boolean;
  jobApproval: boolean;
  jobExpiryDays: number;
  jobPublishing: boolean;
  companyApproval: boolean;
  emailNotifications: boolean;
  applicationNotifications: boolean;
  employerNotifications: boolean;
  jobSeekerNotifications: boolean;
  passwordMinLength: number;
  passwordRequireUppercase: boolean;
  passwordRequireNumber: boolean;
  passwordRequireSpecial: boolean;
  sessionDurationDays: number;
  adminSecurityAlerts: boolean;
}

export const DEFAULT_PLATFORM_SETTINGS: PlatformSettings = {
  siteName: "CareerConnect",
  siteLogo: "",
  supportEmail: "support@careerconnect.com",
  siteInfo: "",
  allowRegistration: true,
  employerRegistration: true,
  jobSeekerRegistration: true,
  jobApproval: false,
  jobExpiryDays: 30,
  jobPublishing: true,
  companyApproval: false,
  emailNotifications: true,
  applicationNotifications: true,
  employerNotifications: true,
  jobSeekerNotifications: true,
  passwordMinLength: 8,
  passwordRequireUppercase: false,
  passwordRequireNumber: false,
  passwordRequireSpecial: false,
  sessionDurationDays: 7,
  adminSecurityAlerts: true,
};

const settingKeys = Object.keys(DEFAULT_PLATFORM_SETTINGS) as Array<
  keyof PlatformSettings
>;

export const getPlatformSettings = async (): Promise<PlatformSettings> => {
  const rows = await prisma.systemSetting.findMany({
    where: { key: { in: settingKeys } },
    select: { key: true, value: true },
  });
  const settings = { ...DEFAULT_PLATFORM_SETTINGS };

  for (const row of rows) {
    const key = row.key as keyof PlatformSettings;
    try {
      (settings as Record<keyof PlatformSettings, unknown>)[key] =
        JSON.parse(row.value);
    } catch (error) {
      console.error(`Invalid stored platform setting "${row.key}":`, error);
      throw new Error(`Invalid stored platform setting "${row.key}".`);
    }
  }

  return settings;
};

export const savePlatformSettings = async (
  settings: PlatformSettings,
): Promise<void> => {
  await prisma.$transaction(
    settingKeys.map((key) =>
      prisma.systemSetting.upsert({
        where: { key },
        create: { key, value: JSON.stringify(settings[key]) },
        update: { value: JSON.stringify(settings[key]) },
      }),
    ),
  );
};

export const getPasswordPolicyError = (
  password: string,
  settings: PlatformSettings,
): string | null => {
  if (password.length < settings.passwordMinLength) {
    return `Password must be at least ${settings.passwordMinLength} characters long.`;
  }
  if (settings.passwordRequireUppercase && !/[A-Z]/.test(password)) {
    return "Password must include at least one uppercase letter.";
  }
  if (settings.passwordRequireNumber && !/[0-9]/.test(password)) {
    return "Password must include at least one number.";
  }
  if (
    settings.passwordRequireSpecial &&
    !/[^A-Za-z0-9]/.test(password)
  ) {
    return "Password must include at least one special character.";
  }
  return null;
};
