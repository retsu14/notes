import Link from "next/link";
import { fontClasses } from "@/modules/docs/presentation/ui/fonts";
import { NightOwl } from "@/modules/docs/presentation/ui/reader/night-owl";
import styles from "./not-found.module.css";

export const metadata = {
  title: "Page not found | Notebook",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className={`${styles.page} ${fontClasses}`}>
      <div className={styles.number} aria-hidden="true">
        4<span className={styles.window}><NightOwl className={styles.owl} /></span>4
      </div>
      <h1><span className="sr-only">404 — </span>Page not found</h1>
      <p>This link may be out of date. Try finding the lesson by subject or title.</p>
      <nav aria-label="Find another page">
        <Link href="/lessons">Browse lessons</Link>
        <Link href="/docs">Notebook home</Link>
      </nav>
    </main>
  );
}
