"use client";

import { useState, type FormEvent } from "react";
import Icon from "./Icon";
import { btnPrimary } from "./ui";
import { mailto, site, whatsapp } from "@/lib/site";

const needs = [
  "Apparel manufacturing",
  "Private label / white label",
  "Printing",
  "Embroidery & branding",
  "Packaging & finishing",
  "Complete package (end-to-end)",
];

const quantities = ["50 – 100 pcs", "100 – 500 pcs", "500 – 1,000 pcs", "1,000+ pcs", "Not sure yet"];

const field =
  "mt-1.5 w-full rounded-lg border border-line bg-cream/60 px-4 py-2.5 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-olive focus:bg-white focus:outline-none";

const label = "block text-xs font-semibold uppercase tracking-[0.12em] text-muted";

export default function EnquiryForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();

    const lines = ["Hi House of Rivaem, I'd like a quote.", "", `Name: ${get("name")}`];
    if (get("company")) lines.push(`Brand / company: ${get("company")}`);
    lines.push(`Requirement: ${get("need")}`, `Quantity: ${get("qty")}`);
    if (get("message")) lines.push(`Details: ${get("message")}`);

    const url = whatsapp(lines.join("\n"));
    const win = window.open(url, "_blank", "noopener,noreferrer");
    if (!win) window.location.href = url;
    setSent(true);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-line bg-white p-6 lg:p-7"
    >
      <p className="text-lg font-semibold">Quick enquiry</p>
      <p className="mt-1 text-sm text-muted">
        Fill this in and it opens WhatsApp with your details ready to send.
      </p>

      <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>
            Your name
          </label>
          <input id="name" name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="company" className={label}>
            Brand / company
          </label>
          <input id="company" name="company" autoComplete="organization" className={field} />
        </div>
        <div>
          <label htmlFor="need" className={label}>
            You need
          </label>
          <select id="need" name="need" required defaultValue="" className={field}>
            <option value="" disabled>
              Select a service
            </option>
            {needs.map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="qty" className={label}>
            Quantity
          </label>
          <select id="qty" name="qty" required defaultValue="" className={field}>
            <option value="" disabled>
              Select quantity
            </option>
            {quantities.map((q) => (
              <option key={q}>{q}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={label}>
            Details <span className="normal-case tracking-normal">(optional)</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={2}
            placeholder="Product, fabric, colours, branding, timeline…"
            className={`${field} resize-none`}
          />
        </div>
      </div>

      <button type="submit" className={`${btnPrimary} mt-5 w-full`}>
        <Icon name="chat" />
        Send on WhatsApp
      </button>

      <p className="mt-3 text-center text-xs text-muted" aria-live="polite">
        {sent ? "WhatsApp opened in a new tab. " : ""}
        Prefer email?{" "}
        <a href={mailto("Bulk order enquiry")} className="break-all font-medium text-ink underline underline-offset-2 hover:text-olive">
          {site.email}
        </a>
      </p>
    </form>
  );
}
