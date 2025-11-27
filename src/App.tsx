import { ThemeProvider } from "@/components/theme/theme-provider";
import { AuthProvider } from "@/context/AuthContext";
import MainRoutes from "@/routes/MainRoutes";
import { Toaster } from "react-hot-toast";

const App = () => {
  return (
    <AuthProvider>
      <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
        <Toaster position="top-center" reverseOrder={false} />
        <MainRoutes />
      </ThemeProvider>
    </AuthProvider>
  );
};

export default App;
