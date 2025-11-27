import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { ModeToggle } from "@/components/theme/mode-toggle";
import { BiSolidDashboard } from "react-icons/bi";
import { FcGoogle } from "react-icons/fc";
import { IoLogoGithub } from "react-icons/io";
import { Link } from "react-router-dom";
import { FaStarOfLife } from "react-icons/fa6";
import { BsExclamationLg } from "react-icons/bs";
import ErrorBlock from "@/components/ErrorBlock";
import InlineLoader from "@/components/loaders/InlineLoader";
import { LoginFormInputs, LoginPageTypes } from "@/types/authentication-types";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import ImageLoader from "@/components/loaders/ImageLoader";

const LoginPage: React.FC<LoginPageTypes> = ({
  loading,
  error,
  handleLogin,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormInputs>({
    defaultValues: {
      email: "admin@gmail.com",
      password: "password",
    },
  });

  const onSubmit = async (data: LoginFormInputs) => {
    handleLogin({
      email: data.email,
      password: data.password,
    });
  };

  return (
    <div className="min-h-screen w-full relative">
      {/* Radial Gradient Background from Top */}
      <div
        className="absolute inset-0 z-0 dark:hidden block"
        style={{
          background:
            "radial-gradient(125% 125% at 50% 10%, #fafaf9 40%, #ed4f01 140%)",
        }}
      />
      <div
        className="absolute inset-0 z-0 dark:block hidden"
        style={{
          background:
            "radial-gradient(135% 135% at 50% 10%, #000 40%, #ed4f01 140%)",
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center p-4 min-h-screen">
        <div className="fixed top-4 right-4 z-50">
          <ModeToggle />
        </div>

        <Card className="w-full max-w-6xl dark:bg-muted bg-white rounded-3xl shadow-2xl overflow-hidden p-6 border-0">
          <div className="grid md:grid-cols-2 gap-0">
            {/* Left Side */}
            <div className="relative rounded-2xl overflow-hidden p-12 md:p-16 flex flex-col justify-between min-h-[400px] md:min-h-[600px]">
              <div className="absolute inset-0">
                <LazyLoadImage
                  src="/gradient.jpg"
                  className="w-full h-full object-cover"
                  alt="Dashboard Preview"
                  placeholder={<ImageLoader />}
                  effect="blur"
                  threshold={100}
                  wrapperProps={{
                    style: {
                      width: "100%",
                      height: "100%",
                      borderRadius: "9999px",
                      overflow: "hidden",
                      transition: "all 0.3s ease",
                    },
                  }}
                />
              </div>
              <div className="absolute inset-0 bg-black/20 dark:bg-black/40"></div>

              <div className="relative z-10 flex justify-between flex-col h-full">
                <div className="w-12 h-12 flex items-center justify-center mb-8">
                  <BiSolidDashboard className="h-12 w-12 text-secondary" />
                </div>

                <div className="space-y-4">
                  <p className="text-white/90 text-lg font-light">
                    You can easily
                  </p>
                  <h1 className="text-white text-4xl md:text-3xl font-medium leading-tight">
                    Get access your personal hub for clarity and productivity
                  </h1>
                </div>
              </div>
            </div>

            {/* Right Side - Form */}
            <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center dark:bg-muted bg-white">
              <div className="mb-9">
                <FaStarOfLife className="h-8 w-8 text-primary" />
              </div>

              <h2 className="text-3xl md:text-4xl font-medium text-foreground mb-3 capitalize inline-flex items-center">
                Welcome back{" "}
                <span>
                  <BsExclamationLg className="text-primary" />
                </span>
              </h2>
              <p className="text-muted-foreground mb-8 text-sm md:text-base">
                Access your tasks, notes, and projects anytime, anywhere and
                keep everything flowing in one place.
              </p>

              {error && <ErrorBlock error={error} />}

              {/* Form */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* Email Input */}
                <div>
                  <Label htmlFor="email" className="text-foreground">
                    Your email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    className="mt-2"
                    {...register("email", { required: "Email is required" })}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Password Input */}
                <div>
                  <Label htmlFor="password" className="text-foreground">
                    Password
                  </Label>
                  <div className="relative mt-2">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      className="pr-12"
                      {...register("password", {
                        required: "Password is required",
                      })}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.password.message}
                    </p>
                  )}
                </div>

                {/* Forgot Password */}
                <p className="text-sm flex justify-between text-muted-foreground -my-1 mb-2">
                  <span>Didn't remember password?</span>
                  <Link
                    to="/auth/forgot-password"
                    className="text-primary cursor-pointer"
                  >
                    Forgot password
                  </Link>
                </p>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full text-white py-5 font-medium cursor-pointer"
                  disabled={loading}
                >
                  {loading ? <InlineLoader /> : "Get Started"}
                </Button>
              </form>

              {/* Divider */}
              <div className="flex items-center gap-4 my-6">
                <div className="flex-1 h-px bg-border"></div>
                <span className="text-sm text-muted-foreground">
                  or continue with
                </span>
                <div className="flex-1 h-px bg-border"></div>
              </div>

              {/* Social Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  className="py-5 bg-transparent inline-flex items-center gap-2 cursor-pointer"
                >
                  <FcGoogle />
                  <span className="text-sm">Google</span>
                </Button>
                <Button
                  variant="outline"
                  className="py-5 bg-transparent inline-flex items-center gap-2 cursor-pointer"
                >
                  <IoLogoGithub />
                  <span className="text-sm">Github</span>
                </Button>
              </div>

              {/* Sign Up Link */}
              <p className="text-center text-sm text-muted-foreground mt-6">
                Don't have an account?{" "}
                <Link to="/auth/register" className="font-medium text-primary">
                  Sign up
                </Link>
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
export default LoginPage;
