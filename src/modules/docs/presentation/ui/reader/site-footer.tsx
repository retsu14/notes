import Link from "next/link";
import { InstallNotebook } from "../install-notebook";

export const contactUrl = "https://www.eliesertajanlangit.com/contact";

export function SiteFooter({ message }: { message?: string }) {
  return (
    <footer className="docs-footer">
      <span>{message || "© Elieser Tajanlangit"}</span>
      <nav aria-label="Site information">
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms of use</Link>
        <a href={contactUrl} referrerPolicy="no-referrer">Contact</a>
        <InstallNotebook />
      </nav>
    </footer>
  );
}
