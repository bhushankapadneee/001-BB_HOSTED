"use client";

import { useEffect, useRef, useState } from "react";

async function getCsrfToken() {
  const response = await fetch("/api/csrf.php", { credentials: "include" });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || !result?.csrfToken) throw new Error("Could not start a secure form session.");
  return result.csrfToken as string;
}

function isValidPhone(value: string) {
  const trimmed = value.trim();
  const digits = trimmed.replace(/\D/g, "");
  return /^[+0-9()\s.-]+$/.test(trimmed) && digits.length >= 7 && digits.length <= 15;
}

const field = "career-glass-field w-full rounded-2xl px-4 py-3 text-sm outline-none placeholder:text-[var(--color-text-dim)] focus:ring-1 focus:ring-[var(--color-accent)]";
type Role = { id: string; title: string };

type CareerApplicationFormProps = {
  roles: Role[];
  initialRoleId?: string;
  modal?: boolean;
};

export default function CareerApplicationForm({ roles, initialRoleId = "general-application", modal = false }: CareerApplicationFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "submitted" | "error">("idle");
  const [message, setMessage] = useState("");
  const [fileName, setFileName] = useState("");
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

    const selected = roles.find((role) => role.id === data.get("jobId"));
    data.set("first_name", firstName);
    data.set("last_name", lastName);
    data.set("email", email);
    data.set("phone", phone);
    data.set("jobTitle", selected?.title || "General application");
    data.set("formStartedAt", String(mountedAt.current));
    data.set("website", "");
    setStatus("loading");
    setMessage("");

    try {
      const csrf = await getCsrfToken();
      const response = await fetch("/api/career-application.php", {
        method: "POST",
        body: data,
        credentials: "include",
        headers: { "X-CSRF-Token": csrf },
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result?.ok === false) throw new Error(result?.message || "Submission failed");
      form.reset();
      setFileName("");
      setStatus("submitted");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to submit your application.");
      setStatus("error");
    }
  }

  if (status === "submitted") {
    return (
      <div className={`card text-center ${modal ? "p-7 md:p-8" : "p-8 md:p-10"}`}>
        <h3 className="text-2xl font-medium">Application received.</h3>
        <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-muted)]">Thank you for applying to Botbruz. Our team will review your profile and reach out if there is a fit.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`card flex flex-col gap-4 ${modal ? "p-5 md:p-7" : "p-7 md:p-10"}`}>
      {!modal && <div><h3 className="text-2xl font-medium">Apply to Botbruz</h3><p className="mt-2 text-sm leading-6 text-[var(--color-text-muted)]">Tell us about yourself and attach your resume.</p></div>}
      <select name="jobId" className={field} defaultValue={initialRoleId}>{roles.map((role) => <option key={role.id} value={role.id}>{role.title}</option>)}<option value="general-application">General application</option></select>
      <div className="grid gap-3 md:grid-cols-2">
        <input required minLength={2} maxLength={60} autoComplete="given-name" name="first_name" className={field} placeholder="First name*" />
        <input required minLength={2} maxLength={60} autoComplete="family-name" name="last_name" className={field} placeholder="Last name*" />
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <input required name="email" type="email" autoComplete="email" maxLength={180} className={field} placeholder="Email*" />
        <input required name="phone" type="tel" inputMode="tel" autoComplete="tel" minLength={7} maxLength={20} pattern="[+0-9() .-]{7,20}" className={field} placeholder="Phone*" />
      </div>
      <input name="experience" maxLength={120} className={field} placeholder="Experience" />
      <textarea name="skills" maxLength={3000} rows={modal ? 2 : 3} className={`${field} resize-none`} placeholder="Skills" />
      <textarea name="coverNote" maxLength={3000} rows={modal ? 3 : 4} className={`${field} resize-none`} placeholder="Message / cover note" />
      <div>
        <label htmlFor={modal ? "resume-upload-modal" : "resume-upload"} className={`${field} flex cursor-pointer items-center justify-between gap-3`}><span className={fileName ? "" : "text-[var(--color-text-dim)]"}>{fileName || "Attach resume (PDF, DOC or DOCX, max 5MB)*"}</span><span className="btn btn-outline shrink-0 px-4 py-1.5 text-xs">Browse</span></label>
        <input required id={modal ? "resume-upload-modal" : "resume-upload"} name="resume" type="file" accept=".pdf,.doc,.docx" className="sr-only" onChange={(event) => setFileName(event.target.files?.[0]?.name || "")} />
      </div>
      <label className="flex items-start gap-3 text-xs text-[var(--color-text-muted)]"><input required name="consent" type="checkbox" value="1" className="mt-0.5" />I consent to Botbruz storing and reviewing this application for recruitment purposes.</label>
      <button disabled={status === "loading"} className="btn btn-primary mt-2 justify-center">{status === "loading" ? "Submitting…" : "Submit Application"}</button>
      {status === "error" && <p className="text-center text-sm text-red-500" role="alert">{message}</p>}
    </form>
  );
}
