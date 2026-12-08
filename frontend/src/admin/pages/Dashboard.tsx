import { useEffect, useState } from "react";
import { useHeader } from "../context/HeaderContext";
import api from "../../services/api";

// ========================================
// TYPES
// ========================================

interface DashboardStats {
  totalUsers: number;
  activeJobs: number;
  totalApplications: number;
  reports?: number;
}

interface ActivityData {
  date: string;
  count: number;
}

interface RecentJob {
  id: string;
  title: string;
  createdAt: string;
  company?: {
    name: string;
  };
}

interface RecentApplication {
  id: string;
  createdAt: string;
  user?: {
    name?: string;
    firstName?: string;
  };
  job?: {
    title?: string;
  };
}

interface DashboardResponse {
  stats: DashboardStats;
  applicationActivity: ActivityData[];
  recentJobs: RecentJob[];
  recentApplications: RecentApplication[];
}

interface ActivityItem {
  id: string;
  title: string;
  subtitle: string;
  createdAt: string;
}

// ========================================
// COMPONENT
// ========================================

const AdminDashboard = () => {
  const { setHeader } = useHeader();

  const [dashboard, setDashboard] =
    useState<DashboardResponse | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [adminName, setAdminName] = useState("Admin");

  // ========================================
  // HEADER + ADMIN NAME
  // ========================================

  useEffect(() => {
    setHeader(
      "Overview",
      "Monitor your platform activity and performance"
    );

    try {
      const storedUser = localStorage.getItem("user");

      if (storedUser) {
        const user = JSON.parse(storedUser);

        setAdminName(
          user.name ||
          user.firstName ||
          "Admin"
        );
      }
    } catch (err) {
      console.error("User data error:", err);
    }
  }, [setHeader]);

  // ========================================
  // FETCH DASHBOARD API
  // ========================================

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/admin/dashboard");

        const result =
          response.data.data || response.data;

        console.log("ADMIN DASHBOARD:", result);
        console.log(
          "APPLICATION ACTIVITY:",
          result.applicationActivity
        );

        setDashboard(result);
      } catch (err: any) {
        console.error("Dashboard API Error:", err);

        setError(
          err.response?.data?.message ||
          "Unable to load dashboard data."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  // ========================================
  // STAT CARDS
  // ========================================

  const stats = [
    {
      title: "Total Users",
      value: dashboard?.stats?.totalUsers ?? 0,
    },
    {
      title: "Active Jobs",
      value: dashboard?.stats?.activeJobs ?? 0,
    },
    {
      title: "Applications",
      value: dashboard?.stats?.totalApplications ?? 0,
    },
    {
      title: "Reports",
      value: dashboard?.stats?.reports ?? "—",
    },
  ];

  // ========================================
  // APPLICATION ACTIVITY - LAST 7 DAYS
  // ========================================

  const chartData = Array.from(
    { length: 7 },
    (_, index) => {
      const date = new Date();

      // Use UTC dates to match backend aggregation
      date.setUTCHours(0, 0, 0, 0);

      date.setUTCDate(
        date.getUTCDate() - (6 - index)
      );

      const dateKey = date.toISOString().slice(0, 10);

      const activity =
        dashboard?.applicationActivity?.find(
          (item) =>
            String(item.date).slice(0, 10) === dateKey
        );

      return {
        date: dateKey,
        count: Number(activity?.count ?? 0),
      };
    }
  );

  const maxCount = Math.max(
    ...chartData.map((item) => item.count),
    1
  );

  // ========================================
  // RECENT ACTIVITY
  // ========================================

  const recentActivities: ActivityItem[] = [
    ...(dashboard?.recentJobs || []).map((job) => ({
      id: `job-${job.id}`,
      title: "New job posted",
      subtitle: `${
        job.title
      } • ${job.company?.name || "Employer"}`,
      createdAt: job.createdAt,
    })),

    ...(dashboard?.recentApplications || []).map(
      (application) => ({
        id: `application-${application.id}`,
        title: "New application received",
        subtitle: `${
          application.user?.name ||
          application.user?.firstName ||
          "Candidate"
        } applied for ${
          application.job?.title || "a job"
        }`,
        createdAt: application.createdAt,
      })
    ),
  ]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    )
    .slice(0, 5);

  // ========================================
  // FORMAT ACTIVITY TIME
  // ========================================

  const formatTime = (date: string) => {
    if (!date) return "";

    const timestamp = new Date(date).getTime();

    if (Number.isNaN(timestamp)) return "";

    const diff = Math.max(
      0,
      Date.now() - timestamp
    );

    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (minutes < 1) return "Just now";

    if (minutes < 60) {
      return `${minutes} minutes ago`;
    }

    if (hours < 24) {
      return `${hours} hours ago`;
    }

    if (days < 7) {
      return `${days} days ago`;
    }

    return new Date(date).toLocaleDateString();
  };

  // ========================================
  // LOADING STATE
  // ========================================

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-78px)] bg-[#F7F8FC] flex items-center justify-center">
        <p className="text-[14px] text-[#71809A]">
          Loading dashboard...
        </p>
      </div>
    );
  }

  // ========================================
  // ERROR STATE
  // ========================================

  if (error) {
    return (
      <div className="min-h-[calc(100vh-78px)] bg-[#F7F8FC] px-8 py-10">
        <div className="rounded-[14px] bg-white p-6">
          <p className="text-[15px] font-medium text-red-500">
            {error}
          </p>

          <button
            onClick={() => window.location.reload()}
            className="mt-4 rounded-lg bg-[#5C5BE2] px-5 py-2 text-sm text-white"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  // ========================================
  // MAIN UI
  // ========================================

  return (
    <div
      className="
        min-h-[calc(100vh-78px)]
        bg-[#F7F8FC]
        px-[32px]
        pb-[50px]
        pt-[34px]
        max-md:px-[20px]
        max-sm:px-[16px]
        max-sm:pt-[24px]
      "
    >
      {/* =====================================
          WELCOME
      ===================================== */}

      <section>
        <h2
          className="
            text-[28px]
            font-semibold
            leading-[34px]
            tracking-[-0.5px]
            text-[#182336]
            max-sm:text-[24px]
            max-sm:leading-[30px]
          "
        >
          Welcome back, {adminName}
        </h2>

        <p
          className="
            mt-[5px]
            text-[14px]
            leading-[20px]
            text-[#71809A]
          "
        >
          Here is what is happening across CareerConnect.
        </p>
      </section>

      {/* =====================================
          STAT CARDS
      ===================================== */}

      <section
        className="
          mt-[39px]
          grid
          grid-cols-4
          gap-[30px]
          xl:gap-[30px]
          lg:grid-cols-4
          md:grid-cols-2
          max-md:mt-[30px]
          max-md:gap-[20px]
          max-sm:grid-cols-1
        "
      >
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="
              h-[132px]
              rounded-[14px]
              bg-white
              px-[20px]
              py-[22px]
              max-sm:h-auto
              max-sm:min-h-[125px]
            "
          >
            <p
              className="
                text-[13px]
                leading-[16px]
                text-[#71809A]
              "
            >
              {stat.title}
            </p>

            <p
              className="
                mt-[18px]
                text-[30px]
                font-semibold
                leading-[30px]
                tracking-[-0.5px]
                text-[#182336]
              "
            >
              {typeof stat.value === "number"
                ? stat.value.toLocaleString("en-IN")
                : stat.value}
            </p>

            <p
              className="
                mt-[8px]
                text-[12px]
                font-medium
                leading-[15px]
                text-[#71809A]
              "
            >
              {stat.title === "Reports"
                ? "Data not available"
                : "Live platform data"}
            </p>
          </div>
        ))}
      </section>

      {/* =====================================
          ACTIVITY + RECENT ACTIVITY
      ===================================== */}

      <section
        className="
          mt-[38px]
          grid
          grid-cols-[minmax(0,1fr)_350px]
          gap-[28px]
          xl:grid-cols-[minmax(0,2.18fr)_350px]
          lg:grid-cols-[minmax(0,1fr)_330px]
          md:grid-cols-1
          max-md:mt-[24px]
        "
      >
        {/* =====================================
            APPLICATION ACTIVITY CHART
        ===================================== */}

        <div
          className="
            h-[300px]
            rounded-[14px]
            bg-white
            px-[24px]
            py-[28px]
            max-md:h-[280px]
            max-sm:h-[260px]
            max-sm:px-[20px]
            max-sm:py-[22px]
          "
        >
          <h3
            className="
              text-[18px]
              font-semibold
              leading-[22px]
              text-[#182336]
            "
          >
            Application activity
          </h3>

          {/* Dynamic Chart Bars */}

          <div
            className="
              flex
              h-[205px]
              items-end
              justify-center
              gap-[44px]
              pt-[30px]
              max-lg:gap-[30px]
              max-md:gap-[38px]
              max-sm:gap-[20px]
              max-sm:pt-[25px]
            "
          >
            {chartData.map((item) => {
              const barHeight =
                item.count > 0
                  ? Math.max(
                      (item.count / maxCount) * 182,
                      8
                    )
                  : 0;

              return (
                <div
                  key={item.date}
                  className="
                    flex
                    h-full
                    items-end
                    justify-center
                  "
                >
                  <div
                    title={`${item.count} applications`}
                    className="
                      w-[38px]
                      shrink-0
                      rounded-[9px]
                      bg-[#5C5BE2]
                      transition-all
                      duration-500
                      max-md:w-[34px]
                      max-sm:w-[28px]
                    "
                    style={{
                      height: `${barHeight}px`,
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* =====================================
            RECENT ACTIVITY
        ===================================== */}

        <div
          className="
            h-[300px]
            overflow-y-auto
            scrollbar-thin
            scrollbar-thumb-[#D9D9D9]
            scrollbar-track-[#F7F8FC]
            rounded-[14px]
            bg-white
            px-[24px]
            py-[28px]
            max-md:h-auto
            max-sm:px-[20px]
            max-sm:py-[22px]
          "
        >
          <h3
            className="
              text-[18px]
              font-semibold
              leading-[22px]
              text-[#182336]
            "
          >
            Recent activity
          </h3>

          <div className="mt-[25px] space-y-[14px]">
            {recentActivities.length > 0 ? (
              recentActivities.map((activity) => (
                <div key={activity.id}>
                  <p
                    className="
                      text-[14px]
                      font-semibold
                      leading-[17px]
                      text-[#253044]
                    "
                  >
                    {activity.title}
                  </p>

                  <p
                    className="
                      mt-[5px]
                      text-[12px]
                      leading-[15px]
                      text-[#71809A]
                    "
                  >
                    {activity.subtitle}
                  </p>

                  <p
                    className="
                      mt-[4px]
                      text-[11px]
                      leading-[15px]
                      text-[#9AA4B5]
                    "
                  >
                    {formatTime(activity.createdAt)}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-[13px] text-[#71809A]">
                No recent activity found.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;
