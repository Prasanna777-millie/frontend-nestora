import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "@/components/auth/auth.module.css";

export default function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <main className={styles.shell}>
      <aside className={styles.visual}>
        {/* Left side logo */}

        <Link
          href="/"
          className={styles.visualBrand}
        >
          <Image
            src="/images/logo.png"
            alt="Nestora"
            width={48}
            height={48}
            priority
          />
          <span className={styles.brandName}>Nestora</span>
        </Link>

        {/* Left side description */}

        <div className={styles.visualCopy}>
          <h2>
            Furniture fit for a
            <br />
            modern palace.
          </h2>

          <p>
            Discover timeless interiors, crafted for the
            spaces you call home.
          </p>
        </div>
      </aside>

      {/* Right side authentication panel */}

      <section className={styles.panel}>
        <div className={styles.formContainer}>
          <Link
            href="/"
            className={styles.brand}
          >
            <span className={styles.brandName}>Nestora</span>
          </Link>

          {children}
        </div>
      </section>
    </main>
  );
}