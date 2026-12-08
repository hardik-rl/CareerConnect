
import { useCallback, useEffect, useMemo, useState } from "react";
import { useHeader } from "../context/HeaderContext";
import api from "../../services/api";

type JobStatus = "Published" | "Inactive";
type JobFilter = "All" | JobStatus;

interface Company {
  id: string;
  name: string;
}

interface Job {
  id: string;
  title: string;
  location: string;
  isActive: boolean;
  createdAt?: string;
  company?: Company | null;
  jobType?: string;
  salaryMin?: number | null;
  salaryMax?: number | null;
}

const API_BASE_URL = (api.defaults.baseURL ?? "").replace(/\/$/, "");

const FILTERS: JobFilter[] = ["All", "Published", "Inactive"];

export default function Jobs() {
  const { setHeader } = useHeader();

  const [jobs, setJobs] = useState<Job[]>([]);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState<JobFilter>("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [approvalError, setApprovalError] = useState("");
  const [approvingJobId, setApprovingJobId] = useState<string | null>(null);

  useEffect(() => {
    setHeader("Jobs", "View and manage all job listings");
  }, [setHeader]);

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    setError("");
    setNotice("");

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Please log in as an admin to view jobs.");
      }

      const response = await fetch(`${API_BASE_URL}/admin/jobs`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || `Failed to load jobs (${response.status}).`
        );
      }

      // Supports either an array or common API response wrappers.
      const data = Array.isArray(result)
        ? result
        : result.jobs ?? result.data ?? result.data?.jobs;

      if (!Array.isArray(data)) {
        throw new Error(
          "Unexpected API response. Check GET /api/admin/jobs."
        );
      }

      setJobs(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load jobs."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchJobs();
  }, [fetchJobs]);

  const filteredJobs = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return jobs.filter((job) => {
      const companyName = job.company?.name ?? "";
      const location = job.location ?? "";

      const matchesSearch =
        !searchValue ||
        job.title?.toLowerCase().includes(searchValue) ||
        companyName.toLowerCase().includes(searchValue) ||
        location.toLowerCase().includes(searchValue);

      const status: JobStatus = job.isActive ? "Published" : "Inactive";
      const matchesFilter =
        activeFilter === "All" || status === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [jobs, search, activeFilter]);

  const handleView = (job: Job) => {
    setNotice(
      `${job.title} | ${job.company?.name ?? "Company not available"} | ${
        job.location || "Location not available"
      }`
    );
  };

  const handleApprove = async (job: Job) => {
    if (approvingJobId) return;

    const token = localStorage.getItem("token");

    if (!token) {
      setApprovalError("Please log in as an admin to approve jobs.");
      return;
    }

    setApprovingJobId(job.id);
    setApprovalError("");
    setNotice("");

    try {
      const response = await api.patch(
        `${API_BASE_URL}/admin/jobs/${encodeURIComponent(job.id)}/approve`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const result = response.data;

      setJobs((currentJobs) =>
        currentJobs.map((currentJob) =>
          currentJob.id === job.id
            ? { ...currentJob, isActive: true }
            : currentJob
        )
      );
      setNotice(`"${job.title}" has been approved and published.`);
    } catch (err) {
      setApprovalError(
        err instanceof Error ? err.message : "Unable to approve this job."
      );
    } finally {
      setApprovingJobId(null);
    }
  };

  return (
    <main className="min-h-screen bg-[#F7F8FC]">
      <section className="px-4 pb-10 pt-8 sm:px-8 sm:pt-[54px]">
        {/* Search and refresh */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex h-[47px] w-full max-w-[420px] items-center rounded-[9px] border border-[#E8EBF2] bg-white px-[14px]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="mr-3 h-5 w-5 shrink-0 text-[#71809A]"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m16 16 4 4" />
            </svg>

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search jobs"
              aria-label="Search jobs"
              className="w-full bg-transparent text-[14px] text-[#26334A] outline-none placeholder:text-[#71809A]"
            />
          </div>

          <button
            type="button"
            onClick={() => void fetchJobs()}
            disabled={loading}
            className="h-[43px] rounded-[8px] border border-[#E0E4EF] bg-white px-5 text-sm font-semibold text-[#344054] transition hover:bg-[#F1F3F9] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Refreshing..." : "Refresh jobs"}
          </button>
        </div>

        {/* Summary */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <SummaryCard label="Total Jobs" value={jobs.length} />
          <SummaryCard
            label="Published"
            value={jobs.filter((job) => job.isActive).length}
          />
          <SummaryCard
            label="Inactive"
            value={jobs.filter((job) => !job.isActive).length}
          />
        </div>

        {/* Filters */}
        <div className="mt-[31px] flex flex-wrap items-center gap-3">
          {FILTERS.map((filter) => {
            const active = activeFilter === filter;

            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={active}
                className={`flex h-[35px] min-w-[82px] items-center justify-center rounded-full px-4 text-[12px] font-medium transition ${
                  active
                    ? "bg-[#5B5CE2] text-white"
                    : "bg-[#EEF0FF] text-[#697791] hover:bg-[#E1E4FF]"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {notice && (
          <div
            role="status"
            className="mt-5 break-words rounded-lg border border-[#DDE3FF] bg-white p-4 text-sm text-[#4853A8]"
          >
            <div className="flex items-start justify-between gap-3">
              <p>{notice}</p>
              <button
                type="button"
                onClick={() => setNotice("")}
                aria-label="Dismiss message"
                className="shrink-0 font-semibold"
              >
                ×
              </button>
            </div>
          </div>
        )}

        {approvalError && (
          <div
            role="alert"
            className="mt-5 break-words rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            {approvalError}
          </div>
        )}

        {/* Error */}
        {error && (
          <div
            role="alert"
            className="mt-6 rounded-xl border border-red-200 bg-red-50 p-5"
          >
            <p className="text-sm font-semibold text-red-700">
              Could not load jobs
            </p>
            <p className="mt-2 break-words text-sm text-red-600">
              {error}
            </p>
            <button
              type="button"
              onClick={() => void fetchJobs()}
              className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
            >
              Retry
            </button>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="mt-8 space-y-4" aria-live="polite">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-[105px] animate-pulse rounded-[14px] bg-white"
              />
            ))}
          </div>
        )}

        {/* Job list */}
        {!loading && !error && (
          <div className="mt-[30px] space-y-[20px]">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  onView={() => handleView(job)}
                  onApprove={() => handleApprove(job)}
                  isApproving={approvingJobId === job.id}
                  approvalDisabled={approvingJobId !== null}
                />
              ))
            ) : (
              <div className="flex min-h-[150px] flex-col items-center justify-center rounded-[14px] bg-white px-5 text-center">
                <p className="text-base font-semibold text-[#26334A]">
                  {jobs.length === 0 ? "No jobs available" : "No jobs found"}
                </p>
                <p className="mt-2 text-sm text-[#697791]">
                  {jobs.length === 0
                    ? "Jobs added by employers will appear here."
                    : "Try a different search or status filter."}
                </p>
              </div>
            )}
          </div>
        )}
      </section>
    </main>
  );
}

function SummaryCard({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-xl border border-[#EAECF2] bg-white p-5">
      <p className="text-sm text-[#697791]">{label}</p>
      <p className="mt-2 text-2xl font-bold text-[#1D293D]">{value}</p>
    </div>
  );
}

interface JobCardProps {
  job: Job;
  onView: () => void;
  onApprove: () => void;
  isApproving: boolean;
  approvalDisabled: boolean;
}

function JobCard({
  job,
  onView,
  onApprove,
  isApproving,
  approvalDisabled,
}: JobCardProps) {
  const status: JobStatus = job.isActive ? "Published" : "Inactive";

  return (
    <article className="rounded-[14px] border border-[#EAECF2] bg-white px-5 py-5 sm:px-7">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0">
          <h2 className="break-words text-[16px] font-semibold leading-6 text-[#1D293D]">
            {job.title}
          </h2>

          <p className="mt-2 break-words text-[13px] leading-5 text-[#66758F]">
            {job.company?.name ?? "Company not available"}
            <span className="mx-2">•</span>
            {job.location || "Location not available"}
          </p>

          <p className="mt-2 text-xs text-[#8994A8]">
            {job.jobType ? `${job.jobType.replaceAll("_", " ")} · ` : ""}
            {job.createdAt
              ? `Posted ${new Date(job.createdAt).toLocaleDateString()}`
              : ""}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 md:min-w-[260px] md:justify-end">
          <StatusBadge status={status} />

          {status === "Inactive" ? (
            <button
              type="button"
              onClick={onApprove}
              disabled={approvalDisabled}
              className="flex h-[42px] items-center justify-center rounded-[8px] bg-[#5B5CE2] px-5 text-sm font-semibold text-white transition hover:bg-[#5051D5] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isApproving ? "Approving..." : "Approve"}
            </button>
          ) : (
            <button
              type="button"
              onClick={onView}
              className="flex h-[42px] items-center justify-center rounded-[8px] px-5 text-sm font-semibold text-[#1D293D] transition hover:bg-[#F5F6FF] hover:text-[#5B5CE2]"
            >
              View details
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

function StatusBadge({ status }: { status: JobStatus }) {
  const classes =
    status === "Published"
      ? "bg-emerald-50 text-emerald-700"
      : "bg-amber-50 text-amber-700";

  return (
    <span
      className={`inline-flex min-h-[29px] min-w-[91px] items-center justify-center rounded-full px-3 text-xs font-medium ${classes}`}
    >
      {status}
    </span>
  );
}
