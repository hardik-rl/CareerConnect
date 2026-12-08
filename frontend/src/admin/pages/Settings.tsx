import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { useHeader } from "../context/HeaderContext";
import api from "../../services/api";

interface PlatformSettings {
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

interface AdminProfile {
  id: string;
  name: string;
  email: string;
}

const DEFAULT_SETTINGS: PlatformSettings = {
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

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-xl border border-[#E8EBF2] bg-white p-5 shadow-sm sm:p-7">
      <h2 className="text-lg font-bold text-[#1f2937]">{title}</h2>
      {description && <p className="mt-1 text-sm text-[#667085]">{description}</p>}
      <div className="mt-6 space-y-5">{children}</div>
    </section>
  );
}

function TextField({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="block text-sm font-medium text-[#344054]">
      {label}
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="mt-2 block w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm text-[#1f2937] outline-none focus:border-[#5B5CE2] focus:ring-2 focus:ring-[#5B5CE2]/10"
      />
    </label>
  );
}

function NumberField({
  label,
  value,
  min,
  max,
  onChange,
  suffix,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
  suffix?: string;
}) {
  return (
    <label className="block text-sm font-medium text-[#344054]">
      {label}
      <div className="mt-2 flex items-center gap-2">
        <input
          type="number"
          value={value}
          min={min}
          max={max}
          onChange={(event) => onChange(Number(event.target.value))}
          className="w-full max-w-xs rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm text-[#1f2937] outline-none focus:border-[#5B5CE2] focus:ring-2 focus:ring-[#5B5CE2]/10"
        />
        {suffix && <span className="text-sm text-[#667085]">{suffix}</span>}
      </div>
    </label>
  );
}

function Toggle({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-5">
      <span>
        <span className="block text-sm font-semibold text-[#344054]">{label}</span>
        {description && (
          <span className="mt-1 block text-xs leading-5 text-[#667085]">
            {description}
          </span>
        )}
      </span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="mt-0.5 h-5 w-5 shrink-0 accent-[#5B5CE2]"
      />
    </label>
  );
}

export default function SettingsPage() {
  const { setHeader } = useHeader();
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [profile, setProfile] = useState<AdminProfile>({ id: "", name: "", email: "" });
  const [passwords, setPasswords] = useState({ currentPassword: "", newPassword: "" });
  const [loading, setLoading] = useState(true);
  const [savingSettings, setSavingSettings] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    setHeader("Settings", "Configure platform, security and administrator preferences");
  }, [setHeader]);

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const response = await api.get("/admin/settings");
        setSettings({ ...DEFAULT_SETTINGS, ...response.data.data.settings });
        setProfile(response.data.data.profile);
      } catch (requestError) {
        console.error("Failed to load admin settings:", requestError);
        setError("Unable to load settings. Please refresh and try again.");
      } finally {
        setLoading(false);
      }
    };
    void loadSettings();
  }, []);

  const updateSetting = <K extends keyof PlatformSettings>(
    key: K,
    value: PlatformSettings[K],
  ) => setSettings((current) => ({ ...current, [key]: value }));

  const saveSettings = async () => {
    setSavingSettings(true);
    setError("");
    setMessage("");
    try {
      const response = await api.put("/admin/settings", settings);
      setSettings(response.data.data);
      setMessage("Platform settings saved successfully.");
    } catch (requestError) {
      console.error("Failed to save admin settings:", requestError);
      setError(
        "Unable to save settings. Check the email, logo URL, and numeric limits.",
      );
    } finally {
      setSavingSettings(false);
    }
  };

  const saveProfile = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSavingProfile(true);
    setError("");
    setMessage("");
    try {
      const response = await api.put("/admin/settings/profile", {
        name: profile.name,
        email: profile.email,
      });
      setProfile(response.data.data);
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        try {
          const user = JSON.parse(storedUser) as Record<string, unknown>;
          localStorage.setItem(
            "user",
            JSON.stringify({ ...user, ...response.data.data }),
          );
        } catch (storageError) {
          console.error("Could not update cached admin profile:", storageError);
        }
      }
      setMessage("Administrator profile updated.");
    } catch (requestError) {
      console.error("Failed to update administrator profile:", requestError);
      setError("Unable to update profile. The email may already be in use.");
    } finally {
      setSavingProfile(false);
    }
  };

  const changePassword = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSavingPassword(true);
    setError("");
    setMessage("");
    try {
      const response = await api.put("/admin/settings/password", passwords);
      setPasswords({ currentPassword: "", newPassword: "" });
      setMessage(response.data.message || "Password updated.");
    } catch (requestError) {
      console.error("Failed to change administrator password:", requestError);
      setError("Unable to change password. Check your current password and policy requirements.");
    } finally {
      setSavingPassword(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#F7F8FC] px-4 py-8 sm:px-8">
        <div className="mx-auto max-w-4xl space-y-5">
          {[1, 2, 3].map((item) => (
            <div key={item} className="h-40 animate-pulse rounded-xl bg-white" />
          ))}
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F8FC] px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-4xl space-y-6">
        {error && (
          <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}
        {message && (
          <div role="status" className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
            {message}
          </div>
        )}

        <Section title="General settings" description="Public-facing platform identity and support information.">
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField label="Website name" value={settings.siteName} onChange={(value) => updateSetting("siteName", value)} />
            <TextField label="Support email" type="email" value={settings.supportEmail} onChange={(value) => updateSetting("supportEmail", value)} />
          </div>
          <TextField label="Website logo URL" type="url" value={settings.siteLogo} onChange={(value) => updateSetting("siteLogo", value)} placeholder="https://example.com/logo.png" />
          <label className="block text-sm font-medium text-[#344054]">
            Website information
            <textarea
              value={settings.siteInfo}
              onChange={(event) => updateSetting("siteInfo", event.target.value)}
              rows={3}
              maxLength={2000}
              className="mt-2 block w-full rounded-lg border border-[#D0D5DD] px-3.5 py-2.5 text-sm text-[#1f2937] outline-none focus:border-[#5B5CE2] focus:ring-2 focus:ring-[#5B5CE2]/10"
            />
          </label>
        </Section>

        <Section title="Registration settings">
          <Toggle label="Allow new registrations" checked={settings.allowRegistration} onChange={(value) => updateSetting("allowRegistration", value)} />
          <Toggle label="Employer registration" checked={settings.employerRegistration} onChange={(value) => updateSetting("employerRegistration", value)} />
          <Toggle label="Job seeker registration" checked={settings.jobSeekerRegistration} onChange={(value) => updateSetting("jobSeekerRegistration", value)} />
        </Section>

        <Section title="Job settings" description="New jobs are hidden from job seekers until they are published.">
          <Toggle label="Require admin approval" checked={settings.jobApproval} onChange={(value) => updateSetting("jobApproval", value)} />
          <Toggle label="Allow job publishing" description="When disabled, newly created jobs remain unpublished." checked={settings.jobPublishing} onChange={(value) => updateSetting("jobPublishing", value)} />
          <NumberField label="Job expiry period" suffix="days" min={1} max={365} value={settings.jobExpiryDays} onChange={(value) => updateSetting("jobExpiryDays", value)} />
        </Section>

        <Section title="Company settings" description="Company activation and deactivation are available in the Companies admin module.">
          <Toggle label="Require company approval" description="New company profiles start inactive until an admin activates them." checked={settings.companyApproval} onChange={(value) => updateSetting("companyApproval", value)} />
        </Section>

        <Section title="Notification settings" description="Notification preferences are stored for the platform.">
          <Toggle label="Email notifications" checked={settings.emailNotifications} onChange={(value) => updateSetting("emailNotifications", value)} />
          <Toggle label="Application notifications" checked={settings.applicationNotifications} onChange={(value) => updateSetting("applicationNotifications", value)} />
          <Toggle label="Employer notifications" checked={settings.employerNotifications} onChange={(value) => updateSetting("employerNotifications", value)} />
          <Toggle label="Job seeker notifications" checked={settings.jobSeekerNotifications} onChange={(value) => updateSetting("jobSeekerNotifications", value)} />
        </Section>

        <Section title="Security settings">
          <NumberField label="Minimum password length" suffix="characters" min={8} max={64} value={settings.passwordMinLength} onChange={(value) => updateSetting("passwordMinLength", value)} />
          <Toggle label="Require an uppercase letter" checked={settings.passwordRequireUppercase} onChange={(value) => updateSetting("passwordRequireUppercase", value)} />
          <Toggle label="Require a number" checked={settings.passwordRequireNumber} onChange={(value) => updateSetting("passwordRequireNumber", value)} />
          <Toggle label="Require a special character" checked={settings.passwordRequireSpecial} onChange={(value) => updateSetting("passwordRequireSpecial", value)} />
          <NumberField label="Session duration" suffix="days" min={1} max={30} value={settings.sessionDurationDays} onChange={(value) => updateSetting("sessionDurationDays", value)} />
          <Toggle label="Admin security alerts" description="Preference for administrator security notifications." checked={settings.adminSecurityAlerts} onChange={(value) => updateSetting("adminSecurityAlerts", value)} />
        </Section>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => void saveSettings()}
            disabled={savingSettings}
            className="rounded-lg bg-[#5B5CE2] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#4F50D6] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {savingSettings ? "Saving..." : "Save platform settings"}
          </button>
        </div>

        <Section title="Admin profile">
          <form onSubmit={saveProfile} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField label="Name" value={profile.name} onChange={(value) => setProfile((current) => ({ ...current, name: value }))} />
              <TextField label="Email" type="email" value={profile.email} onChange={(value) => setProfile((current) => ({ ...current, email: value }))} />
            </div>
            <button type="submit" disabled={savingProfile} className="rounded-lg border border-[#D0D5DD] px-4 py-2.5 text-sm font-semibold text-[#344054] hover:bg-[#F9FAFB] disabled:opacity-60">
              {savingProfile ? "Updating..." : "Update profile"}
            </button>
          </form>
        </Section>

        <Section title="Change password">
          <form onSubmit={changePassword} className="space-y-5">
            <TextField label="Current password" type="password" value={passwords.currentPassword} onChange={(value) => setPasswords((current) => ({ ...current, currentPassword: value }))} />
            <TextField label="New password" type="password" value={passwords.newPassword} onChange={(value) => setPasswords((current) => ({ ...current, newPassword: value }))} />
            <p className="text-xs text-[#667085]">
              Minimum {settings.passwordMinLength} characters
              {settings.passwordRequireUppercase ? ", one uppercase letter" : ""}
              {settings.passwordRequireNumber ? ", one number" : ""}
              {settings.passwordRequireSpecial ? ", one special character" : ""}.
            </p>
            <button type="submit" disabled={savingPassword} className="rounded-lg border border-[#D0D5DD] px-4 py-2.5 text-sm font-semibold text-[#344054] hover:bg-[#F9FAFB] disabled:opacity-60">
              {savingPassword ? "Updating..." : "Change password"}
            </button>
          </form>
        </Section>
      </div>
    </main>
  );
}
