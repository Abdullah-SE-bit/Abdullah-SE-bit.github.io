import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";

export default function NotFound() {
  return (
    <>
      <main id="main-content" className="shell missing-page" tabIndex={-1}>
        <h1>Page not found</h1>
        <p>The page you’re looking for may have moved.</p>
        <Link className="button button-primary" href="/"><ArrowLeft size={17} aria-hidden="true" /> Back to the portfolio</Link>
      </main>
      <SiteFooter />
    </>
  );
}
