import { useCallback, useEffect, useState } from "react";
import { BriefcaseBusiness, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify/unstyled";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";

type SavedJob = {
  createdAt: string;
  job: {
    id: string;
    title: string;
    location: string;
    salaryMin: number | null;
    salaryMax: number | null;
    jobType: string;
    experienceLevel: string;
    isActive: boolean;
    company: {
      id: string;
      name: string;
    };
  };
};

const formatLabel = (value: string) =>
  value
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

const formatSalary = (min: number | null, max: number | null) => {
  const formatAmount = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

  if (min != null && max != null) {
    return `${formatAmount(min)} - ${formatAmount(max)}`;
  }
  if (min != null) return `From ${formatAmount(min)}`;
  if (max != null) return `Up to ${formatAmount(max)}`;
  return "Salary not disclosed";
};

const SavedJobs = () => {
  const { isAuthenticated } = useAuth();
  const [savedJobs, setSavedJobs] = useState<SavedJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [removingJobId, setRemovingJobId] = useState<string | null>(null);

  const fetchSavedJobs = useCallback(async () => {
    if (!isAuthenticated) {
      setSavedJobs([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");
      const response = await api.get<{ data: SavedJob[] }>("/saved-jobs/jobs");
      setSavedJobs(response.data.data);
    } catch (requestError) {
      console.error("Failed to load saved jobs:", requestError);
      setError("Unable to load your saved jobs. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    void fetchSavedJobs();
  }, [fetchSavedJobs]);

  const removeSavedJob = async (jobId: string) => {
    try {
      setRemovingJobId(jobId);
      await api.delete(`/saved-jobs/${jobId}`);
      setSavedJobs((current) => current.filter(({ job }) => job.id !== jobId));
    } catch (requestError) {
      console.error("Failed to remove saved job:", requestError);
      toast.error("Unable to remove this job. Please try again.");
    } finally {
      setRemovingJobId(null);
    }
  };

  if (!isAuthenticated) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-16 text-center">
        <h1 className="text-2xl font-bold text-[#202938]">My Saved Jobs</h1>
        <p className="mt-3 text-sm text-[#687386]">
          Sign in to view and manage your saved jobs.
        </p>
        <Link
          to="/login"
          className="mt-6 inline-flex rounded-lg bg-[#2954f2] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1f46d6]"
        >
          Sign in
        </Link>
      </section>
    );
  }

  return (
    <main className="min-h-screen px-5 pb-12 pt-8 text-[#202938] sm:px-6 lg:px-8">
      <header>
        <h1 className="text-2xl font-bold">My Saved Jobs</h1>
        <p className="mt-2 text-sm text-[#687386]">
          Jobs you bookmarked to review later.
        </p>
      </header>

      {loading && (
        <p className="mt-8 rounded-xl bg-white p-8 text-center text-sm text-[#687386]">
          Loading saved jobs...
        </p>
      )}

      {!loading && error && (
        <div role="alert" className="mt-8 rounded-xl bg-red-50 p-6 text-sm text-red-700">
          <p>{error}</p>
          <button
            type="button"
            onClick={() => void fetchSavedJobs()}
            className="mt-3 font-semibold underline"
          >
            Try again
          </button>
        </div>
      )}

      {!loading && !error && savedJobs.length === 0 && (
        <section className="mt-8 rounded-xl bg-white p-8 text-center">
          <h2 className="font-semibold">No saved jobs yet</h2>
          <p className="mt-2 text-sm text-[#687386]">
            Save jobs that interest you and they will appear here.
          </p>
          <Link
            to="/job-list"
            className="mt-5 inline-flex rounded-lg bg-[#2954f2] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1f46d6]"
          >
            Browse jobs
          </Link>
        </section>
      )}

      {!loading && !error && savedJobs.length > 0 && (
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {savedJobs.map(({ job }) => (
            <li
              key={job.id}
              className="rounded-xl border border-[#e1e6ee] bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  {job.isActive ? (
                    <Link
                      to={`/jobs/${job.id}`}
                      className="text-lg font-semibold text-[#202938] hover:text-[#2954f2]"
                    >
                      {job.title}
                    </Link>
                  ) : (
                    <h2 className="text-lg font-semibold text-[#687386]">
                      {job.title}
                    </h2>
                  )}
                  <p className="mt-1 text-sm text-[#687386]">
                    {job.company.name}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={removingJobId === job.id}
                  onClick={() => void removeSavedJob(job.id)}
                  className="shrink-0 rounded-lg border border-[#dce2eb] px-3 py-2 text-xs font-semibold text-[#687386] hover:bg-[#f8f9fb] disabled:opacity-50"
                >
                  {removingJobId === job.id ? "Removing..." : "Remove"}
                </button>
              </div>

              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[#687386]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" />
                  {job.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BriefcaseBusiness className="h-4 w-4" />
                  {formatLabel(job.jobType)}
                </span>
              </div>

              <p className="mt-3 text-sm font-medium text-[#202938]">
                {formatSalary(job.salaryMin, job.salaryMax)}
              </p>
              <p className="mt-1 text-xs text-[#687386]">
                {job.isActive
                  ? formatLabel(job.experienceLevel)
                  : "This job is no longer active"}
              </p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
};

export default SavedJobs;
