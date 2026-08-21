"use client";

import { useEffect, useRef, useState } from "react";

async function getCsrfToken(): Promise<string> {
  const response = await fetch("/api/csrf.php", { credentials: "include" });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || !result?.csrfToken) {
    throw new Error("Could not start a secure form session.");
  }
  return result.csrfToken as string;
}

function isValidPhone(value: string) {
  const trimmed = value.trim();
  const digits = trimmed.replace(/\D/g, "");
  return /^[+0-9()\s.-]+$/.test(trimmed) && digits.length >= 7 && digits.length <= 15;
}

export default function ContactForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<"idle" | "loading" | "submitted" | "error">("idle");
  const [message, setMessage] = useState("");
  const mountedAt = useRef(0);

  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const firstName = String(data.get("first_name") || "").trim();
    const lastName = String(data.get("last_name") || "").trim();
    const email = String(data.get("email") || "").trim().toLowerCase();
    const phone = String(data.get("phone") || "").trim();

    if (firstName.length < 2 || lastName.length < 2) {
      setStatus("error");
      setMessage("Please enter your first and last name.");
      return;
    }
    if (!isValidPhone(phone)) {
      setStatus("error");
      setMessage("Please enter a valid phone number with 7 to 15 digits.");
      return;
    }

    data.set("first_name", firstName);
    data.set("last_name", lastName);
    data.set("email", email);
    data.set("phone", phone);
    data.set("submissionType", "CONTACT");
    data.set("sourcePage", window.location.pathname);
    data.set("formStartedAt", String(mountedAt.current));
    data.set("website", "");
    setStatus("loading");
    setMessage("");

    try {
      const csrfToken = await getCsrfToken();
      const response = await fetch("/api/enquiry.php", {
        method: "POST",
        body: data,
        credentials: "include",
        headers: { "X-CSRF-Token": csrfToken },
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result?.ok === false) {
        throw new Error(result?.message || "Submission failed");
      }
      form.reset();
      setStatus("submitted");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to send your enquiry.");
      setStatus("error");
    }
  }

  if (status === "submitted") {
    return (
      <div className="contact-glass-card p-7 text-center">
        <h3 className="text-xl font-medium">Thank you. Your project enquiry is with Botbruz.</h3>
        <p className="mt-3 text-sm text-[var(--color-text-muted)]">Our team will review your requirement and contact you with the right next step.</p>
      </div>
    );
  }

  const field = "contact-glass-field w-full rounded-2xl px-3.5 py-2.5 text-sm outline-none placeholder:text-[var(--color-text-dim)] focus:ring-1 focus:ring-[var(--color-accent-2)]";

  return (
    <form onSubmit={handleSubmit} className={`contact-glass-card flex flex-col ${compact ? "is-compact gap-3 p-5 md:p-7" : "gap-3 p-6 md:p-8"}`}>
      <div>
        <h3 className="text-xl font-medium md:text-2xl">Tell us what you want to build</h3>
        <p className="mt-1.5 text-xs leading-5 text-[var(--color-text-muted)]">Share your venue, audience and timeline. We&apos;ll recommend the right next step.</p>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <label className="contact-field-label">First name<input required minLength={2} maxLength={60} autoComplete="given-name" name="first_name" className={field} placeholder="First name" /></label>
        <label className="contact-field-label">Last name<input required minLength={2} maxLength={60} autoComplete="family-name" name="last_name" className={field} placeholder="Last name" /></label>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <label className="contact-field-label">Phone<input required name="phone" type="tel" inputMode="tel" autoComplete="tel" minLength={7} maxLength={20} pattern="[+0-9() .-]{7,20}" className={field} placeholder="Phone number" /></label>
        <label className="contact-field-label">Email<input required name="email" type="email" autoComplete="email" maxLength={180} className={field} placeholder="Email address" /></label>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <label className="contact-field-label">School / company<input name="company" className={field} maxLength={160} placeholder="Organisation name" /></label>
        <label className="contact-field-label">Subject<select required name="interest" className={field} defaultValue=""><option value="" disabled>Choose an interest</option><option>RoboArena activation</option><option>Botbruz Edutech programme</option><option>STEM or innovation lab</option><option>Botbruz Store products</option><option>Workshop or event</option><option>Custom robotics project</option></select></label>
      </div>
      <label className="contact-field-label">Location<input name="city" className={field} maxLength={160} placeholder="City / project location" /></label>
      <label className="contact-field-label">Message<textarea required name="message" maxLength={3000} rows={compact ? 3 : 4} className={`${field} resize-none`} placeholder="Tell us what you want to create" /></label>
      <button disabled={status === "loading"} className="contact-submit disabled:opacity-60">{status === "loading" ? "Sending…" : "Send enquiry  →"}</button>
      <p className="text-xs text-[var(--color-text-dim)]">Your details are used only to respond to this enquiry.</p>
      {status === "error" && <p className="text-sm text-red-600" role="alert">{message}</p>}
    </form>
  );
}
