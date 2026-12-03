// import { Link, useLocation, useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// const JobDetails = () => {

//   const { isAuthenticated, user } = useAuth();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const handleApply = () => {
//     // Public user must login first
//     if (!isAuthenticated) {
//       navigate("/login", {
//         state: {
//           from: location.pathname,
//         },
//       });
//       return;
//     }

//     // Only Job Seeker can apply
//     if (user?.role !== "JOB_SEEKER") {
//       return;
//     }

//     // Actual application API will be connected in the next step.
//   };

//   return (
//     <div className="min-h-screen bg-[#f8f9fb] text-[#151b2b]">
//       <main className="mx-auto max-w-[1260px] px-6 pb-20 pt-10 lg:px-0">
//         <div className="mb-8 flex items-center gap-2 text-[13px] font-normal text-[#687386]">
//           <Link to="/jobs" className="hover:text-[#2f55ed]">
//             Jobs
//           </Link>
//           <span>/</span>
//           <span>Engineering</span>
//           <span>/</span>
//           <span className="text-[#687386]">Senior Frontend Engineer</span>
//         </div>

//         <section className="relative min-h-[228px] rounded-[18px] border border-[#dce2eb] bg-white px-7 py-8 md:px-7 lg:px-7">
//           <div className="flex flex-col gap-7 md:flex-row md:items-start">
//             <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[17px] bg-[#edf2ff]">
//               <span className="text-[28px] font-semibold text-[#2f55ed]">N</span>
//             </div>
//             <div className="min-w-0">
//               <h1 className="text-[30px] font-bold leading-[1.2] tracking-[-0.7px] text-[#151b2b]">
//                 Senior Frontend Engineer
//               </h1>
//               <p className="mt-3 text-[16px] leading-6 text-[#687386]">
//                 Nova Labs <span className="mx-1">•</span> Remote{" "}
//                 <span className="mx-1">•</span> Full-time
//               </p>
//               <div className="mt-7 inline-flex h-[27px] items-center rounded-full bg-[#e6f8ef] px-3">
//                 <span className="text-[12px] font-semibold text-[#18a76a]">
//                   ₹18–28 LPA
//                 </span>
//               </div>
//             </div>
//           </div>
//           <button
//             type="button"
//               onClick={handleApply}

//             className="absolute right-7 top-[76px] h-[43px] w-[164px] rounded-[10px] bg-[#2f55ed] text-[13px] font-semibold text-white transition hover:bg-[#2448d5]"
//           >
//             Apply now
//           </button>
//         </section>

//         <div className="mt-9 grid grid-cols-1 gap-7 lg:grid-cols-[1fr_347px]">
//           <section className="min-h-[638px] rounded-[18px] border border-[#dce2eb] bg-white px-8 py-9">
//             <h2 className="text-[21px] font-bold tracking-[-0.3px] text-[#151b2b]">
//               About the role
//             </h2>
//             <div className="mt-6 text-[15px] leading-[1.25] text-[#687386]">
//               <p>
//                 We are looking for a thoughtful frontend engineer who enjoys
//                 building fast, accessible and polished experiences. You will
//                 collaborate closely with product, design and backend teams.
//               </p>
//               <p className="mt-5">What you will do</p>
//               <ul className="space-y-0">
//                 <li>• Build reusable React and Next.js interfaces</li>
//                 <li>• Improve performance and accessibility</li>
//                 <li>• Partner with designers to deliver pixel-perfect UI</li>
//                 <li>• Review code and contribute to engineering standards</li>
//               </ul>
//             </div>
//           </section>

//           <aside className="flex flex-col gap-7">
//             <section className="min-h-[328px] rounded-[18px] border border-[#dce2eb] bg-white px-7 py-8">
//               <h2 className="text-[20px] font-bold tracking-[-0.3px] text-[#151b2b]">
//                 About Nova Labs
//               </h2>
//               <p className="mt-6 text-[14px] leading-[1.25] text-[#687386]">
//                 A product-focused technology company
//                 <br />
//                 building tools used by teams across the world.
//               </p>
//               <div className="mt-[77px] text-[13px] font-semibold leading-[1.2] text-[#151b2b]">
//                 <p>120–250 employees</p>
//                 <p>Technology</p>
//                 <p>Founded in 2018</p>
//               </div>
//               <button
//                 type="button"
//                 className="mt-[77px] h-[43px] w-full rounded-[10px] border border-[#dce2eb] bg-white text-[13px] font-semibold text-[#151b2b] transition hover:bg-[#f8f9fb]"
//               >
//                 View company
//               </button>
//             </section>

