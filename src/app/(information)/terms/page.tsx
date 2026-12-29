import Link from "next/link";
import { contactUrl } from "@/modules/docs/presentation/ui/reader/site-footer";

export const metadata = {
  title: "Terms of use | Notebook",
  description: "Guidelines for studying, sharing lessons, using code examples and reporting problems.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <>
      <h1>Terms of use</h1>
      <p>Notebook is a collection of lessons and personal notes by Elieser Tajanlangit. Use it to study, practice and revisit classroom examples.</p>

      <h2>Sharing lessons</h2>
      <p>Share links with classmates and credit the author when quoting a lesson. Original material belongs to its author. Ask before republishing a lesson unless a license or the law already allows it. Third-party materials keep their own licenses.</p>

      <h2>Practicing with code</h2>
      <p>Examples are written for learning and may depend on particular software versions. Run them in a practice environment with fictional records. Check commands before running them, especially when they change files or databases.</p>

      <h2>Respect other readers</h2>
      <p>Keep feedback about the lesson. Don’t post anyone’s personal information, send spam, disrupt the site or try to access someone else’s account. The <Link href="/privacy">privacy notice</Link> explains what happens when you send feedback.</p>

      <h2>Report a problem</h2>
      <p>If you spot an error, an accessibility issue or material you believe infringes your rights, <a href={contactUrl} referrerPolicy="no-referrer">contact Elieser through his portfolio</a>. Include the page link and a short description so he can review it.</p>
    </>
  );
}
