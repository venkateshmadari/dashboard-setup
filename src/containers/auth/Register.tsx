import axiosInstance from "@/instance/instance";
import RegisterPage from "@/pages/auth/RegisterPage";
import { registerFunctionTypes } from "@/types/authentication-types";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const registerUser = async ({
    fullName,
    email,
    password,
  }: registerFunctionTypes) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axiosInstance.post("/auth/register", {
        fullName,
        email,
        password,
      });
      if (response?.status === 201) {
        toast.success(response?.data?.message);
        navigate("/auth/login");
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
    <>
      <RegisterPage
        error={error}
        loading={loading}
        registerUser={registerUser}
      />
    </>
  );
};

export default Register;