//             <section className="min-h-[247px] rounded-[18px] border border-[#dce2eb] bg-white px-7 py-8">
//               <h2 className="text-[20px] font-bold tracking-[-0.3px] text-[#151b2b]">
//                 Job overview
//               </h2>
//               <div className="mt-8 grid grid-cols-[82px_1fr] gap-y-1 text-[14px] leading-[1.15]">
//                 <span className="text-[#687386]">Experience</span>
//                 <span className="text-[#687386]">4–7 years</span>
//                 <span className="text-[#687386]">Job type</span>
//                 <span className="text-[#687386]">Full-time</span>
//                 <span className="text-[#687386]">Location</span>
//                 <span className="text-[#687386]">Remote • India</span>
//                 <span className="text-[#687386]">Posted</span>
//                 <span className="text-[#687386]">2 days ago</span>
//               </div>
//             </section>
//           </aside>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default JobDetails;



// import { useEffect, useState } from "react";
// import {
//   Link,
//   useLocation,
//   useNavigate,
//   useParams,
// } from "react-router-dom";
// import axios from "axios";
// import {
//   ArrowLeft,
//   Building2,
//   MapPin,
//   BriefcaseBusiness,
//   Clock,
//   IndianRupee,
//   Loader2,
//   CheckCircle2,
//   AlertCircle,
//   CalendarDays,
// } from "lucide-react";

// import { useAuth } from "../context/AuthContext";
// import api from "../services/api";

// interface Company {
//   id: string;
//   name: string;
// }

// interface ApiJob {
//   id: string;
//   title: string;
//   description: string;
//   requirements: string[] | string;
//   location: string;
//   salaryMin?: number | null;
//   salaryMax?: number | null;
//   jobType: string;
//   experienceLevel: string;
//   createdAt: string;
//   company: Company;
// }

// const JobDetails = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const { user, token, isAuthenticated, loading: authLoading } = useAuth();

//   const [job, setJob] = useState<ApiJob | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [applying, setApplying] = useState(false);
//   const [isApplied, setIsApplied] = useState(false);
//   const [error, setError] = useState("");
//   const [applyMessage, setApplyMessage] = useState("");

//   // ================= FETCH JOB DETAILS =================

//   useEffect(() => {
//     const fetchJobDetails = async () => {
//       if (!id) {
//         setError("Invalid job ID.");
//         setLoading(false);
//         return;
//       }

//       try {
//         setLoading(true);
//         setError("");

//         const response = await api.get(`/jobs/${id}`);

//         const jobData =
//           response.data?.data?.job ||
//           response.data?.data ||
//           response.data?.job ||
//           response.data;

//         if (!jobData?.id) {
//           throw new Error("Job details not found.");
//         }

//         setJob(jobData);
//       } catch (err) {
//         console.error("Job details error:", err);

//         if (axios.isAxiosError(err) && err.response?.status === 404) {
//           setError("This job does not exist or is no longer available.");
//         } else {
//           setError(
//             err instanceof Error
//               ? err.message
//               : "Unable to load job details."
//           );
//         }
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchJobDetails();
//   }, [id]);

//   // ================= APPLY JOB =================

//   const handleApply = async () => {
//     setApplyMessage("");

//     // Wait until authentication is restored
//     if (authLoading) return;

//     // Public user must login
//     if (!isAuthenticated) {
//       navigate("/login", {
//         state: {
//           from: location.pathname,
//         },
//       });
//       return;
//     }

//     // Only Job Seeker can apply
//     if (user?.role !== "JOB_SEEKER") {
//       setApplyMessage(
//         "Only Job Seekers can apply for jobs."
//       );
//       return;
//     }

//     if (!job) return;

//     if (isApplied) {
//       setApplyMessage("You have already applied for this job.");
//       return;
//     }

//     try {
//       setApplying(true);

//       const response = await api.post(
//         `/applications`,
//         {
//           jobId: job.id,
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       setIsApplied(true);

//       setApplyMessage(
//         response.data?.message || "Application submitted successfully!"
//       );
//     } catch (err) {
//       console.error("Apply job error:", err);

