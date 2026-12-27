import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.intro}>
          <h1>Signup Flow Sample</h1>
          <p>
            A minimal Next.js App Router + TypeScript demo app with an in-memory
            signup endpoint.
          </p>
        </div>
        <div className={styles.ctas}>
          <Link className={styles.primary} href="/signup">
            Go to Signup
          </Link>
        </div>
      </main>
    </div>
  );
}
