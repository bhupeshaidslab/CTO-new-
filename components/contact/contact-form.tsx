"use client";

import { useEffect, useRef, useState } from "react";
import type { CONTACT_BUDGET_OPTIONS, CONTACT_TOPIC_OPTIONS } from "@/lib/contact-schema";

type TopicOption = (typeof CONTACT_TOPIC_OPTIONS)[number];
type BudgetOption = (typeof CONTACT_BUDGET_OPTIONS)[number];

type FormStatus = "idle" | "submitting" | "success" | "error";

interface ContactFormProps {
  topics: typeof CONTACT_TOPIC_OPTIONS;
  budgets: typeof CONTACT_BUDGET_OPTIONS;
}

type FieldErrors = Record<string, string>;

export function ContactForm({ topics, budgets }: ContactFormProps) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const statusRef = useRef<HTMLDivElement | null>(null);

  const isSubmitting = status === "submitting";
  const showStatus = status === "success" || status === "error";
  const hasErrors = Object.keys(fieldErrors).length > 0;

  useEffect(() => {
    if (showStatus && statusRef.current) {
      statusRef.current.focus();
    }
  }, [showStatus, status]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload: Record<string, string> = {};
    for (const [key, value] of formData.entries()) {
      if (typeof value === "string") {
        payload[key] = value;
      }
    }

    // Ensure optional fields are sent as empty strings so the API can normalise them consistently.
    payload.topic ??= "";
    payload.budget ??= "";
    payload.company ??= "";
    payload.honeypot ??= "";

    setStatus("submitting");
    setMessage(null);
    setFieldErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload)
      });

      let result: any = null;
      try {
        result = await response.json();
      } catch (error) {
        // Ignore JSON parse errors; we'll surface a generic failure message below.
      }

      const success = response.ok && result?.success !== false;

      if (!success) {
        setStatus("error");
        setMessage(result?.message ?? "We couldn’t send your message just yet. Please try again.");
        if (result?.errors && typeof result.errors === "object") {
          const errors: FieldErrors = {};
          for (const [key, value] of Object.entries(result.errors)) {
            if (typeof value === "string") {
              errors[key] = value;
            }
          }
          setFieldErrors(errors);
        }
        return;
      }

      form.reset();
      setFieldErrors({});
      setStatus("success");
      setMessage(result?.message ?? "Thanks for reaching out. We’ll be in touch soon.");
    } catch (error) {
      setStatus("error");
      setMessage("We couldn’t reach the server. Check your connection and try again.");
    }
  };

  const renderFieldError = (field: string) => {
    const error = fieldErrors[field];
    if (!error) return null;
    return (
      <p className="contact-form__error" id={`contact-${field}-error`}>
        {error}
      </p>
    );
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-form__header">
        <h2>Start a project conversation</h2>
        <p>We respond within two business days.</p>
      </div>

      <div className="contact-form__honeypot" aria-hidden="true">
        <label htmlFor="contact-company-url">Company website</label>
        <input
          id="contact-company-url"
          type="text"
          name="honeypot"
          tabIndex={-1}
          autoComplete="off"
          placeholder="https://"
        />
      </div>

      <div className="contact-form__row contact-form__row--double">
        <div className="contact-form__field">
          <label htmlFor="contact-name">Full name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Alex Rivera"
            aria-invalid={fieldErrors.name ? "true" : undefined}
            aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
            required
            disabled={isSubmitting}
          />
          {renderFieldError("name")}
        </div>
        <div className="contact-form__field">
          <label htmlFor="contact-email">Work email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="alex@aurora.studio"
            aria-invalid={fieldErrors.email ? "true" : undefined}
            aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
            required
            disabled={isSubmitting}
          />
          {renderFieldError("email")}
        </div>
      </div>

      <div className="contact-form__row contact-form__row--double">
        <div className="contact-form__field">
          <label htmlFor="contact-company">Company (optional)</label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Aurora Labs"
            aria-invalid={fieldErrors.company ? "true" : undefined}
            aria-describedby={fieldErrors.company ? "contact-company-error" : undefined}
            disabled={isSubmitting}
          />
          {renderFieldError("company")}
        </div>
        <div className="contact-form__field">
          <label htmlFor="contact-budget">Budget range (optional)</label>
          <select
            id="contact-budget"
            name="budget"
            aria-invalid={fieldErrors.budget ? "true" : undefined}
            aria-describedby={fieldErrors.budget ? "contact-budget-error" : undefined}
            disabled={isSubmitting}
            defaultValue=""
          >
            <option value="">Select a range</option>
            {budgets.map((option: BudgetOption) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {renderFieldError("budget")}
        </div>
      </div>

      <fieldset
        className="contact-form__fieldset"
        aria-describedby={fieldErrors.topic ? "contact-topic-error" : undefined}
        aria-invalid={fieldErrors.topic ? "true" : undefined}
        disabled={isSubmitting}
      >
        <legend>How can we help?</legend>
        <div className="contact-form__choices">
          {topics.map((topic: TopicOption) => (
            <label key={topic.value} className="contact-form__choice">
              <input type="radio" name="topic" value={topic.value} />
              <span>
                <strong>{topic.label}</strong>
                {topic.description ? <small>{topic.description}</small> : null}
              </span>
            </label>
          ))}
        </div>
        {renderFieldError("topic")}
      </fieldset>

      <div className="contact-form__field">
        <label htmlFor="contact-message">Project details</label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          placeholder="Tell us about your product, goals, timeline, and success metrics."
          aria-invalid={fieldErrors.message ? "true" : undefined}
          aria-describedby={fieldErrors.message ? "contact-message-error" : "contact-message-help"}
          required
          disabled={isSubmitting}
        />
        <p id="contact-message-help" className="contact-form__help">
          Share at least a couple of sentences so we can route your note to the right team.
        </p>
        {renderFieldError("message")}
      </div>

      <div className="contact-form__actions">
        <button type="submit" className="contact-form__submit" disabled={isSubmitting}>
          {isSubmitting ? "Sending…" : "Send message"}
        </button>
        <p className="contact-form__response-time">Prefer email? Reach us at hello@aurora.studio</p>
      </div>

      {showStatus ? (
        <div
          ref={statusRef}
          className={`contact-form__status contact-form__status--${status}`}
          role={status === "success" ? "status" : "alert"}
          tabIndex={-1}
        >
          {hasErrors && status === "error" ? (
            <p className="contact-form__status-message">
              {message ?? "Please check the form for guidance on what to fix."}
            </p>
          ) : (
            <p className="contact-form__status-message">{message}</p>
          )}
        </div>
      ) : null}
    </form>
  );
}
