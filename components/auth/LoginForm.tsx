"use client";

import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";

import { LoginDto } from "@/lib/dto/login.dto";
import FormField from "@/components/ui/FormField";
import styles from "./auth.module.css";

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginDto>({
    resolver: classValidatorResolver(LoginDto),

    defaultValues: {
      email: "",
      password: "",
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

        <h1>Sign in</h1>

        <p className={styles.subtitle}>
          Step back into your private showroom.
        </p>
      </header>

      <form
        className={styles.form}
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <FormField
          id="login-email"
          label="Email"
          type="email"
          autoComplete="email"
          registration={register("email")}
          error={errors.email?.message}
        />

        <FormField
          id="login-password"
          label="Password"
          type="password"
          autoComplete="current-password"
          registration={register("password")}
          error={errors.password?.message}
        />

        <Link
          href="/forgot-password"
          className={styles.forgot}
        >
          Forgot password?
        </Link>

        <button
          type="submit"
          className={styles.primary}
          disabled={isSubmitting}
        >
          Sign in
        </button>
      </form>

      <div className={styles.divider}>
        <span>OR</span>
      </div>

      <button
        type="button"
        className={styles.google}
        onClick={() =>
          alert("Google sign-in is not connected yet.")
        }
      >
        <Image
          src="/images/google.png"
          width={18}
          height={18}
          alt=""
        />

        Continue with Google
      </button>

      <p className={styles.switchPage}>
        New to Nestora?{" "}
        <Link href="/register">
          Create an account
        </Link>
      </p>
    </>
  );
}