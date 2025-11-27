import { ModeToggle } from "@/components/theme/mode-toggle";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Button } from "@/components/ui/button";
import { useForm, Controller } from "react-hook-form";
import { VerifyOtpPageProps } from "@/types/authentication-types";
import ErrorBlock from "@/components/ErrorBlock";
import InlineLoader from "@/components/loaders/InlineLoader";

const VerifyOtpPage: React.FC<VerifyOtpPageProps> = ({
  error,
  loading,
  handleVerify,
  email,
}) => {
  const { handleSubmit, control, formState } = useForm<{ otp: string }>();

  const { errors } = formState;

  const onSubmit = (data: { otp: string }) => {
    handleVerify({
      otp: data.otp,
    });
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden">
      {/* Light Mode Gradient */}
      <div
        className="absolute inset-0 z-0 block dark:hidden"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(255, 80, 120, 0.25), transparent 70%), #ffffff",
        }}
      />

      {/* Dark Mode Gradient */}
      <div
        className="absolute inset-0 z-0 hidden dark:block"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(255, 80, 120, 0.25), transparent 70%), #000000",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center p-4 min-h-screen">
        <div className="fixed top-4 right-4 z-50">
          <ModeToggle />
        </div>

        <div className="p-8 rounded-2xl bg-white dark:bg-neutral-900 border backdrop-blur-md shadow-lg w-full max-w-lg">
          <h2 className="text-xl md:text-3xl font-medium text-primary mb-3 capitalize text-center">
            Verify OTP
          </h2>
          <p className="mt-2 text-center text-muted-foreground text-sm">
            Enter your OTP sent to{" "}
            <span className="dark:text-white text-black font-medium">
              {email}
            </span>
          </p>
          {error && <ErrorBlock error={error} />}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-6 flex flex-col items-center"
          >
            <Controller
              name="otp"
              control={control}
              rules={{
                required: "OTP is required",
                minLength: { value: 6, message: "OTP must be 6 digits" },
              }}
              render={({ field }) => (
                <InputOTP
                  maxLength={6}
                  onChange={(value) => field.onChange(value)}
                >
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                  </InputOTPGroup>
                  <InputOTPSeparator />
                  <InputOTPGroup>
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              )}
            />

            {/* Error message */}
            {errors.otp && (
              <p className="text-red-500 text-sm mt-2">{errors.otp.message}</p>
            )}

            <Button
              type="submit"
              className="w-full mt-6 py-3 text-white font-medium cursor-pointer"
              disabled={loading}
            >
              {loading ? <InlineLoader /> : "Verify"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default VerifyOtpPage;
