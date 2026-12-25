"use client";

import { FormEvent, useId, useState } from "react";
import { telHref } from "@/lib/contact";

type InquiryFormProps = {
  businessName: string;
  phone: string;
  heading: string;
  submitLabel: string;
  intentLabel: string;
  intentOptions: string[];
  className?: string;
  fieldClassName?: string;
  buttonClassName?: string;
  confirmClassName?: string;
};

export function InquiryForm({
  businessName,
  phone,
  heading,
  submitLabel,
  intentLabel,
  intentOptions,
  className = "",
  fieldClassName = "",
  buttonClassName = "",
  confirmClassName = "",
}: InquiryFormProps) {
  const formId = useId();
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        className={`rounded-2xl border p-6 ${confirmClassName}`}
        role="status"
        aria-live="polite"
      >
        <p className="text-lg font-semibold">Request noted on this demo page</p>
        <p className="mt-3 text-sm leading-6 opacity-90">
          Thanks{name ? `, ${name}` : ""}. This is a demonstration form for{" "}
          {businessName} and does not send a message to the shop. To reach them
          directly, call{" "}
          <a className="font-semibold underline" href={telHref(phone)}>
            {phone}
          </a>
          .
        </p>
        <button
          type="button"
          className={`mt-5 inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-semibold ${buttonClassName}`}
          onClick={() => {
            setSubmitted(false);
            setName("");
          }}
        >
          Send another demo request
        </button>
      </div>
    );
  }

  return (
    <form
      className={`grid gap-4 ${className}`}
      onSubmit={handleSubmit}
      aria-labelledby={`${formId}-heading`}
    >
      <div>
        <h2 id={`${formId}-heading`} className="text-2xl font-semibold">
          {heading}
        </h2>
        <p className="mt-2 text-sm leading-6 opacity-80">
          Demo request form only. Nothing is emailed or stored. For a real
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
          className={`min-h-11 rounded-xl border px-3 ${fieldClassName}`}
        />
      </label>

      <label className="grid gap-1.5 text-sm font-medium">
        Phone number
        <input
          required
          name="phone"
          type="tel"
          autoComplete="tel"
          className={`min-h-11 rounded-xl border px-3 ${fieldClassName}`}
        />
      </label>

      <label className="grid gap-1.5 text-sm font-medium">
        {intentLabel}
        <select
          name="intent"
          className={`min-h-11 rounded-xl border px-3 ${fieldClassName}`}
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
          className={`rounded-xl border px-3 py-2 ${fieldClassName}`}
        />
      </label>

      <button
        type="submit"
        className={`inline-flex min-h-12 items-center justify-center rounded-full px-5 text-sm font-semibold ${buttonClassName}`}
      >
        {submitLabel}
      </button>
    </form>
  );
}
