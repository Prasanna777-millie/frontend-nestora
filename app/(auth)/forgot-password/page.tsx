import type { Metadata } from "next";
import ForgotPasswordForm from "@/components/auth/forgetpasswordform";

export const metadata: Metadata = {
  title: "Forgot Password | Nestora",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}