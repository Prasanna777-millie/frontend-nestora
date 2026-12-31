"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";

import { ForgotPasswordDto } from "@/lib/dto/forget-password.dto";
import FormField from "@/components/ui/FormField";
import styles from "./auth.module.css";

export default function ForgotPasswordForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordDto>({
    resolver: classValidatorResolver(ForgotPasswordDto),

    defaultValues: {
      email: "",
    },
  });

  function onSubmit() {
    alert("Ready to send to backend");
  }

  return (
    <>
      <header className={styles.heading}>
        <p className={styles.eyebrow}>
          Account Recovery
        </p>

        <h1>Forgot Password?</h1>

        <p className={styles.subtitle}>
          Enter your registered email address to reset
          your password.
        </p>
      </header>

      <form
        className={styles.form}
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <FormField
          id="forgot-password-email"
          label="Email"
          type="email"
          autoComplete="email"
          registration={register("email")}
          error={errors.email?.message}
        />

        <button
          type="submit"
          className={styles.primary}
          disabled={isSubmitting}
        >
          Send Reset Link
        </button>
      </form>

      <p className={styles.switchPage}>
        Remember your password?{" "}
        <Link href="/login">
          Sign in
        </Link>
      </p>
    </>
  );
}