//       if (axios.isAxiosError(err)) {
//         if (err.response?.status === 409) {
//           setIsApplied(true);
//           setApplyMessage("You have already applied for this job.");
//         } else {
//           setApplyMessage(
//             err.response?.data?.message ||
//             "Unable to submit application. Please try again."
//           );
//         }
//       } else {
//         setApplyMessage("Something went wrong. Please try again.");
//       }
//     } finally {
//       setApplying(false);
//     }
//   };

//   // ================= FORMAT HELPERS =================

//   const formatSalary = () => {
//     if (!job?.salaryMin && !job?.salaryMax) {
//       return "Not disclosed";
//     }

//     const formatAmount = (amount: number) => {
//       if (amount >= 100000) {
//         return `₹${(amount / 100000).toFixed(1).replace(/\.0$/, "")} LPA`;
//       }

//       return `₹${amount.toLocaleString("en-IN")}`;
//     };

//     if (job.salaryMin && job.salaryMax) {
//       return `${formatAmount(job.salaryMin)} - ${formatAmount(job.salaryMax)}`;
//     }

//     return formatAmount(job.salaryMin || job.salaryMax || 0);
//   };

//   const formatLabel = (value?: string) => {
//     if (!value) return "Not specified";

//     return value
//       .toLowerCase()
//       .replace(/_/g, " ")
//       .replace(/\b\w/g, (char) => char.toUpperCase());
//   };

//   const formatDate = (date?: string) => {
//     if (!date) return "Not available";

//     const parsedDate = new Date(date);

//     if (Number.isNaN(parsedDate.getTime())) {
//       return "Not available";
//     }

//     return parsedDate.toLocaleDateString("en-IN", {
//       day: "numeric",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   const requirements = Array.isArray(job?.requirements)
//     ? job.requirements
//     : job?.requirements
//       ? [job.requirements]
//       : [];

//   // ================= LOADING =================

//   if (loading || authLoading) {
//     return (
//       <div className="flex min-h-[70vh] items-center justify-center">
//         <div className="flex items-center gap-3 text-[#687386]">
//           <Loader2 className="h-6 w-6 animate-spin text-[#2f55ed]" />
//           <span>Loading job details...</span>
//         </div>
//       </div>
//     );
//   }

//   // ================= ERROR =================

//   if (error || !job) {
//     return (
//       <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
//         <AlertCircle className="mb-4 h-12 w-12 text-red-500" />

//         <h2 className="text-xl font-bold text-[#151b2b]">
//           Job not found
//         </h2>

//         <p className="mt-2 text-sm text-[#687386]">
//           {error || "Unable to find this job."}
//         </p>

//         <Link
//           to="/job-list"
//           className="mt-6 rounded-[10px] bg-[#2f55ed] px-6 py-3 text-sm font-semibold text-white"
//         >
//           Back to Jobs
//         </Link>
//       </div>
//     );
//   }

//   // ================= MAIN UI =================

//   return (
//     <div className="min-h-screen bg-[#f8f9fb] text-[#151b2b]">
//       <main className="mx-auto max-w-[1260px] px-5 pb-20 pt-10 lg:px-0">

//         {/* Breadcrumb */}

//         <div className="mb-8 flex flex-wrap items-center gap-2 text-[13px] text-[#687386]">
//           <Link to="/job-list" className="hover:text-[#2f55ed]">
//             Jobs
//           </Link>

//           <span>/</span>

//           <span>{job.company?.name || "Company"}</span>

//           <span>/</span>

//           <span className="text-[#151b2b]">{job.title}</span>
//         </div>

//         {/* Job Header */}

//         <Link
//           to="/job-list"
//           className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#2f55ed] hover:underline"
//         >
//           <ArrowLeft className="h-4 w-4" />
//           Back to Jobs
//         </Link>

//         <section className="relative rounded-[18px] border border-[#dce2eb] bg-white px-7 py-8">

//           <div className="flex flex-col gap-7 md:flex-row md:items-start md:pr-[190px]">

//             <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[17px] bg-[#edf2ff]">
//               <span className="text-[28px] font-semibold text-[#2f55ed]">
//                 {job.company?.name?.charAt(0).toUpperCase() || "C"}
//               </span>
//             </div>

//             <div className="min-w-0">
//               <h1 className="text-[26px] font-bold leading-tight tracking-[-0.7px] text-[#151b2b] md:text-[30px]">
//                 {job.title}
//               </h1>

