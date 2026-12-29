import { contactUrl } from "@/modules/docs/presentation/ui/reader/site-footer";

export const metadata = {
  title: "Privacy notice | Notebook",
  description: "How Notebook handles lesson searches, feedback, browser storage and visitor statistics.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <>
      <h1>Privacy notice</h1>
      <p>Elieser Tajanlangit runs Notebook. You can read the public lessons without an account or sharing your name.</p>

      <h2>Reading and searching</h2>
      <p>When you visit, the hosting service processes technical details such as your IP address and the page you request. Search sends your keywords and any selected subject to the server to find lessons. These requests may appear in service logs. Keep personal details out of searches.</p>

      <h2 id="feedback">Lesson feedback</h2>
      <p>Feedback is optional. When you send it, Notebook stores the lesson, your rating, any comment and the submission time in a database hosted by Neon. If you’re signed in, it also records your account ID. The site owner uses feedback to improve lessons. Feedback stays in the database until deleted. Please leave out names, grades and student IDs.</p>

      <h2>Cookies and browser storage</h2>
      <p>Notebook saves your light or dark theme in your browser until you change it or clear site data. Studio uses cookies to keep the owner signed in. Clearing site data can also sign you out.</p>
      <p>Your browser can save a small offline screen so you can retry a failed visit. The app still needs an internet connection to load lessons.</p>

      <h2>Visitor statistics</h2>
      <p><a href="https://vercel.com/docs/analytics/privacy-policy">Vercel Web Analytics</a> helps the owner understand which pages people read. It reports aggregated information such as page views, referring sites, country and browser type without using analytics cookies.</p>

      <h2>Questions and requests</h2>
      <p>To ask about your information or request access, correction or deletion, <a href={contactUrl} referrerPolicy="no-referrer">contact Elieser through his portfolio</a>. For feedback, include the lesson link and approximate date. Without an account, it may be difficult to identify your submission.</p>
    </>
  );
}
