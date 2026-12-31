"use client";

import { useState } from "react";
import Image from "next/image";
import type { UseFormRegisterReturn } from "react-hook-form";
import styles from "@/components/auth/auth.module.css";

type FormFieldProps = {
  id: string;
  label: string;
  type?: "text" | "email" | "password";
  autoComplete?: string;
  registration: UseFormRegisterReturn;
  error?: string;
};

export default function FormField({
  id,
  label,
  type = "text",
  autoComplete,
  registration,
  error,
}: FormFieldProps) {
  const [visible, setVisible] = useState(false);

  const isPassword = type === "password";

  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>

      <div className={styles.inputWrap}>
        <input
          {...registration}
          id={id}
          type={
            isPassword && visible ? "text" : type
          }
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error ? `${id}-error` : undefined
          }
          className={`${styles.input} ${
            isPassword ? styles.passwordInput : ""
          }`}
        />

        {isPassword && (
          <button
            type="button"
            className={styles.eye}
            onClick={() =>
              setVisible((previous) => !previous)
            }
            aria-label={
              visible ? "Hide password" : "Show password"
            }
            aria-pressed={visible}
          >
            <Image
              src={
                visible
                  ? "/icons/visible.png"
                  : "/icons/non-visible.png"
              }
              alt=""
              width={19}
              height={19}
            />
          </button>
        )}
      </div>

      {error && (
        <p
          id={`${id}-error`}
          className={styles.error}
        >
          {error}
        </p>
      )}
    </div>
  );
}