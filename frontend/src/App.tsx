import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from './components/Home'
import JobList from './components/JobList'
import JobDetails from "./components/JobDetails";
// import PublicJobSeekerJobDetails from "./jobseeker/pages/JobDetails";
import Companies from "./components/Companies";
import CompaniesDetails from "./components/CompaniesDetails";
import About from "./components/About";
import AdminLayout from "./admin/layouts/AdminLayout";
import AdminDashboard from "./admin/pages/Dashboard";
import Users from "./admin/pages/Users";
import CompaniesPage from "./admin/pages/Companies";
import JobsPage from "./admin/pages/Jobs";
import ApplicationsPage from "./admin/pages/Applications";
import ReportsPage from "./admin/pages/Reports";
import SettingsPage from "./admin/pages/Settings";
import PublicLayout from "./layout/PublicLayout";
import { HeaderProvider } from "./admin/context/HeaderContext";
import Login from "./auth/Login";
import Register from "./auth/Register";
import ProtectedRoute from "./routes/ProtectedRoute";
import Profile from "./admin/pages/Profile";
import JobSeekerProfile from "./jobseeker/pages/JobSeekerProfile";
import JobSeekerDashboard from "./jobseeker/pages/Dashboard";
import JobSeekerLayout from "./jobseeker/layouts/JobSeekerLayout";
import JobSeekerApplications from "./jobseeker/pages/JobSeekerApplications";
import SavedJobs from "./jobseeker/pages/SavedJobs";
import NotFound from "./pages/NotFound";
import EmployerDashboard from "./employer/pages/Dashboard";
import EmployerLayout from "./employer/layouts/EmployerLayout";
import EmployerProfile from "./employer/pages/EmployerProfile";
import EmployerApplications from "./employer/pages/EmployerApplications";
import EmployerManageJobs from "./employer/pages/EmployerManageJobs";
import PostNewJob from "./employer/pages/PostNewJob";
import ResetPassword from "./auth/ResetPassword";
import ForgotPassword from "./auth/ForgotPassword";
import JobSeekerJobDetails from "./jobseeker/pages/JobDetails";
import EmployerJobDetails from "./employer/pages/JobDetails";
import EmployerApplicationsDetails from "./employer/pages/EmployerApplicationsDetails";
import JobSeekerApplicationsDetails from "./jobseeker/pages/JobSeekerApplicationsDetails";
import { ToastContainer } from "react-toastify";

import EmployerProfilePage from "./employer/pages/EmployerProfilePage";
import { useAuth } from "./context/AuthContext";

const HomeRoute = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="min-h-screen bg-[#f7f8fa]" aria-busy="true" />;
  }

  if (user?.role === "EMPLOYER") {
    return <Navigate to="/employer" replace />;
  }
  if (user?.role === "JOB_SEEKER") {
    return <Navigate to="/job-seeker" replace />;
  }

  return <Home />;
};

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* user Routes */}

          <Route path="/" element={<PublicLayout />}>
            <Route
              index
              element={<HomeRoute />}
            />
            <Route path="/job-list" element={<JobList />} />
            <Route path="/jobs/:id" element={<JobDetails />} />
            <Route path="/companies" element={<Companies />} />
            <Route path="/companies/:id" element={<CompaniesDetails />} />
            <Route path="/career-advice" element={<About />} />
          </Route>

          {/* Auth Route */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/forgot-password"
            element={<ForgotPassword />}
          />

          <Route
            path="/reset-password"
            element={<ResetPassword />}
          />

          {/* Admin Routes */}
          <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
            <Route path="/admin" element={<HeaderProvider>
              <AdminLayout /></HeaderProvider>}>
              <Route index element={<AdminDashboard />} />
              <Route path="users" element={<Users />} />
              <Route path="companies" element={<CompaniesPage />} />
              <Route path="jobs" element={<JobsPage />} />
              <Route path="applications" element={<ApplicationsPage />} />
              <Route path="reports" element={<ReportsPage />} />
              <Route path="settings" element={<SettingsPage />} />
              <Route path="profile" element={<Profile />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Route>

          {/* Job Seeker Role */}
          <Route path="/job-seeker" element={<JobSeekerLayout />}>
            <Route index element={<JobSeekerDashboard />} />
            <Route path="/job-seeker/jobs/:id" element={<JobSeekerJobDetails />} />
            <Route path="profile" element={<JobSeekerProfile />} />
            <Route path="applications" element={<JobSeekerApplications />} />
            <Route path="saved-jobs" element={<SavedJobs />} />
            <Route
              path="applications/:id"
              element={<JobSeekerApplicationsDetails />}
            />
          </Route>


          {/* Employer Role */}
          <Route path="/employer" element={<EmployerLayout />}>
            <Route index element={<EmployerDashboard />} />
            <Route path="profile" element={<EmployerProfilePage />} />
            <Route path="profile/:id" element={<EmployerProfile />} />
            <Route path="applications" element={<EmployerApplications />} />
            <Route path="managejobs" element={<EmployerManageJobs />} />
            {/* <Route path="postnewjob" element={<PostNewJob />} /> */}
            <Route path="jobs/create" element={<PostNewJob />} />
            <Route path="jobs/:id/edit" element={<EmployerJobDetails />} />
            <Route
              path="applications/:id"
              element={<EmployerApplicationsDetails />}
            />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </>
  )
}

export default App
