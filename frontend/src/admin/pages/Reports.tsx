import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import axios from "axios";
import { Download, Printer, RefreshCw } from "lucide-react";
import { useHeader } from "../context/HeaderContext";
import api from "../../services/api";

type ReportRange = "7" | "30" | "90" | "custom";
type CountMap = Record<string, number>;

interface OverviewReport {
  totalUsers: number;
  totalJobSeekers: number;
  totalEmployers: number;
  totalCompanies: number;
  totalJobs: number;
  totalApplications: number;
}

interface UserReport {
  jobSeekers: number;
  employers: number;
  activeUsers: number;
  inactiveUsers: number;
}

interface JobReport {
  activeJobs: number;
  inactiveJobs: number;
  expiredJobs: number;
  jobsByCategory: CountMap;
}

interface ApplicationReport {
  pending: number;
  reviewed: number;
  shortlisted: number;
  rejected: number;
  accepted: number;
}

interface CompanyReport {
  totalCompanies: number;
  activeCompanies: number;
  inactiveCompanies: number;
}

interface ReportsData {
  overview: OverviewReport;
  users: UserReport;
  jobs: JobReport;
  applications: ApplicationReport;
  companies: CompanyReport;
}

const toDateInputValue = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const today = () => toDateInputValue(new Date());
const daysAgo = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() - (days - 1));
  return toDateInputValue(date);
};

const EMPTY_REPORTS: ReportsData = {
  overview: {
    totalUsers: 0,
    totalJobSeekers: 0,
    totalEmployers: 0,
    totalCompanies: 0,
    totalJobs: 0,
    totalApplications: 0,
  },
  users: { jobSeekers: 0, employers: 0, activeUsers: 0, inactiveUsers: 0 },
  jobs: { activeJobs: 0, inactiveJobs: 0, expiredJobs: 0, jobsByCategory: {} },
  applications: {
    pending: 0,
    reviewed: 0,
    shortlisted: 0,
    rejected: 0,
    accepted: 0,
  },
  companies: { totalCompanies: 0, activeCompanies: 0, inactiveCompanies: 0 },
};

const numberFormat = new Intl.NumberFormat("en-IN");
const formatLabel = (value: string) =>
  value
    .toLowerCase()
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");

function MetricCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl border border-[#E8EBF2] bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-[#71809A]">{label}</p>
      <p className="mt-2 text-2xl font-bold text-[#1f2937]">
        {numberFormat.format(value)}
      </p>
    </div>
  );
}

function ReportSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-xl border border-[#E8EBF2] bg-white p-5 shadow-sm sm:p-6">
      <h2 className="mb-5 text-lg font-bold text-[#1f2937]">{title}</h2>
      {children}
    </section>
  );
}

