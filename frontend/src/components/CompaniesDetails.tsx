// import React, { useState } from "react";
// import { Link, useParams } from "react-router-dom";

// type Job = {
//   id: number;
//   title: string;
//   type: string;
//   location: string;
//   postedAgo: string;
//   package?: string;
// };

// type Company = {
//   id: number;
//   name: string;
//   industry: string;
//   location: string;
//   employeeCount: string;
//   websiteUrl: string;
//   aboutText: string;
//   jobs: Job[];
// };

// const COMPANY_DATA: Company = {
//   id: 1,
//   name: "NovaLabs",
//   industry: "Technology",
//   location: "Ahmedabad, India",
//   employeeCount: "201-500 employees",
//   websiteUrl: "https://example.com",
//   aboutText:
//     "NovaLabs builds modern software products used by growing teams around the world.",
//   jobs: [
//     {
//       id: 1,
//       title: "Senior Frontend Engineer",
//       type: "Full-time",
//       location: "Ahmedabad",
//       postedAgo: "2 days ago",
//       package: "₹12,00,000 - ₹18,00,000",
//     },
//     {
//       id: 2,
//       title: "Product Designer",
//       type: "Full-time",
//       location: "Remote",
//       postedAgo: "2 days ago",
//       package: "₹10,00,000 - ₹15,00,000",
//     },
//     {
//       id: 3,
//       title: "Product Manager",
//       type: "Full-time",
//       location: "Ahmedabad",
//       postedAgo: "2 days ago",
//     package: "₹15,00,000 - ₹20,00,000",
//     },
//   ],
// };

// const CompanyDetails: React.FC = () => {
//   useParams<{ id: string }>();
//   const [company] = useState<Company>(COMPANY_DATA);

//   return (
//     <main className="min-h-[calc(100vh-76px)] bg-[#f7f8fc] px-4 py-8 md:py-12 lg:px-0">
//       <div className="mx-auto max-w-[1280px]">
//         {/* Top Company Card */}
//         <section className="flex rounded-[15px] bg-white px-12 pb-[34px] pt-[38px]  shadow-sm">
//           {/* Logo Container */}
//           <div className="flex h-[72px] w-[72px] items-center justify-center rounded-[16px] bg-[#eef0ff]">
//             {/* Replace with <img> tag when actual logo URL is available */}
//             <span className="text-[26px] font-bold text-[#5b5ce2]">
//               {company.name.charAt(0)}
//             </span>
//           </div>

//           {/* Company Title */}
//          <div className="ml-[24px]">
//              <h1 className="text-[28px] font-bold leading-tight tracking-[-0.5px] text-[#1b2434]">
//             {company.name}
//           </h1>

//           {/* Subtitle / Meta */}
//           <p className="mt-[8px] mb-9 text-[15px] font-normal leading-normal text-[#68758d]">
//             {company.industry} • {company.location} • {company.employeeCount}
//           </p>

//           {/* Website Link */}
//           <a
//             href={company.websiteUrl}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="mt-[22px] text-[14px] font-semibold text-[#1b2434] transition hover:text-[#5b5ce2]"
//           >
//             Visit website
//           </a>
//          </div>
//         </section>

//         {/* About Section */}
//         <section className="mt-12 mb-16">
//           <h2 className="text-[20px] font-bold tracking-[-0.3px] text-[#1b2434]">
//             About {company.name}
//           </h2>
//           <p className="mt-[12px] max-w-[1000px] text-[15px] leading-[24px] text-[#68758d]">
//             {company.aboutText}
//           </p>
//         </section>

//         {/* Open Positions Section */}
//         <section className="mt-[36px]">
//           <h2 className="text-[22px] font-bold tracking-[-0.4px] text-[#1b2434]">
//             Open positions
//           </h2>

//           <div className="mt-[20px] grid grid-cols-1 gap-[24px] md:grid-cols-3">
//             {company.jobs.map((job) => (
//               <Link
//                 key={job.id}
//                 to={`/jobs/${job.id}`}
//                 className="group block rounded-[15px] bg-white p-[24px] transition duration-200 hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(30,40,70,0.07)]"
//               >
//                 <h3 className="text-[17px] font-bold leading-snug text-[#1b2434] transition group-hover:text-[#5b5ce2]">
//                   {job.title}
//                 </h3>
//                 <p className="mt-[4px] text-[13px] text-[#68758d]">
//                   {company.name}
//                 </p>

//                 {/* Job Type Pill */}
//                 <div className="mt-[16px]">
//                   <span className="inline-block rounded-[6px] bg-[#eef0ff] px-[12px] py-[5px] text-[12px] font-semibold text-[#5b5ce2]">
//                     {job.type}
//                   </span>
//                 </div>

