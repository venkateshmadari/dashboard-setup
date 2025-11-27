import { useAuth } from "@/context/AuthContext";
import LoginPage from "@/pages/auth/LoginPage";
import { LoginFormInputs } from "@/types/authentication-types";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Login = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const { userLogin } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const onSubmit = async (data: LoginFormInputs) => {
    setLoading(true);
    try {
      await userLogin({ email: data.email, password: data.password });
      const from = location?.state?.from?.pathname || "/";
      navigate(from, { replace: true });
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

  return <LoginPage error={error} loading={loading} handleLogin={onSubmit} />;
};

export default Login;
