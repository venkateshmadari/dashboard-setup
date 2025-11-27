import axiosInstance from "@/instance/instance";
import ForgotPasswordPage from "@/pages/auth/ForgotPassword";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleForgotPassword = async ({ email }: { email: string }) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axiosInstance.post("/auth/forgot-password", {
        email,
      });
      if (response?.status === 200) {
        toast.success(response?.data?.message);
        navigate(`/auth/verify-password?email=${email}`);
      }
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Registration failed";
      console.error(errorMessage);
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ForgotPasswordPage
      error={error}
      loading={loading}
      handleForgotPassword={handleForgotPassword}
    />
  );
};

export default ForgotPassword;
