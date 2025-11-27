import { ModeToggle } from "@/components/theme/mode-toggle";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { BiErrorCircle } from "react-icons/bi";
import { GoCheckCircleFill } from "react-icons/go";
import { Eye, EyeOff } from "lucide-react";
import {
  ResetPasswordFormValues,
  ResetPasswordPageProps,
} from "@/types/authentication-types";
import InlineLoader from "@/components/loaders/InlineLoader";
import ErrorBlock from "@/components/ErrorBlock";

const ResetPasswordPage: React.FC<ResetPasswordPageProps> = ({
  loading,
  error,
  handleResetPassword,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const { register, handleSubmit, watch, formState } =
    useForm<ResetPasswordFormValues>({
      mode: "onChange",
    });
  const { errors } = formState;

  const newPassword = watch("newPassword");

  const isMinLength = newPassword?.length >= 8;
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(newPassword || "");

  const onSubmit = (data: ResetPasswordFormValues) => {
    handleResetPassword({
      newPassword: data.newPassword,
    });
  };

  return (
    <div className="min-h-screen w-full relative bg-black">
      {/* Light Mode Background */}
      <div
        className="absolute inset-0 z-0 block dark:hidden"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(16, 185, 129, 0.25), transparent 70%), #ffffff",
        }}
      />

      {/* Dark Mode Background */}
      <div
        className="absolute inset-0 z-0 hidden dark:block"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(16, 185, 129, 0.25), transparent 70%), #000000",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center p-4 min-h-screen">
        <div className="fixed top-4 right-4 z-50">
          <ModeToggle />
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="p-8 rounded-2xl bg-white dark:bg-neutral-900 border backdrop-blur-md shadow-lg w-full max-w-md flex flex-col"
        >
          <h2 className="text-2xl md:text-3xl font-medium text-primary mb-4 text-center">
            Reset Password
          </h2>

          {error && <ErrorBlock error={error} />}

          {/* New Password */}
          <div className="mb-4">
            <Label htmlFor="newPassword">New Password</Label>
            <div className="relative mt-2">
              <Input
                id="newPassword"
                type={showPassword ? "text" : "password"}
                placeholder="Enter new password"
                className="pr-10" // make space for icon
                {...register("newPassword", {
                  required: "New password is required",
                  minLength: {
                    value: 8,
                    message: "Password must be at least 8 characters",
                  },
                  pattern: {
                    value: /[!@#$%^&*(),.?":{}|<>]/,
                    message: "Password must contain a special character",
                  },
                })}
              />
              {/* Eye Icon */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
            {errors.newPassword && (
              <p className="text-red-500 text-sm mt-1">
                {errors.newPassword.message}
              </p>
            )}
          </div>

          {/* Password conditions */}
          <div className="my-3 flex flex-col gap-3 text-muted-foreground text-sm">
            <div className="flex items-center gap-2">
              {isMinLength ? (
                <GoCheckCircleFill className="text-primary w-5 h-5" />
              ) : (
                <BiErrorCircle className="text-gray-400 w-5 h-5" />
              )}
              <span>At least 8 characters</span>
            </div>
            <div className="flex items-center gap-2">
              {hasSpecialChar ? (
                <GoCheckCircleFill className="text-primary w-5 h-5" />
              ) : (
                <BiErrorCircle className="text-gray-400 w-5 h-5" />
              )}
              <span>Contains special character</span>
            </div>
          </div>

          <div className="mb-4 mt-3">
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <div className="relative mt-2">
              <Input
                id="confirmPassword"
                type={showPassword ? "text" : "password"}
                placeholder="Confirm new password"
                className="pr-10"
                {...register("confirmPassword", {
                  required: "Confirm password is required",
                  validate: (value) =>
                    value === newPassword || "Passwords do not match",
                })}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-1">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full mt-4 py-3 text-white  font-medium cursor-pointer"
            disabled={loading}
          >
            {loading ? <InlineLoader /> : "Confirm"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
