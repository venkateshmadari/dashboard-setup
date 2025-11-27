import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DashboardPage from "@/pages/DashboardPage";
import UsersPage from "@/pages/UsersPage";
import PrivateRoutesProtection from "./PrivateRoutesProtection";
import ProjectsPage from "@/pages/ProjectsPage";
import ReportsPage from "@/pages/ReportsPage";
import PublicRoutes from "./PublicRoutes";
import VerifyOtpPage from "@/pages/auth/VerifyOtpPage";
import ResetPasswordPage from "@/pages/auth/ResetPasswordPage";
import Register from "@/containers/auth/Register";
import Login from "@/containers/auth/Login";
import ForgotPassword from "@/containers/auth/ForgotPassword";
import VerifyOtp from "@/containers/auth/VerifyOtp";
import ResetPassword from "@/containers/auth/ResetPassword";
import NotFoundPage from "@/components/NotFoundPage";
import Users from "@/containers/Users";

const MainRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route element={<PublicRoutes />}>
          <Route path="/auth/login" element={<Login />} />
          <Route path="/auth/register" element={<Register />} />
          <Route path="/auth/forgot-password" element={<ForgotPassword />} />
          <Route path="/auth/verify-password" element={<VerifyOtp />} />
          <Route path="/auth/reset-password" element={<ResetPassword />} />
        </Route>
        <Route element={<PrivateRoutesProtection />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/users" element={<Users />} />
          <Route path="/charger" element={<ReportsPage />} />
          <Route path="/settings" element={<ReportsPage />} />
          <Route path="/analytics" element={<ReportsPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/reports/analytics" element={<ProjectsPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  );
};

export default MainRoutes;
