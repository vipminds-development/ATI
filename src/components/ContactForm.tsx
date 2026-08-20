"use client";

import { useState } from "react";
import { company } from "@/lib/content";

const industries = [
  "Importer / Distributor",
  "Manufacturer",
  "Retailer",
  "Foodservice / QSR",
  "Other",
];

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-[0.9375rem] text-marine-950 outline-none transition-colors duration-300 placeholder:text-muted/60 focus:border-marine-400";

/**
 * NOT WIRED TO A BACKEND. Submitting opens a pre-filled email to ATI, which
 * works from day one with no server. Swap `handleSubmit` for a POST to a form
 * endpoint (or a Next.js route handler) when ATI confirms where leads should
 * land — see README.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = [
      `Name: ${data.get("name")}`,
      `Company: ${data.get("company")}`,
      `Email: ${data.get("email")}`,
      `Country: ${data.get("country")}`,
      `Industry: ${data.get("industry")}`,
      "",
      `${data.get("message")}`,
    ].join("\n");

    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(
      `Website inquiry — ${data.get("company") || data.get("name")}`
    )}&body=${encodeURIComponent(body)}`;

    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="card p-7 lg:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <label htmlFor="name" className="mb-2 block text-sm font-medium text-marine-900">
            Name
          </label>
          <input id="name" name="name" required className={field} placeholder="Jane Okafor" />
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="company" className="mb-2 block text-sm font-medium text-marine-900">
            Company
          </label>
          <input id="company" name="company" required className={field} placeholder="Okafor Distribution" />
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-marine-900">
            Email
          </label>
          <input id="email" name="email" type="email" required className={field} placeholder="jane@company.com" />
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="country" className="mb-2 block text-sm font-medium text-marine-900">
            Country / market
          </label>
          <input id="country" name="country" className={field} placeholder="Nigeria" />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="industry" className="mb-2 block text-sm font-medium text-marine-900">
            Industry
          </label>
          <select id="industry" name="industry" className={field} defaultValue={industries[0]}>
            {industries.map((i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-2 block text-sm font-medium text-marine-900">
            What are you looking for?
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            className={`${field} resize-y`}
            placeholder="Categories, volumes, destination market, timelines…"
          />
        </div>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-primary">
          Send inquiry
        </button>
        {sent ? (
          <p className="text-sm text-muted" role="status">
            Opening your email client…
          </p>
        ) : null}
      </div>
    </form>
  );
}
