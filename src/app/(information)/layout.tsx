import Link from "next/link";
import type { ReactNode } from "react";
import { fontClasses } from "@/modules/docs/presentation/ui/fonts";
import { NotebookMark } from "@/modules/docs/presentation/ui/notebook-mark";
import { SiteFooter } from "@/modules/docs/presentation/ui/reader/site-footer";
import "@/modules/docs/presentation/ui/docs.css";
import styles from "./information.module.css";

export default function InformationLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${fontClasses} ${styles.page}`}>
      <header>
        <Link href="/docs"><NotebookMark />Notebook</Link>
        <Link href="/lessons">Browse lessons</Link>
      </header>
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}
