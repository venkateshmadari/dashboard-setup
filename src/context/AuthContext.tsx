import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import Preloader from "@/components/loaders/Preloader";
import axiosInstance from "@/instance/instance";

type AuthContextTypes = {
  userData: User | null;
  loading: boolean;
  userLogin: (credentials: {
    email: string;
    password: string;
  }) => Promise<void>;
  updateUser: (updateData: {
    fullName?: string;
    email: string;
    phoneNumber?: string | null;
  }) => any;
  getUserData: () => Promise<void>;
  logout: () => void;
  error: string | null;
};

export type User = {
  id: number;
  fullName: string;
  email: string;
  phoneNumber: string | null;
  createdAt: string;
  updatedAt: string;
};

export const AuthContext = createContext<AuthContextTypes | undefined>(
  undefined
);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [userData, setUserData] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const getUserData = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axiosInstance.get("/admin/auth/getUserData");
      if (response?.status === 200) {
        setUserData(response.data.data);
        return response.data.data;
      }
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message;
      console.error(errorMessage);
      setError(errorMessage);
      setUserData(null);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        await getUserData();
      } catch {
        setUserData(null);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, [getUserData]);

  const userLogin = async ({
    email,
    password,
  }: {
    email: string;
    password: string;
  }) => {
    try {
      setError(null);
      const response = await axiosInstance.post("/admin/auth/login", {
        email,
        password,
      });
      if (response.status === 200) {
        await getUserData();
      }
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message;
      console.log(errorMessage);
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  };

  const updateUser = useCallback(
    async (updateData: {
      fullName?: string;
      phoneNumber?: string | null;
      email: string;
    }) => {
      setError(null);
      if (!userData?.id) {
        throw new Error("User ID is not available");
      }
      try {
        const response = await axiosInstance.put(
          `/admin/employee/${userData?.id}`,
          updateData
        );

        if (response?.status === 200) {
          setUserData((prev) =>
            prev
              ? {
                  ...prev,
                  fullName: updateData.fullName ?? prev.fullName,
                  email: updateData.email ?? prev.email,
                  phoneNumber: updateData.phoneNumber ?? prev.phoneNumber,
                }
              : null
          );

          return response;
        }
      } catch (error: any) {
        const errorMessage =
          error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message;
        console.error("Update failed:", errorMessage);
        setError(errorMessage);
        throw new Error(errorMessage);
      }
    },
    [userData?.id]
  );

  const logout = useCallback(async () => {
    try {
      await axiosInstance.get("/admin/auth/logout");
      setUserData(null);
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message;
      console.log(errorMessage);
    }
  }, []);

  const value = useMemo(
    () => ({
      userData,
      loading,
      userLogin,
      logout,
      error,
      getUserData,
      updateUser,
    }),
    [userData, loading, userLogin, error, logout, getUserData, updateUser]
  );

  return (
    <AuthContext.Provider value={value}>
      {loading ? <Preloader /> : children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};
