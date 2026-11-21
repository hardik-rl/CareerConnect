import { useEffect, useMemo, useState } from "react";
import { isAxiosError } from "axios";
import { Link } from "react-router-dom";
import api from "../services/api";

type Company = {
  id: string;
  name: string;
  description: string | null;
  location: string | null;
  logo: string | null;
  _count: {
    jobs: number;
  };
};

type CompaniesResponse = {
  success: boolean;
  message?: string;
  data: Company[];
};

const Companies = () => {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isCurrent = true;

    const fetchCompanies = async () => {
      try {
        const response = await api.get<CompaniesResponse>("/companies");

        if (!response.data.success || !Array.isArray(response.data.data)) {
          throw new Error(response.data.message || "Unable to load companies.");
        }

        if (isCurrent) {
          setCompanies(response.data.data);
        }
      } catch (requestError: unknown) {
        if (isCurrent) {
          setError(
            isAxiosError<{ message?: string }>(requestError)
              ? requestError.response?.data?.message || requestError.message
              : requestError instanceof Error
                ? requestError.message
                : "Unable to load companies.",
          );
        }
      } finally {
        if (isCurrent) {
          setLoading(false);
        }
      }
    };

    void fetchCompanies();

    return () => {
      isCurrent = false;
    };
  }, []);

  const filteredCompanies = useMemo(() => {
    const query = search.trim().toLowerCase();

    return companies.filter(
      (company) =>
        company.name.toLowerCase().includes(query) ||
        (company.location ?? "").toLowerCase().includes(query),
    );
  }, [companies, search]);

  return (
    <main className="min-h-[calc(100vh-76px)] bg-[#f7f8fc]">
      <div className="mx-auto max-w-[1280px] px-6 pb-20 pt-[47px] lg:px-0">
        {/* Page Heading */}
        <div>
          <h1 className="text-[38px] font-bold leading-[1.15] tracking-[-1px] text-[#1b2434]">
            Explore top companies
          </h1>

          <p className="mt-[9px] text-[16px] leading-6 text-[#68758d]">
            Discover companies that are actively hiring talented people.
          </p>
        </div>

        {/* Search */}
        <div className="mt-[38px]">
          <label
            htmlFor="company-search"
            className="mb-[7px] block text-[12px] font-semibold text-[#68758d]"
          >
            Search companies
          </label>

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="company-search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Company name or location"
              className="h-[47px] w-full rounded-[9px] border border-transparent bg-white px-[14px] text-[14px] text-[#1b2434] outline-none placeholder:text-[#68758d] focus:border-[#5b5ce2] sm:w-[500px]"
            />

            <button
              type="button"
              className="h-[43px] w-full rounded-[8px] bg-[#5b5ce2] px-[26px] text-[14px] font-semibold text-white transition hover:bg-[#4e4fd0] sm:w-[110px]"
            >
              Search
            </button>
          </div>
        </div>

        {/* Company Grid */}
        <div className="mt-[32px] grid grid-cols-1 gap-[30px] md:grid-cols-2 xl:grid-cols-3">
          {filteredCompanies.map((company) => (
            <Link
              key={company.id}
              to={`/companies/${company.id}`}
              className="group block"
            >
              <article className="h-[215px] rounded-[15px] bg-white px-[22px] py-[22px] transition duration-200 hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(30,40,70,0.07)]">
                {/* Company Header */}
                <div className="flex items-start">
                  <div
                    className="flex h-[53px] w-[53px] shrink-0 items-center justify-center overflow-hidden rounded-[13px] bg-[#eef0ff] text-[20px] font-semibold text-[#5b5ce2]"
                  >
                    {company.logo ? (
                      <img
                        src={company.logo}
                        alt={`${company.name} logo`}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      company.name.charAt(0)
                    )}
                  </div>

                  <div className="ml-[18px] pt-[5px]">
                    <h2 className="text-[18px] font-semibold leading-5 text-[#1b2434]">
                      {company.name}
                    </h2>

                    <p className="mt-[7px] text-[13px] text-[#68758d]">
                      {company.location || "Location not specified"}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <p className="mt-[28px] max-w-[315px] text-[14px] leading-[18px] text-[#68758d]">
                  {company.description || "No company description available."}
                </p>

                {/* Bottom */}
                <div className="mt-[19px] flex items-center justify-between">
                  <span className="text-[13px] font-semibold text-[#5b5ce2]">
                    {company._count.jobs} open{" "}
                    {company._count.jobs === 1 ? "position" : "positions"}
                  </span>

                  <span className="mr-[41px] text-[14px] font-semibold text-[#1b2434] transition group-hover:text-[#5b5ce2]">
                    View
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* Empty State */}
        {loading && (
          <div className="mt-8 rounded-[15px] bg-white px-6 py-12 text-center">
            <p className="text-[15px] text-[#68758d]">Loading companies...</p>
          </div>
        )}

        {!loading && error && (
          <div className="mt-8 rounded-[15px] bg-white px-6 py-12 text-center">
            <p role="alert" className="text-[15px] text-[#68758d]">
              {error}
            </p>
          </div>
        )}

        {!loading && !error && filteredCompanies.length === 0 && (
          <div className="mt-8 rounded-[15px] bg-white px-6 py-12 text-center">
            <p className="text-[15px] text-[#68758d]">
              No companies found.
            </p>
          </div>
        )}
      </div>
    </main>
  );
};

export default Companies;