import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { Brand } from "./brand";
import { ContactLinks } from "./contact-links";
import { profile } from "@/content/portfolio";

export function SiteFooter({ home = false }: { home?: boolean }) {
  return (
    <footer className="shell site-footer">
      <div className="footer-identity"><Brand /> <span>{profile.name}</span></div>
      <ContactLinks label="Footer contact links" />
      <Link className="footer-jump" href={home ? "#top" : "/"}>{home ? "Back to top" : "Home"} <ArrowUp size={15} aria-hidden="true" /></Link>
    </footer>
  );
}
