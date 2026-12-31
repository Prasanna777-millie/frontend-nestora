"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";

import { RegisterDto } from "@/lib/dto/register.dto";
import FormField from "@/components/ui/FormField";
import styles from "./auth.module.css";

export default function RegisterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterDto>({
    resolver: classValidatorResolver(RegisterDto),

    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  function onSubmit() {
    alert("Ready to send to backend");
  }

  return (
    <>
      <header className={styles.heading}>
        <p className={styles.eyebrow}>
          Welcome
        </p>

        <h1>Create Account</h1>

        <p className={styles.subtitle}>
          Begin curating your royal home.
        </p>
      </header>

      <form
        className={styles.form}
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <FormField
          id="register-name"
          label="Full name"
          autoComplete="name"
          registration={register("fullName")}
          error={errors.fullName?.message}
        />

        <FormField
          id="register-email"
          label="Email"
          type="email"
          autoComplete="email"
          registration={register("email")}
          error={errors.email?.message}
        />

        <FormField
          id="register-password"
          label="Password"
          type="password"
          autoComplete="new-password"
          registration={register("password")}
          error={errors.password?.message}
        />

        <FormField
          id="register-confirm-password"
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          registration={register("confirmPassword")}
          error={errors.confirmPassword?.message}
        />

        <button
          type="submit"
          className={styles.primary}
          disabled={isSubmitting}
        >
          Sign up
        </button>
      </form>

      <p className={styles.switchPage}>
        Already a member?{" "}
        <Link href="/login">
          Sign in
        </Link>
      </p>
    </>
  );
}