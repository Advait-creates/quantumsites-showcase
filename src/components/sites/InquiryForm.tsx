"use client";

import { FormEvent, useId, useState } from "react";
import { telHref } from "@/lib/contact";
import type { SiteTheme } from "@/sites/themes";

type InquiryFormProps = {
  businessName: string;
  phone: string;
  heading: string;
  submitLabel: string;
  intentLabel: string;
  intentOptions: string[];
  theme: SiteTheme;
};

export function InquiryForm({
  businessName,
  phone,
  heading,
  submitLabel,
  intentLabel,
  intentOptions,
  theme,
}: InquiryFormProps) {
  const formId = useId();
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  const fieldStyle = {
    borderColor: theme.line,
    background: theme.surface,
    color: theme.surfaceInk,
  };

  if (submitted) {
    return (
      <div
        className="rounded-2xl border p-6"
        style={{ borderColor: theme.line, background: theme.surface, color: theme.surfaceInk }}
        role="status"
        aria-live="polite"
      >
        <p className="text-lg font-semibold">Please call {businessName}</p>
        <p className="mt-3 text-sm leading-6 opacity-90">
          Thanks{name ? `, ${name}` : ""}. This callback form does not send a
          message. To reach {businessName} directly, call{" "}
          <a className="font-semibold underline" href={telHref(phone)}>
            {phone}
          </a>
          .
        </p>
        <button
          type="button"
          className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-semibold"
          style={{ background: theme.accent, color: theme.accentInk }}
          onClick={() => {
            setSubmitted(false);
            setName("");
          }}
        >
          Start another callback request
        </button>
      </div>
    );
  }

  return (
    <form
      className="grid gap-4"
      onSubmit={handleSubmit}
      aria-labelledby={`${formId}-heading`}
    >
      <div>
        <h2 id={`${formId}-heading`} className="site-display text-3xl">
          {heading}
        </h2>
        <p className="mt-2 text-sm leading-6" style={{ color: theme.muted }}>
          This form stays on the page and does not send a message. For a real
          appointment or question, call{" "}
          <a className="font-semibold underline" href={telHref(phone)}>
            {phone}
          </a>
          .
        </p>
      </div>

      <label className="grid gap-1.5 text-sm font-medium">
        Your name
        <input
          required
          name="name"
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="min-h-11 rounded-xl border px-3"
          style={fieldStyle}
        />
      </label>

      <label className="grid gap-1.5 text-sm font-medium">
        Phone number
        <input
          required
          name="phone"
          type="tel"
          autoComplete="tel"
          className="min-h-11 rounded-xl border px-3"
          style={fieldStyle}
        />
      </label>

      <label className="grid gap-1.5 text-sm font-medium">
        {intentLabel}
        <select
          name="intent"
          className="min-h-11 rounded-xl border px-3"
          style={fieldStyle}
          defaultValue={intentOptions[0]}
        >
          {intentOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>

      <label className="grid gap-1.5 text-sm font-medium">
        Message
        <textarea
          name="message"
          rows={4}
          className="rounded-xl border px-3 py-2"
          style={fieldStyle}
        />
      </label>

      <button
        type="submit"
        className="inline-flex min-h-12 items-center justify-center rounded-full px-5 text-sm font-semibold"
        style={{ background: theme.accent, color: theme.accentInk }}
      >
        {submitLabel}
      </button>
    </form>
  );
}
