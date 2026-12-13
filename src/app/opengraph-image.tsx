import { profile } from "@/content/portfolio";
import { socialImage, socialSize } from "@/lib/social-image";

export const dynamic = "force-static";
export const alt = "Muhammad Abdullah Adnan, Software Engineering student at FAST-NUCES Islamabad";
export const size = socialSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return socialImage(profile.name, "Software Engineering student at FAST-NUCES Islamabad");
}
