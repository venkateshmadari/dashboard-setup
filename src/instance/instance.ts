import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_PUBLIC_BACKEND_URL,
  withCredentials: true,
});

export const refreshToken = async () => {
  try {
    const res = await axiosInstance.get("/admin/auth/refresh-token");
    return res;
  } catch (error) {
    console.error("Error refreshing token:", error);
    return null;
  }
};

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshResponse = await refreshToken();

        if (refreshResponse) {
          return axiosInstance(originalRequest);
        }
      } catch (refreshError) {
        console.error("Refresh token failed:", refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
