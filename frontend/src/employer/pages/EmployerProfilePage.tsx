
import { useEffect, useState } from "react";
import api from "../../services/api";
import { Building2, Globe, MapPin, CalendarDays, RefreshCw } from "lucide-react";

interface Company {
  id: string;
  name: string;
  description: string | null;
  website: string | null;
  location: string | null;
  logo: string | null;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

const EmployerProfilePage = () => {
  const [company, setCompany] = useState<Company | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchCompanyProfile = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/companies/me");

      setCompany(response.data.data);
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : "Something went wrong.";

      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchCompanyProfile();
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#F8F9FB] p-6">
        <div className="mx-auto max-w-[1280px]">
          <div className="animate-pulse rounded-2xl bg-white p-8 shadow-sm">
            <div className="h-7 w-48 rounded bg-slate-200" />
            <div className="mt-5 h-4 w-72 rounded bg-slate-200" />
            <div className="mt-8 h-40 rounded-xl bg-slate-100" />
          </div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-[#F8F9FB] p-6">
        <div className="mx-auto max-w-[1280px]">
          <div className="rounded-2xl border border-red-100 bg-white p-8">
            <h2 className="text-lg font-semibold text-red-600">
              Unable to load company profile
            </h2>

            <p className="mt-2 text-sm text-slate-500">{error}</p>

            <button
              onClick={() => void fetchCompanyProfile()}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
            >
              <RefreshCw size={16} />
              Try Again
            </button>
          </div>
        </div>
      </main>
    );
  }

  if (!company) {
    return (
      <main className="min-h-screen bg-[#F8F9FB] p-6">
        <div className="mx-auto max-w-[1280px] rounded-2xl bg-white p-8 text-center shadow-sm">
          <Building2 className="mx-auto h-12 w-12 text-slate-400" />

          <h2 className="mt-4 text-xl font-semibold text-slate-800">
            Company Profile Not Found
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Please create your company profile to display your information here.
          </p>
        </div>
      </main>
    );
  }

  const createdDate = new Date(company.createdAt).toLocaleDateString(
    "en-IN",
    {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <main className="min-h-screen bg-[#F8F9FB] p-6 text-[#1E293B]">
      <div className="mx-auto max-w-[1280px]">

        {/* Page Header */}
        <section className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-[#0F172A]">
              My Profile
            </h1>

            <p className="mt-2 text-sm text-[#64748B]">
              Manage your company profile and employer information.
            </p>
          </div>

          <button
            onClick={() => void fetchCompanyProfile()}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </section>

        {/* Company Profile Card */}
        <section className="mb-6 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

            {/* Company Logo */}
            <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-indigo-50">
              {company.logo ? (
                <img
                  src={company.logo}
                  alt={`${company.name} logo`}
                  className="h-full w-full object-cover"
                />
              ) : (
                <Building2 size={42} className="text-indigo-600" />
              )}
            </div>

            {/* Company Info */}
            <div className="min-w-0 flex-1">
              <h2 className="text-2xl font-bold text-[#0F172A]">
                {company.name}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                {company.location || "Location not provided"}
              </p>

              <div className="mt-4 flex flex-wrap gap-3">
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  Company Active
                </span>

                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                  Employer Account
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Company Details */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

          {/* Left Content */}
          <section className="space-y-6 lg:col-span-2">

            {/* About Company */}
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="text-lg font-bold text-[#0F172A]">
                About Company
              </h3>

              <p className="mt-4 whitespace-pre-line text-sm leading-7 text-slate-600">
                {company.description || "No company description provided."}
              </p>
            </div>

            {/* Company Information */}
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="text-lg font-bold text-[#0F172A]">
                Company Information
              </h3>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">

                {/* Company Name */}
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Company Name
                  </p>

                  <div className="mt-2 flex items-center gap-2">
                    <Building2 size={18} className="text-indigo-500" />
                    <p className="text-sm font-semibold text-slate-800">
                      {company.name}
                    </p>
                  </div>
                </div>

                {/* Location */}
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Location
                  </p>

                  <div className="mt-2 flex items-center gap-2">
                    <MapPin size={18} className="text-indigo-500" />
                    <p className="text-sm font-semibold text-slate-800">
                      {company.location || "Not provided"}
                    </p>
                  </div>
                </div>

                {/* Website */}
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Website
                  </p>

                  <div className="mt-2 flex items-center gap-2">
                    <Globe size={18} className="text-indigo-500" />

                    {company.website ? (
                      <a
                        href={company.website}
                        target="_blank"
                        rel="noreferrer"
                        className="break-all text-sm font-semibold text-indigo-600 hover:underline"
                      >
                        {company.website}
                      </a>
                    ) : (
                      <span className="text-sm text-slate-500">
                        Not provided
                      </span>
                    )}
                  </div>
                </div>

                {/* Created Date */}
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Created On
                  </p>

                  <div className="mt-2 flex items-center gap-2">
                    <CalendarDays size={18} className="text-indigo-500" />
                    <p className="text-sm font-semibold text-slate-800">
                      {createdDate}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Right Sidebar */}
          <aside>
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-[#0F172A]">
                Profile Overview
              </h3>

              <div className="mt-5 space-y-4">
                <div>
                  <p className="text-xs text-slate-400">
                    Profile Status
                  </p>
                  <p className="mt-1 text-sm font-semibold text-emerald-600">
                    Available
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <p className="text-xs text-slate-400">
                    Company ID
                  </p>
                  <p className="mt-1 break-all text-xs font-medium text-slate-700">
                    {company.id}
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <p className="text-xs text-slate-400">
                    Last Updated
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {new Date(company.updatedAt).toLocaleDateString("en-IN")}
                  </p>
                </div>
              </div>
            </div>
          </aside>

        </div>
      </div>
    </main>
  );
};

export default EmployerProfilePage;
