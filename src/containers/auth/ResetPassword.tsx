import ResetPasswordPage from "@/pages/auth/ResetPasswordPage";
import axiosInstance from "@/instance/instance";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useSearchParams } from "react-router-dom";

const ResetPassword = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [searchParams] = useSearchParams();
  const email = searchParams.get("email");
  const navigate = useNavigate();

  const handleResetPassword = async ({
    newPassword,
  }: {
    newPassword: string;
  }) => {
    setLoading(true);
    try {
      const response = await axiosInstance.post("/reset-password", {
        email,
        newPassword,
      });
      if (response?.status === 200) {
        toast.success(response?.data?.message);
        navigate("/auth/login");
      }
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message;
      setError(errorMessage);
      console.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  return (
    <ResetPasswordPage
      error={error}
      loading={loading}
      handleResetPassword={handleResetPassword}
    />
  );
};

export default ResetPassword;