//                 {/* Location & Time */}
//                 <p className="mt-[18px] text-[13px] text-[#68758d]">
//                   {job.location} • {job.postedAgo}
//                 </p>

//                 <p className="mt-[6px] text-[13px] font-bold">
//                   {job.package}
//                 </p>
//               </Link>
//             ))}
//           </div>
//         </section>
//       </div>
//     </main>
//   );
// };

// export default CompanyDetails;


import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

type Job = {
  id: string;
  title: string;
  description: string;
  requirements: string[];
  location: string;
  salaryMin: number | null;
  salaryMax: number | null;
  jobType: string;
  experienceLevel: string;
  isActive: boolean;
  companyId: string;
  createdAt: string;
};

type Company = {
  id: string;
  name: string;
  description: string | null;
  website: string | null;
  location: string | null;
  logo: string | null;
  createdAt: string;
  jobs: Job[];
};

type CompanyApiResponse = {
  success: boolean;
  message?: string;
  data: Company;
};

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const formatSalary = (
  min: number | null,
  max: number | null
): string | null => {
  const formatAmount = (amount: number) =>
    `₹${amount.toLocaleString("en-IN")}`;

  if (min !== null && max !== null) {
    if (min === max) return formatAmount(min);
    return `${formatAmount(min)} - ${formatAmount(max)}`;
  }

  if (min !== null) return `From ${formatAmount(min)}`;
  if (max !== null) return `Up to ${formatAmount(max)}`;

  return null;
};