//               <div className="mt-3 flex flex-wrap items-center gap-2 text-[15px] text-[#687386]">

//                 <span>{job.company?.name || "Company"}</span>

//                 <span>•</span>

//                 <span>{job.location}</span>

//                 <span>•</span>

//                 <span>{formatLabel(job.jobType)}</span>

//               </div>

//               <div className="mt-7 inline-flex items-center rounded-full bg-[#e6f8ef] px-3 py-1.5">
//                 <span className="text-[12px] font-semibold text-[#18a76a]">
//                   {formatSalary()}
//                 </span>
//               </div>
//             </div>

//           </div>

//           {/* Apply Button */}

//           <button
//             type="button"
//             onClick={handleApply}
//             disabled={applying || isApplied || authLoading}
//             className="mt-7 h-[45px] w-full rounded-[10px] bg-[#2f55ed] text-[13px] font-semibold text-white transition hover:bg-[#2448d5] disabled:cursor-not-allowed disabled:bg-gray-400 md:absolute md:right-7 md:top-[76px] md:mt-0 md:w-[164px]"
//           >
//             {applying ? (
//               <span className="flex items-center justify-center gap-2">
//                 <Loader2 className="h-4 w-4 animate-spin" />
//                 Applying...
//               </span>
//             ) : isApplied ? (
//               "Already Applied"
//             ) : !isAuthenticated ? (
//               "Login to Apply"
//             ) : (
//               "Apply Now"
//             )}
//           </button>

//           {applyMessage && (
//             <div className="mt-5 flex items-start gap-2 text-sm text-[#687386]">
//               {isApplied ? (
//                 <CheckCircle2 className="h-5 w-5 shrink-0 text-green-600" />
//               ) : (
//                 <AlertCircle className="h-5 w-5 shrink-0 text-red-500" />
//               )}

//               <p>{applyMessage}</p>
//             </div>
//           )}

//         </section>


//         {/* Main Content */}

//         <div className="mt-9 grid grid-cols-1 gap-7 lg:grid-cols-[1fr_347px]">

//           {/* About Job */}

//           <section className="rounded-[18px] border border-[#dce2eb] bg-white px-7 py-9 md:px-8">

//             <h2 className="text-[21px] font-bold text-[#151b2b]">
//               About the role
//             </h2>

//             <div className="mt-6 whitespace-pre-line text-[15px] leading-7 text-[#687386]">
//               {job.description || "No job description available."}
//             </div>

//             {/* Requirements */}

//             <div className="mt-9">

//               <h2 className="text-[21px] font-bold text-[#151b2b]">
//                 Requirements
//               </h2>

//               {requirements.length > 0 ? (
//                 <ul className="mt-5 space-y-3">
//                   {requirements.map((requirement, index) => (
//                     <li
//                       key={index}
//                       className="flex items-start gap-3 text-[15px] leading-6 text-[#687386]"
//                     >
//                       <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2f55ed]" />
//                       {requirement}
//                     </li>
//                   ))}
//                 </ul>
//               ) : (
//                 <p className="mt-4 text-sm text-[#687386]">
//                   No specific requirements provided.
//                 </p>
//               )}

//             </div>

//           </section>

//           {/* Sidebar */}

//           <aside className="flex flex-col gap-7">

//             {/* Company Details */}

//             <section className="rounded-[18px] border border-[#dce2eb] bg-white px-7 py-8">

//               <h2 className="text-[20px] font-bold text-[#151b2b]">
//                 About {job.company?.name || "Company"}
//               </h2>

//               <div className="mt-7 flex items-center gap-3">
//                 <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#edf2ff] text-lg font-bold text-[#2f55ed]">
//                   {job.company?.name?.charAt(0).toUpperCase() || "C"}
//                 </div>

//                 <div>
//                   <p className="text-sm font-semibold text-[#151b2b]">
//                     {job.company?.name || "Company"}
//                   </p>

//                   <p className="text-xs text-[#687386]">
//                     Company Profile
//                   </p>
//                 </div>
//               </div>

//               {job.company?.id && (
//                 <Link
//                   to={`/companies/${job.company.id}`}
//                   className="mt-8 flex h-[43px] w-full items-center justify-center rounded-[10px] border border-[#dce2eb] text-[13px] font-semibold text-[#151b2b] transition hover:bg-[#f8f9fb]"
//                 >
//                   View Company
//                 </Link>
//               )}

