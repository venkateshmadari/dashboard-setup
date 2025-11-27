import axiosInstance from "@/instance/instance";
import VerifyOtpPage from "@/pages/auth/VerifyOtpPage";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useSearchParams } from "react-router-dom";

const VerifyOtp = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [searchParams] = useSearchParams();
  const email = searchParams.get("email");
  const navigate = useNavigate();

  const handleVerify = async ({ otp }: { otp: string }) => {
    setLoading(true);
    try {
      const response = await axiosInstance.post("/verify", {
        email,
        otp,
      });
      if (response?.status === 200) {
        toast.success(response?.data?.message);
        navigate(`/auth/reset-password?email=${email}`);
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
    <VerifyOtpPage
      error={error}
      loading={loading}
      handleVerify={handleVerify}
      email={email}
    />
  );
};

export default VerifyOtp;