const formatLabel = (value?: string) => {
  if (!value) return "";

  return value
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

const getPostedAgo = (date: string) => {
  const postedDate = new Date(date);

  if (Number.isNaN(postedDate.getTime())) {
    return "Recently posted";
  }

  const days = Math.floor(
    (Date.now() - postedDate.getTime()) /
      (1000 * 60 * 60 * 24)
  );

  if (days <= 0) return "Today";
  if (days === 1) return "1 day ago";
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`;

  return `${Math.floor(days / 30)} months ago`;
};

const CompanyDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  const [company, setCompany] = useState<Company | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) {
      setError("Company ID is missing.");
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const fetchCompanyDetails = async () => {
      try {
        setLoading(true);
        setError("");
        setCompany(null);

        const response = await fetch(
          `${API_URL}/companies/${id}`,
          { signal: controller.signal }
        );

        const result: CompanyApiResponse = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Unable to fetch company details."
          );
        }

        setCompany(result.data);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        console.error("Company details error:", err);

        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchCompanyDetails();

    return () => controller.abort();
  }, [id]);

  // Loading state
  if (loading) {
    return (
      <main className="min-h-[calc(100vh-76px)] bg-[#f7f8fc] px-4 py-12">
        <div className="mx-auto max-w-[1280px] animate-pulse">
          <div className="rounded-[15px] bg-white p-8 shadow-sm">
            <div className="h-16 w-16 rounded-2xl bg-gray-200" />
            <div className="mt-6 h-7 w-64 rounded bg-gray-200" />
            <div className="mt-4 h-4 w-96 max-w-full rounded bg-gray-200" />
          </div>
          <div className="mt-10 h-32 rounded-xl bg-gray-200" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-48 rounded-xl bg-gray-200"
              />
            ))}
          </div>
        </div>
      </main>
    );
  }

  // Error state
  if (error || !company) {
    return (
      <main className="flex min-h-[calc(100vh-76px)] items-center justify-center bg-[#f7f8fc] px-4">
        <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
          <h2 className="text-xl font-bold text-[#1b2434]">
            Company not found
          </h2>

          <p className="mt-3 text-sm text-[#68758d]">
            {error || "Company details are unavailable."}
          </p>

          <Link
            to="/companies"
            className="mt-6 inline-block rounded-lg bg-[#5b5ce2] px-5 py-3 text-sm font-semibold text-white hover:bg-[#4b4ccf]"
          >
            Back to companies
          </Link>
        </div>
      </main>
    );
  }

  const activeJobs = company.jobs.filter(
    (job) => job.isActive
  );

  return (
    <main className="min-h-[calc(100vh-76px)] bg-[#f7f8fc] px-4 py-8 md:py-12 lg:px-0">
      <div className="mx-auto max-w-[1280px]">

        {/* Company Header */}
        <section className="flex flex-col gap-5 rounded-[15px] bg-white px-6 pb-8 pt-8 shadow-sm sm:flex-row sm:px-12 sm:pb-[34px] sm:pt-[38px]">

          {/* Company Logo */}
          <div className="flex h-[72px] w-[72px] shrink-0 items-center justify-center overflow-hidden rounded-[16px] bg-[#eef0ff]">
            {company.logo ? (
              <img
                src={company.logo}
                alt={`${company.name} logo`}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-[26px] font-bold text-[#5b5ce2]">
                {company.name.charAt(0).toUpperCase()}
              </span>
            )}
          </div>

          {/* Company Information */}
          <div>
            <h1 className="text-[28px] font-bold leading-tight tracking-[-0.5px] text-[#1b2434]">
              {company.name}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-2 text-[14px] text-[#68758d]">
              {company.location && (
                <span>{company.location}</span>
              )}

              {company.location && <span>•</span>}

              <span>
                {activeJobs.length}{" "}
                {activeJobs.length === 1 ? "Open Position" : "Open Positions"}
              </span>
            </div>

            {company.website && (
              <a
                href={
                  company.website.startsWith("http")
                    ? company.website
                    : `https://${company.website}`
                }
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-block text-[14px] font-semibold text-[#5b5ce2] transition hover:underline"
              >
                Visit website ↗
              </a>
            )}
          </div>
        </section>

        {/* Company Overview */}
        <section className="mt-10 rounded-[15px] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-[20px] font-bold tracking-[-0.3px] text-[#1b2434]">
            About {company.name}
          </h2>

          <p className="mt-4 whitespace-pre-line text-[15px] leading-[26px] text-[#68758d]">
            {company.description ||
              "Company description is not available."}
          </p>

          {/* Company Details */}
          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-gray-100 pt-6 sm:grid-cols-2">

            {company.location && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#68758d]">
                  Location
                </p>
                <p className="mt-2 text-sm font-semibold text-[#1b2434]">
                  {company.location}
                </p>
              </div>
            )}

            {company.website && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#68758d]">
                  Website
                </p>
                <a
                  href={
                    company.website.startsWith("http")
                      ? company.website
                      : `https://${company.website}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 block break-all text-sm font-semibold text-[#5b5ce2] hover:underline"
                >
                  {company.website}
                </a>
              </div>
            )}

            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#68758d]">
                Member Since
              </p>
              <p className="mt-2 text-sm font-semibold text-[#1b2434]">
                {new Date(company.createdAt).toLocaleDateString(
                  "en-IN",
                  { month: "long", year: "numeric" }
                )}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#68758d]">
                Active Jobs
              </p>
              <p className="mt-2 text-sm font-semibold text-[#1b2434]">
                {activeJobs.length} Positions
              </p>
            </div>
          </div>
        </section>

        {/* Open Positions */}
        <section className="mt-12 mb-16">

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-[22px] font-bold tracking-[-0.4px] text-[#1b2434]">
                Open positions
              </h2>

              <p className="mt-2 text-sm text-[#68758d]">
                Explore career opportunities at {company.name}.
              </p>
            </div>

            <span className="rounded-lg bg-[#eef0ff] px-3 py-2 text-sm font-semibold text-[#5b5ce2]">
              {activeJobs.length} Jobs
            </span>
          </div>

          {activeJobs.length === 0 ? (
            <div className="mt-6 rounded-[15px] bg-white px-6 py-12 text-center shadow-sm">
              <h3 className="text-lg font-semibold text-[#1b2434]">
                No open positions currently
              </h3>

              <p className="mt-2 text-sm text-[#68758d]">
                This company has no active job openings at the moment.
              </p>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {activeJobs.map((job) => (
                <Link
                  key={job.id}
                  to={`/jobs/${job.id}`}
                  className="group block rounded-[15px] bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(30,40,70,0.07)]"
                >
                  <h3 className="text-[17px] font-bold leading-snug text-[#1b2434] transition group-hover:text-[#5b5ce2]">
                    {job.title}
                  </h3>

                  <p className="mt-2 text-[13px] text-[#68758d]">
                    {company.name}
                  </p>

                  {/* Job Type */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-[6px] bg-[#eef0ff] px-3 py-[5px] text-[12px] font-semibold text-[#5b5ce2]">
                      {formatLabel(job.jobType)}
                    </span>

                    <span className="rounded-[6px] bg-gray-100 px-3 py-[5px] text-[12px] font-semibold text-gray-600">
                      {formatLabel(job.experienceLevel)}
                    </span>
                  </div>

                  {/* Job Location */}
                  <p className="mt-5 text-[13px] text-[#68758d]">
                    {job.location}
                  </p>

                  {/* Salary */}
                  {formatSalary(job.salaryMin, job.salaryMax) && (
                    <p className="mt-2 text-[14px] font-bold text-[#1b2434]">
                      {formatSalary(job.salaryMin, job.salaryMax)}
                    </p>
                  )}

                  {/* Posted Date */}
                  <div className="mt-5 border-t border-gray-100 pt-4">
                    <p className="text-[12px] text-[#68758d]">
                      Posted {getPostedAgo(job.createdAt)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default CompanyDetails;