//             </section>

//             {/* Job Overview */}

//             <section className="rounded-[18px] border border-[#dce2eb] bg-white px-7 py-8">

//               <h2 className="text-[20px] font-bold text-[#151b2b]">
//                 Job Overview
//               </h2>

//               <div className="mt-7 space-y-6">

//                 <div className="flex items-start gap-3">
//                   <BriefcaseBusiness className="h-5 w-5 shrink-0 text-[#2f55ed]" />

//                   <div>
//                     <p className="text-xs text-[#687386]">Experience</p>
//                     <p className="mt-1 text-sm font-medium">
//                       {formatLabel(job.experienceLevel)}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex items-start gap-3">
//                   <Building2 className="h-5 w-5 shrink-0 text-[#2f55ed]" />

//                   <div>
//                     <p className="text-xs text-[#687386]">Job Type</p>
//                     <p className="mt-1 text-sm font-medium">
//                       {formatLabel(job.jobType)}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex items-start gap-3">
//                   <MapPin className="h-5 w-5 shrink-0 text-[#2f55ed]" />

//                   <div>
//                     <p className="text-xs text-[#687386]">Location</p>
//                     <p className="mt-1 text-sm font-medium">
//                       {job.location}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex items-start gap-3">
//                   <IndianRupee className="h-5 w-5 shrink-0 text-[#2f55ed]" />

//                   <div>
//                     <p className="text-xs text-[#687386]">Salary</p>
//                     <p className="mt-1 text-sm font-medium">
//                       {formatSalary()}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex items-start gap-3">
//                   <CalendarDays className="h-5 w-5 shrink-0 text-[#2f55ed]" />

//                   <div>
//                     <p className="text-xs text-[#687386]">Posted Date</p>
//                     <p className="mt-1 text-sm font-medium">
//                       {formatDate(job.createdAt)}
//                     </p>
//                   </div>
//                 </div>

//               </div>

//             </section>

//           </aside>

//         </div>

//       </main>
//     </div>
//   );
// };

// export default JobDetails;



