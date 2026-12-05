import { useCallback, useEffect, useMemo, useState } from "react";
import { useHeader } from "../context/HeaderContext";
import api from "../../services/api";
import { toast } from "react-toastify";
import { Pencil } from "lucide-react";

interface Company {
  id: string;
  name: string;
  description?: string | null;
  website?: string | null;
  location?: string | null;
  createdAt: string;
  userId: string;
  _count?: {
    jobs: number;
  };
}

interface Employer {
  id: string;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
}

interface CompaniesResponse {
  success: boolean;
  message?: string;
  count?: number;
  data: Company[];
}

interface EmployersResponse {
  success: boolean;
  data: Employer[];
}

const formatDate = (value: string) => {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export default function Companies() {
  const { setHeader } = useHeader();

  const [companies, setCompanies] = useState<Company[]>([]);
  const [employers, setEmployers] = useState<Employer[]>([]);

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [selectedCompany, setSelectedCompany] =
    useState<string | null>(null);

  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    name: "",
    description: "",
    website: "",
    location: "",
    userId: "",
  });

  const [editingCompany, setEditingCompany] =
    useState<Company | null>(null);

  // ========================================
  // HEADER
  // ========================================

  useEffect(() => {
    setHeader("Companies", "Review and manage company profiles");
  }, [setHeader]);

  // ========================================
  // FETCH COMPANIES
  // ========================================

  const fetchCompanies = useCallback(async () => {
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Please log in again.");
      }

      const response =
        await api.get<CompaniesResponse>("/admin/companies", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

      if (!response.data.success) {
        throw new Error(
          response.data.message || "Unable to fetch companies."
        );
      }

      setCompanies(
        Array.isArray(response.data.data)
          ? response.data.data
          : []
      );
    } catch (err: any) {
      toast.error(
        err.response?.data?.message ||
        err.message ||
        "Unable to load companies."
      );
    } finally {
      setLoading(false);
    }
  }, []);



  const availableEmployers = employers.filter(
    (employer) =>
      !companies.some(
        (company) => company.userId === employer.id
      )
  );

  // ========================================
  // FETCH EMPLOYERS
  // ========================================

  const fetchEmployers = useCallback(async () => {
    try {
      const response =
        await api.get<EmployersResponse>("/admin/users");

      if (response.data.success) {
        const employerUsers = response.data.data.filter(
          (user) => user.role === "EMPLOYER" && user.isActive
        );

        setEmployers(employerUsers);
      }
    } catch (err) {
      console.error("Employer fetch error:", err);
    }
  }, []);

  useEffect(() => {
    void fetchCompanies();
    void fetchEmployers();
  }, [fetchCompanies, fetchEmployers]);

  // ========================================
  // SEARCH
  // ========================================

  const filteredCompanies = useMemo(() => {
    const value = search.toLowerCase().trim();

    if (!value) return companies;

    return companies.filter((company) => {
      return (
        company.name.toLowerCase().includes(value) ||
        (company.location ?? "").toLowerCase().includes(value) ||
        (company.description ?? "").toLowerCase().includes(value) ||
        (company.website ?? "").toLowerCase().includes(value)
      );
    });
  }, [companies, search]);

  // ========================================
  // FORM HANDLING
  // ========================================

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setForm({
      name: "",
      description: "",
      website: "",
      location: "",
      userId: "",
    });
  };

  const handleAddCompany = () => {
    setEditingCompany(null);
    resetForm();
    setShowModal(true);

    if (employers.length === 0) {
      void fetchEmployers();
    }
  };

  const handleEditCompany = (company: Company) => {
    setEditingCompany(company);

    setForm({
      name: company.name || "",
      description: company.description || "",
      website: company.website || "",
      location: company.location || "",
      userId: company.userId,
    });

    setSelectedCompany(null);
    setShowModal(true);
  };

  // ========================================
  // CREATE COMPANY API
  // ========================================

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!form.name.trim()) {
      toast.error("Company name is required.");
      return;
    }

    if (!editingCompany && !form.userId) {
      toast.error("Please select an employer.");
      return;
    }

    try {
      setSaving(true);

      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Please log in again.");
      }

      const payload = {
        name: form.name.trim(),
        description: form.description.trim(),
        website: form.website.trim(),
        location: form.location.trim(),
      };

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const response = editingCompany
        ? await api.put(
          `/admin/companies/${editingCompany.id}`,
          payload,
          config
        )
        : await api.post(
          "/admin/companies",
          {
            ...payload,
            userId: form.userId,
          },
          config
        );

      if (!response.data.success) {
        throw new Error(
          response.data.message || "Unable to save company."
        );
      }

      toast.success(
        response.data.message ||
        (editingCompany
          ? "Company updated successfully."
          : "Company created successfully.")
      );

      setShowModal(false);
      setEditingCompany(null);
      resetForm();

      await fetchCompanies();
    } catch (err: any) {
      toast.error(
        err.response?.data?.message ||
        err.message ||
        "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  };

  // ========================================
  // INPUT STYLE
  // ========================================

  const inputClass =
    "mt-2 h-[44px] w-full rounded-[8px] border border-[#E1E5EC] bg-white px-3 text-[13px] text-[#26334A] outline-none transition focus:border-[#5B5CE2]";

  // ========================================
  // MAIN UI
  // ========================================

  return (
    <main className="min-h-screen bg-[#F7F8FC]">
      <section className="px-6 pb-10 pt-[54px] sm:px-8">

        {/* SEARCH + ADD BUTTON */}

        <div className="mb-8 flex items-start justify-between gap-5">
          <div className="w-full max-w-[430px]">
            <div className="flex h-[47px] items-center rounded-[9px] bg-white px-[14px] ring-1 ring-[#E5E8EF]">
              <input
                type="text"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search companies by name or location"
                className="w-full bg-transparent text-[14px] text-[#26334A] outline-none placeholder:text-[#71809A]"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleAddCompany}
            className="flex h-[43px] w-[150px] shrink-0 items-center justify-center rounded-[8px] bg-[#5B5CE2] text-[14px] font-semibold text-white transition hover:bg-[#5051D5] max-sm:w-auto max-sm:px-3"
          >
            + Add company
          </button>
        </div>

        {/* TABLE CONTROLS */}

        <div className="mb-4 flex items-center justify-between gap-3">
          <p className="text-sm text-[#697791]">
            {loading
              ? "Loading companies..."
              : `${filteredCompanies.length} of ${companies.length} companies`}
          </p>

          <button
            onClick={() => void fetchCompanies()}
            disabled={loading}
            className="rounded-lg px-3 py-2 text-sm font-semibold text-[#5B5CE2] hover:bg-[#EEF0FF] disabled:opacity-50"
          >
            {loading ? "Loading..." : "Refresh"}
          </button>
        </div>

        {/* COMPANY TABLE */}

        <div className="overflow-visible rounded-[16px] bg-white px-[22px] py-[18px] shadow-sm ring-1 ring-[#EEF0F5]">

          <div className="hidden grid-cols-[2fr_1.3fr_0.7fr_1.2fr_0.6fr] items-center border-b border-[#E1E5EC] px-[6px] pb-[15px] md:grid">
            {["Company", "Location", "Jobs", "Joined", "Actions"].map(
              (heading) => (
                <div
                  key={heading}
                  className="text-[12px] font-semibold text-[#687690]"
                >
                  {heading}
                </div>
              )
            )}
          </div>

          {loading ? (
            <div className="flex h-[150px] items-center justify-center text-sm text-[#697791]">
              Loading companies...
            </div>
          ) : filteredCompanies.length > 0 ? (
            filteredCompanies.map((company) => (
              <div
                key={company.id}
                className="relative border-b border-[#E1E5EC] last:border-b-0"
              >
                {/* DESKTOP ROW */}

                <div className="hidden min-h-[82px] grid-cols-[2fr_1.3fr_0.7fr_1.2fr_0.6fr] items-center px-[6px] md:grid">

                  <div className="flex min-w-0 items-center gap-[14px] pr-3">
                    <CompanyLogo name={company.name} />

                    <div className="min-w-0">
                      <p className="truncate text-[14px] font-semibold text-[#1D293D]">
                        {company.name}
                      </p>

                      {company.website && (
                        <p className="mt-1 truncate text-[11px] text-[#71809A]">
                          {company.website}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="truncate pr-2 text-[13px] text-[#66758F]">
                    {company.location || "Not specified"}
                  </div>

                  <div className="text-[13px] text-[#66758F]">
                    {company._count?.jobs ?? 0}
                  </div>

                  <div className="text-[13px] text-[#66758F]">
                    {formatDate(company.createdAt)}
                  </div>

                  <ActionButton
                    company={company}
                    onEdit={handleEditCompany}
                    selected={selectedCompany === company.id}
                    onClick={() =>
                      setSelectedCompany((current) =>
                        current === company.id
                          ? null
                          : company.id
                      )
                    }
                  />
                </div>

                {/* MOBILE ROW */}

                <div className="flex items-center justify-between gap-4 px-2 py-5 md:hidden">
                  <div className="flex min-w-0 items-center gap-3">
                    <CompanyLogo name={company.name} />

                    <div className="min-w-0">
                      <p className="truncate text-[14px] font-semibold text-[#1D293D]">
                        {company.name}
                      </p>

                      <p className="mt-1 text-[12px] text-[#66758F]">
                        {company.location || "Location not specified"}
                      </p>

                      <p className="mt-1 text-[12px] text-[#66758F]">
                        {company._count?.jobs ?? 0} jobs · Joined{" "}
                        {formatDate(company.createdAt)}
                      </p>
                    </div>
                  </div>

                  <ActionButton
                    company={company}
                    onEdit={handleEditCompany}
                    selected={selectedCompany === company.id}
                    onClick={() =>
                      setSelectedCompany((current) =>
                        current === company.id
                          ? null
                          : company.id
                      )
                    }
                  />
                </div>

              </div>
            ))
          ) : (
            <div className="flex h-[150px] items-center justify-center text-sm text-[#697791]">
              No companies found.
            </div>
          )}
        </div>
      </section>

      {/* =====================================
          ADD COMPANY MODAL
      ===================================== */}

      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !saving) {
              setShowModal(false);
            }
          }}
        >
          <div className="w-full max-w-[520px] max-h-[90vh] overflow-y-auto rounded-[16px] bg-white p-6 shadow-xl sm:p-8">

            {/* MODAL HEADER */}

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-[21px] font-semibold text-[#182336]">
                  {editingCompany ? "Edit Company" : "Add Company"}

                </h2>

                <p className="mt-1 text-[13px] text-[#71809A]">
                  {editingCompany
                    ? "Update company profile details."
                    : "Create a new company profile."}
                </p>
              </div>

              <button
                type="button"
                disabled={saving}
                onClick={() => {
                  setShowModal(false);
                }}
                className="text-xl text-[#71809A] hover:text-[#182336]"
              >
                ✕
              </button>
            </div>

            {/* FORM */}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">

              {/* COMPANY NAME */}

              <div>
                <label className="text-[13px] font-semibold text-[#26334A]">
                  Company Name *
                </label>

                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter company name"
                  className={inputClass}
                  required
                />
              </div>

              {/* EMPLOYER */}

              {!editingCompany && (

                <div>
                  <label className="text-[13px] font-semibold text-[#26334A]">
                    Assign Employer *
                  </label>

                  <select
                    name="userId"
                    value={form.userId}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  >
                    <option value="">
                      Select employer
                    </option>
                    {/* 
                  {employers.map((employer) => (
                    <option
                      key={employer.id}
                      value={employer.id}
                    >
                      {employer.name} ({employer.email})
                    </option>
                  ))} */}

                    {availableEmployers.map((employer) => (
                      <option key={employer.id} value={employer.id}>
                        {employer.name} ({employer.email})
                      </option>
                    ))}
                  </select>

                  {/* {employers.length === 0 && (
                  <p className="mt-2 text-[12px] text-amber-600">
                    No employer accounts found. Register an employer first.
                  </p>
                )} */}

                  {availableEmployers.length === 0 && (
                    <p className="mt-2 text-[12px] text-amber-600">
                      All employers already have a company.
                      Please register a new employer first.
                    </p>
                  )}
                </div>
              )}
              {/* LOCATION */}

              <div>
                <label className="text-[13px] font-semibold text-[#26334A]">
                  Location
                </label>

                <input
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="Ahmedabad, India"
                  className={inputClass}
                />
              </div>

              {/* WEBSITE */}

              <div>
                <label className="text-[13px] font-semibold text-[#26334A]">
                  Website
                </label>

                <input
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={handleChange}
                  placeholder="www.company.com"
                  className={inputClass}
                />
              </div>

              {/* DESCRIPTION */}

              <div>
                <label className="text-[13px] font-semibold text-[#26334A]">
                  Description
                </label>

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Write company description..."
                  rows={4}
                  className="mt-2 w-full resize-none rounded-[8px] border border-[#E1E5EC] bg-white p-3 text-[13px] text-[#26334A] outline-none focus:border-[#5B5CE2]"
                />
              </div>

              {/* BUTTONS */}

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => {
                    setShowModal(false);
                  }}
                  className="h-[43px] rounded-[8px] border border-[#E1E5EC] px-5 text-[13px] font-semibold text-[#66758F] hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={
                    saving ||
                    (!editingCompany && availableEmployers.length === 0)
                  }
                  className="h-[43px] rounded-[8px] bg-[#5B5CE2] px-6 text-[13px] font-semibold text-white hover:bg-[#5051D5] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving
                    ? editingCompany
                      ? "Updating..."
                      : "Creating..."
                    : editingCompany
                      ? "Update Company"
                      : "Save Company"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </main>
  );
}

// ========================================
// COMPANY LOGO
// ========================================

function CompanyLogo({ name }: { name: string }) {
  return (
    <div className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[9px] bg-[#EEF0FF] text-sm font-bold text-[#5B5CE2]">
      {name.trim().charAt(0).toUpperCase() || "C"}
    </div>
  );
}

// ========================================
// ACTION BUTTON
// ========================================

function ActionButton({
  company,
  selected,
  onEdit,
}: {
  company: Company;
  selected: boolean;
  onClick: () => void;
  onEdit: (company: Company) => void;

}) {
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => onEdit(company)}
        aria-label={`Actions for ${company.name}`}
        aria-expanded={selected}
        className="flex h-8 w-8 items-center cursor-pointer justify-center rounded-md text-[#172238] transition hover:bg-[#F4F5F8]"
      >
        <Pencil size={18}/>
      </button>
    </div>
  );
}
