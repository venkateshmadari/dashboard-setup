import ErrorBlock from "@/components/ErrorBlock";
import InlineLoader from "@/components/loaders/InlineLoader";
import { ModeToggle } from "@/components/theme/mode-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ForgotPasswordPageProps } from "@/types/authentication-types";
import { useForm } from "react-hook-form";
import { RiArrowLeftSLine } from "react-icons/ri";
import { Link } from "react-router-dom";

interface ForgotPasswordFormData {
  email: string;
}

const ForgotPasswordPage: React.FC<ForgotPasswordPageProps> = ({
  loading,
  error,
  handleForgotPassword,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>();

  const onSubmit = (data: ForgotPasswordFormData) => {
    handleForgotPassword({
      email: data.email,
    });
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden">
      {/* Light Mode Background */}
      <div
        className="absolute inset-0 z-0 dark:hidden block"
        style={{
          background:
            "radial-gradient(circle at top center, rgba(59,130,246,0.3), #ffffff 70%)",
        }}
      />

      {/* Dark Mode Background */}
      <div
        className="absolute inset-0 z-0 hidden dark:block"
        style={{
          background:
            "radial-gradient(circle at top center, rgba(59,130,246,0.4), #000000 80%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center p-4 min-h-screen">
        {/* Mode Toggle */}
        <div className="fixed top-4 right-4 z-50">
          <ModeToggle />
        </div>

        {/* Form Card */}
        <div className="p-8 rounded-2xl bg-white/80 dark:bg-neutral-900 border backdrop-blur-md shadow-lg w-full max-w-lg">
          <h2 className="text-3xl md:text-4xl font-medium  mb-3 capitalize text-center">
            Forgot password{" "}
          </h2>
          <p className="mt-2 text-center text-muted-foreground text-sm">
            Enter your registered email address. You’ll receive an OTP to verify
            your identity before resetting your password.
          </p>

          {error && <ErrorBlock error={error} />}

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
            <div>
              <Label
                htmlFor="email"
                className="text-gray-700 dark:text-gray-300"
              >
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                className="mt-2"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email address",
                  },
                })}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full py-5 text-white font-medium cursor-pointer"
              disabled={loading}
            >
              {loading ? <InlineLoader /> : "Reset Password"}
            </Button>
          </form>

          {/* Back to login */}
          <p className="text-center mt-3">
            <Link
              to="/auth/login"
              className="text-primary font-semibold inline-flex items-center gap-1 text-sm "
            >
              <RiArrowLeftSLine size={22} /> Back to login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
