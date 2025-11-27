import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GiCheckMark } from "react-icons/gi";
import { Eye, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";
import { ModeToggle } from "@/components/theme/mode-toggle";
import { FaStarOfLife } from "react-icons/fa6";
import { BsExclamationLg } from "react-icons/bs";
import { FcGoogle } from "react-icons/fc";
import { IoLogoGithub } from "react-icons/io";
import InlineLoader from "@/components/loaders/InlineLoader";
import ErrorBlock from "@/components/ErrorBlock";
import {
  RegisterFormData,
  RegisterPageProps,
} from "@/types/authentication-types";

const RegisterPage: React.FC<RegisterPageProps> = ({
  loading,
  error,
  registerUser,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterFormData>();

  const onSubmit = (data: RegisterFormData) => {
    registerUser({
      fullName: data.fullName,
      email: data.email,
      password: data.password,
    });
  };

  const password = watch("password");

  const amenities = [
    "Dashboard setup",
    "Authentication pages",
    "Api integration",
    "With type safety",
    "Easily editable",
  ];

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-background text-foreground transition-colors">
      <div className="absolute inset-0 w-full h-full">
        <img
          src="/gradient.jpg"
          alt="Gradient background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20 dark:bg-black/40 backdrop-blur-sm"></div>
      </div>

      <div className="fixed top-4 right-4 z-50">
        <ModeToggle />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto p-4">
        <div className="dark:bg-muted bg-white backdrop-blur-md rounded-3xl p-4 flex flex-col md:flex-row gap-4 shadow-xl transition-colors">
          <div className="w-full md:w-1/2 rounded-2xl flex items-center justify-center p-4 md:p-8 overflow-y-auto">
            <div className="w-full max-w-md space-y-6">
              <div className="space-y-2 text-center">
                <h1 className="text-3xl md:text-4xl font-medium text-foreground mb-3 capitalize inline-flex items-center">
                  Create Account
                  <span>
                    <BsExclamationLg className="text-secondary" />
                  </span>
                </h1>
                <p className="text-muted-foreground">
                  Enter your details to get started
                </p>
              </div>
              {error && <ErrorBlock error={error} />}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Full Name */}
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    placeholder="John Doe"
                    {...register("fullName", {
                      required: "Full name is required",
                      minLength: {
                        value: 2,
                        message: "Name must be at least 2 characters",
                      },
                    })}
                  />
                  {errors.fullName && (
                    <p className="text-sm text-destructive">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address",
                      },
                    })}
                  />
                  {errors.email && (
                    <p className="text-sm text-destructive">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        {...register("password", {
                          required: "Password is required",
                          minLength: {
                            value: 8,
                            message: "Password must be at least 8 characters",
                          },
                        })}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                    {errors.password && (
                      <p className="text-sm text-destructive">
                        {errors.password.message}
                      </p>
                    )}
                  </div>

                  {/* Confirm Password */}
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirm Password</Label>
                    <div className="relative">
                      <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="••••••••"
                        {...register("confirmPassword", {
                          required: "Please confirm your password",
                          validate: (value) =>
                            value === password || "Passwords do not match",
                        })}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                    {errors.confirmPassword && (
                      <p className="text-sm text-destructive">
                        {errors.confirmPassword.message}
                      </p>
                    )}
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full cursor-pointer bg-secondary hover:bg-secondary"
                  disabled={loading}
                >
                  {loading ? <InlineLoader /> : "Create Account"}
                </Button>
                {/* Divider */}
                <div className="flex items-center gap-4 my-4">
                  <div className="flex-1 h-px bg-border"></div>
                  <span className="text-sm text-muted-foreground">
                    or continue with
                  </span>
                  <div className="flex-1 h-px bg-border"></div>
                </div>

                {/* Social Login Buttons */}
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
                <p className="text-center text-sm text-muted-foreground">
                  Already have an account?{" "}
                  <Link
                    to="/auth/login"
                    className="text-secondary hover:underline font-medium"
                  >
                    Sign in
                  </Link>
                </p>
              </form>
            </div>
          </div>

          {/* Right - Amenities Section */}
          <div className="w-full dark:bg-black bg-muted md:w-1/2 rounded-2xl overflow-hidden flex flex-col justify-center items-center p-8 text-center relative">
            <h2 className="text-2xl font-medium mb-8 inline-flex items-center gap-1 text-primary">
              <FaStarOfLife className="h-6 w-6" />
              Amenities We Offer
            </h2>
            <ul className="space-y-2 text-sm md:text-base text-start font-medium">
              {amenities.map((item, index) => (
                <li key={index} className="rounded-lg py-2 px-4 ">
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <GiCheckMark className="text-primary" /> {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
export default RegisterPage;
