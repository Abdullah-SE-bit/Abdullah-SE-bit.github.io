import { Github, Linkedin, Mail, MessageCircle, Phone } from "lucide-react";
import { profile } from "@/content/portfolio";

const links = [
  { icon: Mail, label: "Email", href: "mailto:" + profile.email },
  { icon: Github, label: "GitHub", href: profile.github },
  { icon: Linkedin, label: "LinkedIn", href: profile.linkedin },
  { icon: MessageCircle, label: "WhatsApp", href: "https://wa.me/" + profile.phone.replace("+", "") },
  { icon: Phone, label: "Call", href: "tel:" + profile.phone },
];

export function ContactLinks({ label = "Direct contact links" }: { label?: string }) {
  return (
    <nav className="contact-links" aria-label={label}>
      {links.map(({ icon: Icon, label, href }) => (
        <a key={label} href={href} className="contact-link" aria-label={label === "Call" ? "Call " + profile.phoneLabel : label}>
          <Icon size={17} aria-hidden="true" /> {label}
        </a>
      ))}
    </nav>
  );
}