function BarList({ items }: { items: Array<[string, number]> }) {
  const max = Math.max(1, ...items.map(([, value]) => value));
  if (!items.length) {
    return <p className="text-sm text-[#71809A]">No data for this period.</p>;
  }
  return (
    <div className="space-y-4">
      {items.map(([label, value]) => (
        <div key={label}>
          <div className="mb-1.5 flex justify-between gap-4 text-sm">
            <span className="text-[#475467]">{formatLabel(label)}</span>
            <span className="font-semibold text-[#1f2937]">
              {numberFormat.format(value)}
            </span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-[#EEF0FF]">
            <div
              className="h-full rounded-full bg-[#5B5CE2]"
              style={{ width: `${(value / max) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ReportsPage() {
  const { setHeader } = useHeader();
  const [range, setRange] = useState<ReportRange>("7");
  const [customFrom, setCustomFrom] = useState(daysAgo(7));
  const [customTo, setCustomTo] = useState(today());
  const [reports, setReports] = useState<ReportsData>(EMPTY_REPORTS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setHeader("Reports", "Monitor platform performance and analytics");
  }, [setHeader]);

  const dateRange = useMemo(() => {
    if (range === "custom") return { from: customFrom, to: customTo };
    const days = Number(range);
    return { from: daysAgo(days), to: today() };
  }, [range, customFrom, customTo]);
  const dateRangeError =
    range === "custom" && (!dateRange.from || !dateRange.to)
      ? "Select both a start date and an end date."
      : dateRange.from > dateRange.to
        ? "The start date must be on or before the end date."
        : "";

  const fetchReports = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = { from: dateRange.from, to: dateRange.to };
      const endpoints = [
        "overview",
        "users",
        "jobs",
        "applications",
        "companies",
      ] as const;
      const responses = await Promise.all(
        endpoints.map((endpoint) =>
          api.get(`/admin/reports/${endpoint}`, { params }),
        ),
      );
      setReports({
        overview: responses[0].data.data,
        users: responses[1].data.data,
        jobs: responses[2].data.data,
        applications: responses[3].data.data,
        companies: responses[4].data.data,
      });
    } catch (requestError) {
      console.error("Failed to load admin reports:", requestError);
      if (axios.isAxiosError<{ message?: string }>(requestError)) {
        const status = requestError.response?.status;
        const serverMessage = requestError.response?.data?.message;
        if (status === 401) {
          setError("Your admin session has expired. Please sign in again.");
        } else if (status === 403) {
          setError("This account does not have permission to view admin reports.");
        } else {
          setError(
            serverMessage
              ? `Unable to load reports: ${serverMessage}`
              : `Unable to load reports${status ? ` (HTTP ${status})` : ""}. Please try again.`,
          );
        }
      } else {
        setError(
          requestError instanceof Error
            ? `Unable to load reports: ${requestError.message}`
            : "Unable to load reports. Please try again.",
        );
      }
    } finally {
      setLoading(false);
    }
  }, [dateRange]);

  useEffect(() => {
    if (dateRangeError) return;
    void fetchReports();
  }, [dateRange, dateRangeError, fetchReports]);

  const exportCsv = () => {
    const rows: Array<[string, string | number]> = [
      ["Report period", `${dateRange.from} to ${dateRange.to}`],
      ["Total users", reports.overview.totalUsers],
      ["Job seekers", reports.overview.totalJobSeekers],
      ["Employers", reports.overview.totalEmployers],
      ["Total companies", reports.overview.totalCompanies],
      ["Total jobs", reports.overview.totalJobs],
      ["Total applications", reports.overview.totalApplications],
      ["Active users", reports.users.activeUsers],
      ["Inactive users", reports.users.inactiveUsers],
      ["Active jobs", reports.jobs.activeJobs],
      ["Inactive jobs", reports.jobs.inactiveJobs],
      ["Expired jobs", reports.jobs.expiredJobs],
      ["Pending applications", reports.applications.pending],
      ["Reviewed applications", reports.applications.reviewed],
      ["Shortlisted applications", reports.applications.shortlisted],
      ["Rejected applications", reports.applications.rejected],
      ["Accepted applications", reports.applications.accepted],
      ["Active companies", reports.companies.activeCompanies],
      ["Inactive companies", reports.companies.inactiveCompanies],
      ...Object.entries(reports.jobs.jobsByCategory).map(([category, count]) => [
        `Jobs - ${formatLabel(category)}`,
        count,
      ] as [string, number]),
    ];
    const escapeCell = (value: string | number) =>
      `"${String(value).replaceAll('"', '""')}"`;
    const csv = [
      "Metric,Value",
      ...rows.map(([label, value]) => `${escapeCell(label)},${escapeCell(value)}`),
    ].join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `careerconnect-reports-${dateRange.from}-to-${dateRange.to}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const overviewCards: Array<[string, number]> = [
    ["Total Users", reports.overview.totalUsers],
    ["Job Seekers", reports.overview.totalJobSeekers],
    ["Employers", reports.overview.totalEmployers],
    ["Companies", reports.overview.totalCompanies],
    ["Jobs", reports.overview.totalJobs],
    ["Applications", reports.overview.totalApplications],
  ];

  return (
    <main className="min-h-screen bg-[#F7F8FC] px-4 py-8 sm:px-8 print:bg-white print:px-0">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col gap-4 rounded-xl border border-[#E8EBF2] bg-white p-5 shadow-sm sm:flex-row sm:items-end sm:justify-between print:hidden">
          <div>
            <h2 className="text-lg font-bold text-[#1f2937]">Report period</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {(["7", "30", "90", "custom"] as const).map((value) => {
                const label =
                  value === "custom"
                    ? "Custom dates"
                    : `Last ${value === "90" ? "3 Months" : `${value} Days`}`;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setRange(value)}
                    aria-pressed={range === value}
                    className={`rounded-lg px-3 py-2 text-sm font-semibold ${
                      range === value
                        ? "bg-[#5B5CE2] text-white"
                        : "bg-[#F1F3F9] text-[#475467] hover:bg-[#E5E7EB]"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
          {range === "custom" && (
            <div className="flex flex-wrap gap-3">
              <label className="text-xs font-medium text-[#667085]">
                From
                <input
                  type="date"
                  value={customFrom}
                  max={customTo || today()}
                  onChange={(event) => setCustomFrom(event.target.value)}
                  className="mt-1 block rounded-lg border border-[#D0D5DD] px-3 py-2 text-sm text-[#1f2937]"
                />
              </label>
              <label className="text-xs font-medium text-[#667085]">
                To
                <input
                  type="date"
                  value={customTo}
                  min={customFrom}
                  max={today()}
                  onChange={(event) => setCustomTo(event.target.value)}
                  className="mt-1 block rounded-lg border border-[#D0D5DD] px-3 py-2 text-sm text-[#1f2937]"
                />
              </label>
            </div>
          )}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={exportCsv}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-lg border border-[#D0D5DD] px-4 py-2.5 text-sm font-semibold text-[#344054] hover:bg-[#F9FAFB] disabled:opacity-50"
            >
              <Download size={16} /> CSV
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-lg bg-[#1f2937] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#111827] disabled:opacity-50"
            >
              <Printer size={16} /> PDF / Print
            </button>
          </div>
        </div>

        <p className="text-sm text-[#667085]">
          Showing activity created between {dateRange.from} and {dateRange.to}.
        </p>

        {(dateRangeError || error) && (
          <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <div className="flex items-center justify-between gap-4">
              <span>{dateRangeError || error}</span>
              <button
                type="button"
                onClick={() => void fetchReports()}
                className="inline-flex items-center gap-2 font-semibold"
              >
                <RefreshCw size={15} /> Retry
              </button>
            </div>
          </div>
        )}

        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, index) => (
              <div key={index} className="h-24 animate-pulse rounded-xl bg-white" />
            ))}
          </div>
        ) : !error ? (
          <>
            <section>
              <h2 className="mb-3 text-lg font-bold text-[#1f2937]">Overview</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {overviewCards.map(([label, value]) => (
                  <MetricCard key={label} label={label} value={value} />
                ))}
              </div>
            </section>

            <div className="grid gap-6 lg:grid-cols-2">
              <ReportSection title="Users">
                <div className="grid gap-3 sm:grid-cols-2">
                  <MetricCard label="Active users" value={reports.users.activeUsers} />
                  <MetricCard label="Inactive users" value={reports.users.inactiveUsers} />
                </div>
                <div className="mt-6">
                  <BarList
                    items={[
                      ["Job Seekers", reports.users.jobSeekers],
                      ["Employers", reports.users.employers],
                    ]}
                  />
                </div>
              </ReportSection>

              <ReportSection title="Jobs">
                <div className="grid gap-3 sm:grid-cols-3">
                  <MetricCard label="Active jobs" value={reports.jobs.activeJobs} />
                  <MetricCard label="Inactive jobs" value={reports.jobs.inactiveJobs} />
                  <MetricCard label="Expired jobs" value={reports.jobs.expiredJobs} />
                </div>
                <h3 className="mb-4 mt-6 text-sm font-semibold text-[#475467]">Jobs by category (job type)</h3>
                <BarList items={Object.entries(reports.jobs.jobsByCategory)} />
              </ReportSection>

              <ReportSection title="Applications">
                <div className="grid gap-3 sm:grid-cols-2">
                  {Object.entries(reports.applications).map(([status, value]) => (
                    <MetricCard key={status} label={`${formatLabel(status)} applications`} value={value} />
                  ))}
                </div>
              </ReportSection>

              <ReportSection title="Companies">
                <div className="grid gap-3 sm:grid-cols-3">
                  <MetricCard label="Total companies" value={reports.companies.totalCompanies} />
                  <MetricCard label="Active companies" value={reports.companies.activeCompanies} />
                  <MetricCard label="Inactive companies" value={reports.companies.inactiveCompanies} />
                </div>
              </ReportSection>
            </div>
          </>
        ) : null}
      </div>
    </main>
  );
}
