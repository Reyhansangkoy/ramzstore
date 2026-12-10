"use client";

import { useState, type FormEvent } from "react";
import { site, services } from "@/data/site";

type Values = { name: string; email: string; topic: string; message: string; website: string };
type Errors = Partial<Record<keyof Values, string>>;
const empty: Values = { name: "", email: "", topic: services[0].title, message: "", website: "" };

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.message.trim().length < 20) e.message = "Please describe your project in at least 20 characters.";
  return e;
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState("Copy");
  return (
    <button
      type="button"
      aria-label={label}
      className="btn btn-ghost !px-3 !py-1.5 !text-xs"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setState("Copied");
        } catch {
          setState("Select and copy");
        }
        setTimeout(() => setState("Copy"), 2000);
      }}
    >
      <span aria-live="polite">{state}</span>
    </button>
  );
}

export default function Contact() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"" | "sending" | "sent" | "mail" | "failed">("");

  const set = (key: keyof Values) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    setErrors((x) => ({ ...x, [key]: undefined }));
    setStatus("");
  };

  const body = `Name: ${values.name}\nEmail: ${values.email}\nService: ${values.topic}\n\n${values.message}`;
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(`Project enquiry: ${values.topic}`)}&body=${encodeURIComponent(body)}`;

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return document.getElementById(first)?.focus();

    if (!site.formEndpoint) {
      window.location.href = mailto;
      return setStatus("mail");
    }
    setStatus("sending");
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(String(res.status));
      setValues(empty);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  const a11y = (key: keyof Values) => ({
    id: key,
    name: key,
    value: values[key],
    onChange: set(key),
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
    className: "field mt-2",
  });
  const error = (key: keyof Values) =>
    errors[key] && <p id={`${key}-error`} className="mt-1.5 text-sm text-red-300">{errors[key]}</p>;

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-b border-line py-20 lg:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-2">
        <div className="reveal">
          <h2 id="contact-title" className="text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">Have a Project in Mind?</h2>
          <p className="mt-5 text-lg text-mute">Let&apos;s discuss how I can help bring your ideas to life.</p>

          <ul className="mt-10 border-t border-line">
            <li className="flex items-center justify-between gap-4 border-b border-line py-4">
              <div className="min-w-0">
                <p className="text-sm text-mute">Email</p>
                <a href={`mailto:${site.email}`} className="break-all hover:text-accent">{site.email}</a>
              </div>
              <CopyButton text={site.email} label="Copy email address" />
            </li>
            <li className="flex items-center justify-between gap-4 border-b border-line py-4">
              <div>
                <p className="text-sm text-mute">Discord</p>
                <p>{site.discord}</p>
              </div>
              <CopyButton text={site.discord} label="Copy Discord username" />
            </li>
            {site.github && (
              <li className="border-b border-line py-4">
                <a href={site.github} target="_blank" rel="noreferrer" className="hover:text-accent">GitHub ↗</a>
              </li>
            )}
          </ul>

          {site.whatsapp ? (
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className="btn btn-ghost mt-8">Chat on WhatsApp ↗</a>
          ) : (
            <button type="button" disabled className="btn btn-ghost mt-8 !cursor-not-allowed opacity-50">WhatsApp: coming soon</button>
          )}
        </div>

        <form onSubmit={submit} noValidate className="card reveal space-y-5 p-6 sm:p-8">
          {/* Honeypot anti-spam: disembunyikan dari manusia */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label htmlFor="website">Website</label>
            <input id="website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set("website")} />
          </div>
          <div>
            <label htmlFor="name" className="text-sm">Name</label>
            <input {...a11y("name")} autoComplete="name" maxLength={80} />
            {error("name")}
          </div>
          <div>
            <label htmlFor="email" className="text-sm">Email</label>
            <input {...a11y("email")} type="email" autoComplete="email" maxLength={120} />
            {error("email")}
          </div>
          <div>
            <label htmlFor="topic" className="text-sm">Service</label>
            <select {...a11y("topic")}>
              {[...services.map((s) => s.title), "Full-stack Web Development", "API Integration and Automation"].map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="message" className="text-sm">Project details</label>
            <textarea {...a11y("message")} rows={5} maxLength={1500} />
            {error("message")}
          </div>
          <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full">
            {status === "sending" ? "Sending…" : site.formEndpoint ? "Send message" : "Compose email"}
          </button>
          {!site.formEndpoint && !status && (
            <p className="text-sm text-mute">This opens your email app with the message filled in. Press send there.</p>
          )}
          <div role="status" className="text-sm">
            {status === "sent" && <p className="text-green-300">Message sent. Thank you.</p>}
            {status === "failed" && (
              <p className="text-red-300">The message could not be sent. <a href={mailto} className="underline">Send it by email instead</a>.</p>
            )}
            {status === "mail" && (
              <div className="flex items-center justify-between gap-3 text-mute">
                <p>No email app opened? Copy your message and send it to {site.email}.</p>
                <CopyButton text={body} label="Copy message" />
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
