"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Send } from "lucide-react";
import { profile } from "@/content/portfolio";
import { contactSchema, topics } from "@/lib/contact-schema";

const emptyDraft = { name: "", email: "", topic: "", message: "", website: "" };
type Draft = typeof emptyDraft;
type Field = "name" | "email" | "topic" | "message";
type Errors = Partial<Record<Field, string[]>>;

export function ContactForm({ emailOnly = false }: { emailOnly?: boolean }) {
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error" | "draft">("idle");
  const [notice, setNotice] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const requestId = useRef("");
  const sending = useRef(false);

  useEffect(() => {
    function selectTopic(event: Event) {
      const topic = (event as CustomEvent<string>).detail;
      if (topics.some((option) => option === topic)) {
        requestId.current = "";
        setDraft((value) => ({ ...value, topic }));
      }
    }
    window.addEventListener("portfolio:topic", selectTopic);
    return () => window.removeEventListener("portfolio:topic", selectTopic);
  }, []);

  function update(key: keyof Draft, value: string) {
    requestId.current = "";
    setDraft((previous) => ({ ...previous, [key]: value }));
    if (key !== "website") setErrors((previous) => ({ ...previous, [key]: undefined }));
    setStatus((previous) => previous === "sent" ? "idle" : previous);
  }

  function showErrors(nextErrors: Errors) {
    setErrors(nextErrors);
    const first = (["name", "email", "topic", "message"] as const).find((field) => nextErrors[field]?.length);
    if (first) form.current?.querySelector<HTMLElement>("#contact-" + first)?.focus();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;

    requestId.current ||= crypto.randomUUID();
    const check = contactSchema.safeParse({ ...draft, requestId: requestId.current });
    if (!check.success) {
      showErrors(check.error.flatten().fieldErrors);
      return;
    }

    setErrors({});
    if (emailOnly) {
      setStatus("draft");
      window.location.href = emailDraft;
      return;
    }

    sending.current = true;
    setNotice("");
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(check.data),
        signal: AbortSignal.timeout(15_000),
      });
      const result = await response.json();
      if (!response.ok) {
        setStatus("error");
        setNotice(result.message ?? "The message could not be sent. You can also open an email draft.");
        if (result.errors) showErrors(result.errors);
        return;
      }
      setDraft(emptyDraft);
      requestId.current = "";
      setStatus("sent");
    } catch {
      setStatus("error");
      setNotice("The message could not be confirmed. Try again or open an email draft.");
    } finally {
      sending.current = false;
    }
  }

  const draftSubject = encodeURIComponent(draft.topic || "Portfolio enquiry");
  const draftBody = encodeURIComponent([draft.message, draft.name, draft.email].filter(Boolean).join("\n\n"));
  const emailDraft = "mailto:" + profile.email + "?subject=" + draftSubject + "&body=" + draftBody;

  function fieldError(field: Field) {
    return errors[field]?.[0] ? <p className="field-error" id={"error-" + field}>{errors[field][0]}</p> : null;
  }

  return (
    <div className="form-card">
      <noscript><p className="form-status">Email me directly at <a href={"mailto:" + profile.email}>{profile.email}</a>.</p></noscript>
      <form className="contact-form" ref={form} onSubmit={submit} noValidate aria-busy={status === "sending"}>
        <div className="form-row">
          <div className="form-field">
            <label htmlFor="contact-name">Name</label>
            <input id="contact-name" name="name" autoComplete="name" required maxLength={100} value={draft.name}
              disabled={status === "sending"} onChange={(event) => update("name", event.target.value)}
              aria-invalid={!!errors.name} aria-describedby={errors.name ? "error-name" : undefined} />
            {fieldError("name")}
          </div>
          <div className="form-field">
            <label htmlFor="contact-email">Email</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} value={draft.email}
              disabled={status === "sending"} onChange={(event) => update("email", event.target.value)}
              aria-invalid={!!errors.email} aria-describedby={errors.email ? "error-email" : undefined} />
            {fieldError("email")}
          </div>
        </div>
        <div className="form-field">
          <label htmlFor="contact-topic">Enquiry type <span>(optional)</span></label>
          <select id="contact-topic" name="topic" value={draft.topic} disabled={status === "sending"}
            aria-invalid={!!errors.topic} aria-describedby={errors.topic ? "error-topic" : undefined}
            onChange={(event) => update("topic", event.target.value)}>
            <option value="">Choose a topic</option>
            {topics.map((topic) => <option key={topic}>{topic}</option>)}
          </select>
          {fieldError("topic")}
        </div>
        <div className="form-field">
          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" required maxLength={3000} rows={5} value={draft.message}
            disabled={status === "sending"} onChange={(event) => update("message", event.target.value)}
            aria-invalid={!!errors.message} aria-describedby={errors.message ? "error-message" : undefined} />
          {fieldError("message")}
        </div>
        <div hidden>
          <label htmlFor="contact-website">Website</label>
          <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" value={draft.website}
            onChange={(event) => update("website", event.target.value)} />
        </div>
        <button type="submit" className="button button-primary form-submit" disabled={status === "sending"}>
          {emailOnly ? "Open email draft" : status === "sending" ? "Sending…" : "Send message"} <Send size={16} aria-hidden="true" />
        </button>
        <div className="form-status" aria-live="polite">
          {status === "sent" && <p className="field-success"><Check size={17} aria-hidden="true" /> Message sent. Thanks for reaching out.</p>}
          {status === "error" && <p className="field-error">{notice}</p>}
          {status === "draft" && <p>Send the prepared message from your email app.</p>}
          {(status === "draft" || status === "error") && (
            <a href={emailDraft}>{status === "draft" ? "Open the draft again" : "Open email draft"} <ArrowUpRight size={15} aria-hidden="true" /></a>
          )}
        </div>
      </form>
    </div>
  );
}
