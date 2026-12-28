import { permanentRedirect } from "next/navigation";

// The documentation is the product; the notes tracer lives at /notes.
export default function Home() {
  permanentRedirect("/docs");
}
