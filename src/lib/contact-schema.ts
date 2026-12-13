import { z } from "zod";
import { opportunities } from "@/content/portfolio";

export const topics = [
  ...opportunities.map(({ title }) => title),
  "Internship opportunity",
  "Something else",
];

const legacyTopics = ["Backend development", "Desktop applications", "Routing & simulation"] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(100, "Use 100 characters or fewer."),
  email: z.string().trim().max(254, "Use a shorter email address.").pipe(z.email("Enter a valid email address.")),
  topic: z.union([z.enum([...topics, ...legacyTopics]), z.literal("")]).default(""),
  message: z.string().trim().min(10, "Write at least 10 characters.").max(3000, "Use 3,000 characters or fewer."),
  website: z.string().max(200).default(""),
  requestId: z.uuid(),
});
