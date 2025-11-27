export type LoginFormInputs = {
  email: string;
  password: string;
};

export type LoginPageTypes = {
  loading: boolean;
  error: string | null;
  handleLogin: (data: { email: string; password: string }) => void;
};

export type RegisterFormData = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export type RegisterPageProps = {
  loading: boolean;
  error: string | null;
  registerUser: (data: {
    fullName: string;
    email: string;
    password: string;
  }) => void;
};

export type registerFunctionTypes = {
  fullName: string;
  email: string;
  password: string;
};

export type ForgotPasswordPageProps = {
  loading: boolean;
  error: string | null;
  handleForgotPassword: (data: { email: string }) => void;
};

export type VerifyOtpPageProps = {
  loading: boolean;
  error: string | null;
  handleVerify: (data: { otp: string }) => void;
  email?: string | null;
};

export type ResetPasswordFormValues = {
  newPassword: string;
  confirmPassword: string;
};

export type ResetPasswordPageProps = {
  loading: boolean;
  error: string | null;
  handleResetPassword: (data: { newPassword: string }) => void;
};
