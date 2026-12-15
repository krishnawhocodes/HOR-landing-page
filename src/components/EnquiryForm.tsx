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

// Underlined fields: quiet until focused, then the line turns black.
const field =
  "mt-1 w-full rounded-none border-0 border-b border-line bg-transparent px-0 py-2 text-sm text-ink placeholder:text-muted/60 transition-colors duration-300 focus:border-ink focus:outline-none";

const label = "block text-[10px] font-medium uppercase tracking-[0.24em] text-muted";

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
    <form onSubmit={onSubmit} className="border border-line bg-white p-6 lg:p-8">
      <p className="font-display text-[1.75rem] font-medium leading-none">Quick enquiry</p>
      <p className="mt-2 text-sm text-muted">
        Fill this in and it opens WhatsApp with your details ready to send.
      </p>

      <div className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2">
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

      <button type="submit" className={`${btnPrimary} mt-6 w-full`}>
        <Icon name="chat" />
        Send on WhatsApp
      </button>

      <p className="mt-3 text-center text-xs text-muted" aria-live="polite">
        {sent ? "WhatsApp opened in a new tab. " : ""}
        Prefer email?{" "}
        <a
          href={mailto("Bulk order enquiry")}
          className="break-all text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink"
        >
          {site.email}
        </a>
      </p>
    </form>
  );
}