import { useEffect, useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft,
  Building2,
  MapPin,
  BriefcaseBusiness,
  Clock,
  IndianRupee,
  Loader2,
  CheckCircle2,
  AlertCircle,
  CalendarDays,
  Bookmark,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import { toast } from "react-toastify/unstyled";

interface Company {
  id: string;
  name: string;
}

interface ApiJob {
  id: string;
  title: string;
  description: string;
  requirements: string[] | string;
  location: string;
  salaryMin?: number | null;
  salaryMax?: number | null;
  jobType: string;
  experienceLevel: string;
  createdAt: string;
  company: Company;
}

interface ExistingApplication {
  jobId?: string;
  job?: {
    id?: string;
  };
}


const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const { user, token, isAuthenticated, loading: authLoading } = useAuth();

  const [job, setJob] = useState<ApiJob | null>(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [checkingApplication, setCheckingApplication] = useState(false);
  const [isApplied, setIsApplied] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [savingJob, setSavingJob] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [error, setError] = useState("");
  const [applyMessage, setApplyMessage] = useState("");

  // ================= FETCH JOB DETAILS =================

  useEffect(() => {
    const fetchJobDetails = async () => {
      if (!id) {
        setError("Invalid job ID.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/jobs/${id}`);

        const jobData =
          response.data?.data?.job ||
          response.data?.data ||
          response.data?.job ||
          response.data;

        if (!jobData?.id) {
          throw new Error("Job details not found.");
        }

        setJob(jobData);
      } catch (err) {
        console.error("Job details error:", err);

        if (axios.isAxiosError(err) && err.response?.status === 404) {
          setError("This job does not exist or is no longer available.");
        } else {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load job details."
          );
        }
      } finally {
        setLoading(false);
      }
    };

    fetchJobDetails();
  }, [id]);

  useEffect(() => {
    let cancelled = false;

    if (authLoading) return () => {
      cancelled = true;
    };

    if (!isAuthenticated || user?.role !== "JOB_SEEKER" || !job?.id) {
      setIsSaved(false);
      return () => {
        cancelled = true;
      };
    }

    const fetchSavedJobs = async () => {
      try {
        const response = await api.get<{ data: string[] }>("/saved-jobs");
        if (!cancelled) {
          setIsSaved(response.data.data.includes(job.id));
        }
      } catch (requestError) {
        console.error("Failed to load saved jobs:", requestError);
      }
    };

    void fetchSavedJobs();

    return () => {
      cancelled = true;
    };
  }, [authLoading, isAuthenticated, job?.id, user?.role]);

  const handleToggleSavedJob = async () => {
    if (!job || savingJob) return;

    if (!isAuthenticated) {
      navigate("/login", { state: { from: location.pathname } });
      return;
    }

    if (user?.role !== "JOB_SEEKER") return;

    try {
      setSavingJob(true);
      setSaveMessage("");

      if (isSaved) {
        await api.delete(`/saved-jobs/${job.id}`);
        setIsSaved(false);
        toast.success("Job removed from saved jobs.");
      } else {
        await api.post(`/saved-jobs/${job.id}`);
        setIsSaved(true);
        toast.success("Job saved successfully.");
      }
    } catch (requestError) {
      console.error("Failed to update saved job:", requestError);
      setSaveMessage("Unable to update saved jobs. Please try again.");
    } finally {
      setSavingJob(false);
    }
  };

  // ================= CHECK EXISTING APPLICATION =================

  useEffect(() => {
    let cancelled = false;

    const checkExistingApplication = async () => {
      if (authLoading) return;

      if (!isAuthenticated || user?.role !== "JOB_SEEKER" || !job?.id || !token) {
        setIsApplied(false);
        setCheckingApplication(false);
        return;
      }

      setIsApplied(false);
      setCheckingApplication(true);
      setApplyMessage("");

      try {
        const response = await api.get<{ data: ExistingApplication[] }>(
          "/applications/me",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!cancelled) {
          const applications = response.data?.data ?? [];
          setIsApplied(
            applications.some(
              (application) =>
                application.jobId === job.id ||
                application.job?.id === job.id
            )
          );
        }
      } catch (error) {
        console.error("Check application error:", error);

        if (!cancelled) {
          setApplyMessage(
            "Unable to verify whether you have already applied. Please try again."
          );
        }
      } finally {
        if (!cancelled) {
          setCheckingApplication(false);
        }
      }
    };

    void checkExistingApplication();

    return () => {
      cancelled = true;
    };
  }, [authLoading, isAuthenticated, user?.role, job?.id, token]);


  // ================= APPLY JOB =================

  const handleApply = async () => {
    setApplyMessage("");

    // Wait until authentication is restored
    if (authLoading) return;

    // Public user must login
    if (!isAuthenticated) {
      navigate("/login", {
        state: {
          from: location.pathname,
        },
      });
      return;
    }

    // Only Job Seeker can apply
    if (user?.role !== "JOB_SEEKER") {
      setApplyMessage(
        "Only Job Seekers can apply for jobs."
      );
      return;
    }

    if (!job) return;

    if (isApplied) {
      setApplyMessage("You have already applied for this job.");
      return;
    }

    try {
      setApplying(true);

      const response = await api.post(
        "/applications",
        {
          jobId: job.id,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setIsApplied(true);

      setApplyMessage(
        response.data?.message || "Application submitted successfully!"
      );
    } catch (err) {
      console.error("Apply job error:", err);

      if (axios.isAxiosError(err)) {
        if (err.response?.status === 409) {
          setIsApplied(true);
          setApplyMessage("You have already applied for this job.");
        } else {
          setApplyMessage(
            err.response?.data?.message ||
            "Unable to submit application. Please try again."
          );
        }
      } else {
        setApplyMessage("Something went wrong. Please try again.");
      }
    } finally {
      setApplying(false);
    }
  };

  // ================= FORMAT HELPERS =================

  const formatSalary = () => {
    if (!job?.salaryMin && !job?.salaryMax) {
      return "Not disclosed";
    }

    const formatAmount = (amount: number) => {
      if (amount >= 100000) {
        return `₹${(amount / 100000).toFixed(1).replace(/\.0$/, "")} LPA`;
      }

      return `₹${amount.toLocaleString("en-IN")}`;
    };

    if (job.salaryMin && job.salaryMax) {
      return `${formatAmount(job.salaryMin)} - ${formatAmount(job.salaryMax)}`;
    }

    return formatAmount(job.salaryMin || job.salaryMax || 0);
  };

  const formatLabel = (value?: string) => {
    if (!value) return "Not specified";

    return value
      .toLowerCase()
      .replace(/_/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  const formatDate = (date?: string) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Not available";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const requirements = Array.isArray(job?.requirements)
    ? job.requirements
    : job?.requirements
      ? [job.requirements]
      : [];

  // ================= LOADING =================

  if (loading || authLoading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="flex items-center gap-3 text-[#687386]">
          <Loader2 className="h-6 w-6 animate-spin text-[#2f55ed]" />
          <span>Loading job details...</span>
        </div>
      </div>
    );
  }

  // ================= ERROR =================

  if (error || !job) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
        <AlertCircle className="mb-4 h-12 w-12 text-red-500" />

        <h2 className="text-xl font-bold text-[#151b2b]">
          Job not found
        </h2>

        <p className="mt-2 text-sm text-[#687386]">
          {error || "Unable to find this job."}
        </p>

        <Link
          to="/job-list"
          className="mt-6 rounded-[10px] bg-[#2f55ed] px-6 py-3 text-sm font-semibold text-white"
        >
          Back to Jobs
        </Link>
      </div>
    );
  }

  // ================= MAIN UI =================

  return (
    <div className="min-h-screen bg-[#f8f9fb] text-[#151b2b]">
      <main className="mx-auto max-w-[1260px] px-5 pb-20 pt-10 lg:px-0">


        {/* Breadcrumb */}

        <div className="mb-8 flex flex-wrap items-center gap-2 text-[13px] text-[#687386]">
          <Link to="/job-list" className="hover:text-[#2f55ed]">
            Jobs
          </Link>

          <span>/</span>

          <span>{job.company?.name || "Company"}</span>

          <span>/</span>

          <span className="text-[#151b2b]">{job.title}</span>
        </div>

        {/* Back Button */}

        <Link
          to="/job-list"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#2f55ed] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Jobs
        </Link>

        {/* Job Header */}

        <section className="relative rounded-[18px] border border-[#dce2eb] bg-white px-7 py-8">

          <div className="flex flex-col gap-7 md:flex-row md:items-start md:pr-[190px]">

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[17px] bg-[#edf2ff]">
              <span className="text-[28px] font-semibold text-[#2f55ed]">
                {job.company?.name?.charAt(0).toUpperCase() || "C"}
              </span>
            </div>

            <div className="min-w-0">
              <h1 className="text-[26px] font-bold leading-tight tracking-[-0.7px] text-[#151b2b] md:text-[30px]">
                {job.title}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-2 text-[15px] text-[#687386]">

                <span>{job.company?.name || "Company"}</span>

                <span>•</span>

                <span>{job.location}</span>

                <span>•</span>

                <span>{formatLabel(job.jobType)}</span>

              </div>

              <div className="mt-7 inline-flex items-center rounded-full bg-[#e6f8ef] px-3 py-1.5">
                <span className="text-[12px] font-semibold text-[#18a76a]">
                  {formatSalary()}
                </span>
              </div>
            </div>

          </div>

          {/* Apply Button */}

          <div className="mt-7 flex flex-col gap-3 md:absolute md:right-7 md:top-[76px] md:mt-0 md:w-[164px]">
            <button
              type="button"
              onClick={handleApply}
              disabled={applying || checkingApplication || isApplied || authLoading}
              className="h-[45px] w-full rounded-[10px] bg-[#2f55ed] text-[13px] font-semibold text-white transition hover:bg-[#2448d5] disabled:cursor-not-allowed disabled:bg-gray-400"
            >
              {applying ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Applying...
                </span>
              ) : checkingApplication ? (
                "Checking application..."
              ) : isApplied ? (
                "Already Applied"
              ) : !isAuthenticated ? (
                "Login to Apply"
              ) : (
                "Apply Now"
              )}
            </button>

            {(!isAuthenticated || user?.role === "JOB_SEEKER") && (
              <button
                type="button"
                onClick={() => void handleToggleSavedJob()}
                disabled={savingJob || authLoading}
                aria-pressed={isSaved}
                className="inline-flex h-[45px] w-full items-center justify-center gap-2 rounded-[10px] border border-[#dce2eb] bg-white text-[13px] font-semibold text-[#343d4c] transition hover:bg-[#f8f9fb] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Bookmark
                  className={`h-4 w-4 ${isSaved ? "fill-current text-[#2954f2]" : ""}`}
                />
                {savingJob ? "Saving..." : isSaved ? "Saved" : "Save Job"}
              </button>
            )}
          </div>

          {applyMessage && (
            <div className="mt-5 flex items-start gap-2 text-sm text-[#687386]">
              {isApplied ? (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-green-600" />
              ) : (
                <AlertCircle className="h-5 w-5 shrink-0 text-red-500" />
              )}

              {saveMessage && (
                <p role="alert" className="mt-3 text-sm text-red-600">
                  {saveMessage}
                </p>
              )}

              <p>{applyMessage}</p>
            </div>
          )}

        </section>

        {/* Main Content */}

        <div className="mt-9 grid grid-cols-1 gap-7 lg:grid-cols-[1fr_347px]">

          {/* About Job */}

          <section className="rounded-[18px] border border-[#dce2eb] bg-white px-7 py-9 md:px-8">

            <h2 className="text-[21px] font-bold text-[#151b2b]">
              About the role
            </h2>

            <div className="mt-6 whitespace-pre-line text-[15px] leading-7 text-[#687386]">
              {job.description || "No job description available."}
            </div>

            {/* Requirements */}

            <div className="mt-9">

              <h2 className="text-[21px] font-bold text-[#151b2b]">
                Requirements
              </h2>

              {requirements.length > 0 ? (
                <ul className="mt-5 space-y-3">
                  {requirements.map((requirement, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-[15px] leading-6 text-[#687386]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2f55ed]" />
                      {requirement}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-sm text-[#687386]">
                  No specific requirements provided.
                </p>
              )}

            </div>

          </section>

          {/* Sidebar */}

          <aside className="flex flex-col gap-7">

            {/* Company Details */}

            <section className="rounded-[18px] border border-[#dce2eb] bg-white px-7 py-8">

              <h2 className="text-[20px] font-bold text-[#151b2b]">
                About {job.company?.name || "Company"}
              </h2>

              <div className="mt-7 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#edf2ff] text-lg font-bold text-[#2f55ed]">
                  {job.company?.name?.charAt(0).toUpperCase() || "C"}
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#151b2b]">
                    {job.company?.name || "Company"}
                  </p>

                  <p className="text-xs text-[#687386]">
                    Company Profile
                  </p>
                </div>
              </div>

              {job.company?.id && (
                <Link
                  to={`/companies/${job.company.id}`}
                  className="mt-8 flex h-[43px] w-full items-center justify-center rounded-[10px] border border-[#dce2eb] text-[13px] font-semibold text-[#151b2b] transition hover:bg-[#f8f9fb]"
                >
                  View Company
                </Link>
              )}

            </section>

            {/* Job Overview */}

            <section className="rounded-[18px] border border-[#dce2eb] bg-white px-7 py-8">

              <h2 className="text-[20px] font-bold text-[#151b2b]">
                Job Overview
              </h2>

              <div className="mt-7 space-y-6">

                <div className="flex items-start gap-3">
                  <BriefcaseBusiness className="h-5 w-5 shrink-0 text-[#2f55ed]" />

                  <div>
                    <p className="text-xs text-[#687386]">Experience</p>
                    <p className="mt-1 text-sm font-medium">
                      {formatLabel(job.experienceLevel)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Building2 className="h-5 w-5 shrink-0 text-[#2f55ed]" />

                  <div>
                    <p className="text-xs text-[#687386]">Job Type</p>
                    <p className="mt-1 text-sm font-medium">
                      {formatLabel(job.jobType)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 shrink-0 text-[#2f55ed]" />

                  <div>
                    <p className="text-xs text-[#687386]">Location</p>
                    <p className="mt-1 text-sm font-medium">
                      {job.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <IndianRupee className="h-5 w-5 shrink-0 text-[#2f55ed]" />

                  <div>
                    <p className="text-xs text-[#687386]">Salary</p>
                    <p className="mt-1 text-sm font-medium">
                      {formatSalary()}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CalendarDays className="h-5 w-5 shrink-0 text-[#2f55ed]" />

                  <div>
                    <p className="text-xs text-[#687386]">Posted Date</p>
                    <p className="mt-1 text-sm font-medium">
                      {formatDate(job.createdAt)}
                    </p>
                  </div>
                </div>

              </div>

            </section>

          </aside>

        </div>

      </main>
    </div>
  );
};

export default JobDetails;
