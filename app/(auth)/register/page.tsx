import type { Metadata } from "next";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Create Account | Nestora",
};

export default function RegisterPage() {
  return <RegisterForm />;
}