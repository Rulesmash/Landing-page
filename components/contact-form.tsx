"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { offerings } from "@/data/content";
import { CONTACT_EMAIL } from "@/data/site";

const CUSTOM_OPTION_ID = "custom-requirements";

type ServiceOption = {
  id: string;
  title: string;
  detail: string;
};

const serviceOptions: ServiceOption[] = [
  ...offerings,
  {
    id: CUSTOM_OPTION_ID,
    title: "Custom requirements",
    detail: "Custom scope, specialized R&D, or mixed hardware requirements.",
  },
];

type SubmitState =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string };

export function ContactForm() {
  const searchParams = useSearchParams();
  const [selected, setSelected] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [customRequirements, setCustomRequirements] = useState("");
  const [message, setMessage] = useState("");
  const [honey, setHoney] = useState("");
  const [status, setStatus] = useState<SubmitState>({ kind: "idle" });
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!dropdownOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!dropdownRef.current?.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDropdownOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [dropdownOpen]);

  useEffect(() => {
    const requested = searchParams.get("service");
    if (!requested) return;
    if (!serviceOptions.some((item) => item.id === requested)) return;
    setSelected((current) =>
      current.includes(requested) ? current : [...current, requested],
    );
  }, [searchParams]);

  const hasCustom = selected.includes(CUSTOM_OPTION_ID);
  const selectedTitles = serviceOptions
    .filter((item) => selected.includes(item.id))
    .map((item) => item.title);
  const subject =
    selectedTitles.length > 0
      ? `Nodewise Inquiry — ${selectedTitles.join(", ")}`
      : "Nodewise Studio Inquiry";
  const dropdownLabel =
    selectedTitles.length === 0
      ? "Select services needed"
      : selectedTitles.length <= 2
        ? selectedTitles.join(", ")
        : `${selectedTitles.length} services selected`;

  function toggleOption(id: string) {
    setSelected((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  function resetForm() {
    setSelected([]);
    setName("");
    setEmail("");
    setCompany("");
    setCustomRequirements("");
    setMessage("");
    setHoney("");
    setStatus({ kind: "idle" });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status.kind === "submitting") return;
    setStatus({ kind: "submitting" });

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim() || "Not provided",
          services: selectedTitles.length > 0 ? selectedTitles.join(", ") : "Not specified",
          custom_requirements: hasCustom ? customRequirements.trim() : "N/A",
          message: message.trim() || (hasCustom ? "See custom requirements" : ""),
          _subject: subject,
          _template: "table",
          _honey: honey,
        }),
      });

      const payload = (await response.json().catch(() => null)) as
        | { success?: boolean | string; message?: string }
        | null;
      const ok =
        response.ok && (payload?.success === true || payload?.success === "true");

      if (ok) {
        setStatus({
          kind: "success",
          message: `Your inquiry has been sent to ${CONTACT_EMAIL}.`,
        });
        return;
      }

      setStatus({
        kind: "error",
        message:
          payload?.message ||
          `Unable to send through FormSubmit right now. Write directly to ${CONTACT_EMAIL}.`,
      });
    } catch {
      setStatus({
        kind: "error",
        message: `Network error while sending. Write directly to ${CONTACT_EMAIL}.`,
      });
    }
  }

  if (status.kind === "success") {
    return (
      <div className="contact-status contact-status-ok" role="status" aria-live="polite">
        <h2>Inquiry received</h2>
        <p>{status.message}</p>
        <div className="contact-status-actions">
          <button type="button" className="text-link text-link-primary" onClick={resetForm}>
            Send another inquiry
          </button>
          <Link className="text-link" href="/services">
            Explore services
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      className="contact-form"
      action={`https://formsubmit.co/${CONTACT_EMAIL}`}
      method="POST"
      onSubmit={handleSubmit}
    >
      <input type="hidden" name="_subject" value={subject} />
      <input type="hidden" name="_template" value="table" />
      <input
        type="text"
        name="_honey"
        value={honey}
        onChange={(event) => setHoney(event.target.value)}
        className="visually-hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="field-row">
        <div className="field">
          <label htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="contact-company">
          Company or project <span className="field-optional">(optional)</span>
        </label>
        <input
          id="contact-company"
          name="company"
          type="text"
          autoComplete="organization"
          placeholder="Studio, company, or working name"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
        />
      </div>

      <fieldset className="field-group">
        <div className="field-group-head">
          <legend>Services needed</legend>
          <Link className="field-group-link" href="/services">
            Service scope
          </Link>
        </div>
        <div className="service-dropdown" ref={dropdownRef}>
          <button
            type="button"
            className="service-dropdown-trigger"
            aria-expanded={dropdownOpen}
            onClick={() => setDropdownOpen((open) => !open)}
          >
            <span className={selectedTitles.length === 0 ? "is-placeholder" : undefined}>
              {dropdownLabel}
            </span>
            <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
              <path
                d="M5.5 7.5 10 12l4.5-4.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          {dropdownOpen && (
            <div className="service-dropdown-panel">
              {serviceOptions.map((option) => {
                const checked = selected.includes(option.id);
                return (
                  <label
                    key={option.id}
                    className={checked ? "service-option is-checked" : "service-option"}
                  >
                    <input
                      type="checkbox"
                      value={option.title}
                      checked={checked}
                      onChange={() => toggleOption(option.id)}
                    />
                    <span className="service-check" aria-hidden="true">
                      <svg viewBox="0 0 12 12">
                        <path d="M2.2 6.2 4.8 8.8 9.8 3.2" />
                      </svg>
                    </span>
                    <span className="service-option-copy">
                      <span className="service-option-title">{option.title}</span>
                      <span className="service-option-detail">{option.detail}</span>
                    </span>
                  </label>
                );
              })}
            </div>
          )}
        </div>
        <div className="service-options">
          {serviceOptions.map((option) => {
            const checked = selected.includes(option.id);
            return (
              <label
                key={option.id}
                className={checked ? "service-option is-checked" : "service-option"}
              >
                <input
                  type="checkbox"
                  name="services"
                  value={option.title}
                  checked={checked}
                  onChange={() => toggleOption(option.id)}
                />
                <span className="service-check" aria-hidden="true">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.2 6.2 4.8 8.8 9.8 3.2" />
                  </svg>
                </span>
                <span className="service-option-copy">
                  <span className="service-option-title">{option.title}</span>
                  <span className="service-option-detail">{option.detail}</span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {hasCustom ? (
        <div className="field">
          <label htmlFor="contact-custom">Custom requirements</label>
          <textarea
            id="contact-custom"
            name="custom_requirements"
            rows={3}
            required
            placeholder="Specify target requirements, constraints, interfaces, or deliverables."
            value={customRequirements}
            onChange={(event) => setCustomRequirements(event.target.value)}
          />
        </div>
      ) : null}

      <div className="field">
        <label htmlFor="contact-message">
          {hasCustom ? (
            <>
              Additional project notes <span className="field-optional">(optional)</span>
            </>
          ) : (
            "Project brief"
          )}
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required={!hasCustom}
          placeholder="Describe what the hardware must do, current stage, or target manufacture volume."
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
      </div>

      {status.kind === "error" ? (
        <div className="contact-status contact-status-err" role="alert">
          <p>{status.message}</p>
        </div>
      ) : null}

      <div className="contact-actions">
        <button
          type="submit"
          className="text-link text-link-primary"
          disabled={status.kind === "submitting"}
          aria-busy={status.kind === "submitting"}
        >
          {status.kind === "submitting" ? "Sending inquiry..." : "Send inquiry"}
        </button>
        <a className="contact-direct-link" href={`mailto:${CONTACT_EMAIL}`}>
          Or email {CONTACT_EMAIL}
        </a>
      </div>
    </form>
  );
}
