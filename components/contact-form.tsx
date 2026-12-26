"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { offerings } from "@/data/content";
import { CONTACT_EMAIL } from "@/data/site";
import { softwareOfferings } from "@/data/software";
import { SegmentPair } from "./segment-pair";

const CUSTOM_OPTION_ID = "custom-requirements";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "";

type StudioGroup = "all" | "hardware" | "software";

type ServiceOption = {
  id: string;
  title: string;
  detail: string;
  studio: "hardware" | "software" | "both";
};

const serviceOptions: ServiceOption[] = [
  ...offerings.map((item) => ({
    id: item.id,
    title: item.title,
    detail: item.detail,
    studio: "hardware" as const,
  })),
  ...softwareOfferings.map((item) => ({
    id: item.id,
    title: item.title,
    detail: item.detail,
    studio: "software" as const,
  })),
  {
    id: CUSTOM_OPTION_ID,
    title: "Custom requirements",
    detail: "Custom scope, specialized R&D, or combined hardware and software builds.",
    studio: "both" as const,
  },
];

type SubmitState =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string };

type QuoteStep = 1 | 2 | 3 | 4;

export function ContactForm() {
  const searchParams = useSearchParams();
  const [selected, setSelected] = useState<string[]>([]);
  const [studioGroup, setStudioGroup] = useState<StudioGroup>("all");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [customRequirements, setCustomRequirements] = useState("");
  const [message, setMessage] = useState("");
  const [honey, setHoney] = useState("");
  const [status, setStatus] = useState<SubmitState>({ kind: "idle" });
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Instant Quote Q&A modal state
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteStep, setQuoteStep] = useState<QuoteStep>(1);
  const [hasCompany, setHasCompany] = useState<"yes" | "no" | null>(null);
  const [companyInput, setCompanyInput] = useState("");
  const [hasProject, setHasProject] = useState<"yes" | "no" | null>(null);
  const [projectInput, setProjectInput] = useState("");
  const [projectNotes, setProjectNotes] = useState("");
  const [emailKind, setEmailKind] = useState<"company" | "personal">("company");
  const [quoteError, setQuoteError] = useState("");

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
    const requestedStudio = searchParams.get("studio");
    if (requestedStudio === "software" || requestedStudio === "hardware") {
      setStudioGroup(requestedStudio);
    }
    const requested = searchParams.get("service");
    if (requested) {
      const matched = serviceOptions.find((item) => item.id === requested);
      if (matched) {
        if (matched.studio === "software" || matched.studio === "hardware") {
          setStudioGroup(matched.studio);
        }
        setSelected((current) =>
          current.includes(requested) ? current : [...current, requested],
        );
      }
    }
    if (searchParams.get("quote") === "1") {
      setQuoteOpen(true);
      setQuoteStep(1);
      setQuoteError("");
    }
  }, [searchParams]);

  const visibleServiceOptions = useMemo(() => {
    if (studioGroup === "all") return serviceOptions;
    return serviceOptions.filter(
      (item) => item.studio === studioGroup || item.studio === "both",
    );
  }, [studioGroup]);

  useEffect(() => {
    if (!quoteOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && status.kind !== "submitting") {
        setQuoteOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [quoteOpen, status.kind]);

  const hasCustom = selected.includes(CUSTOM_OPTION_ID);
  const selectedTitles = serviceOptions
    .filter((item) => selected.includes(item.id))
    .map((item) => item.title);
  const subject =
    selectedTitles.length > 0
      ? `Nodewise Inquiry - ${selectedTitles.join(", ")}`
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
    if (quoteError) setQuoteError("");
  }

  function resetForm() {
    setSelected([]);
    setName("");
    setEmail("");
    setCompany("");
    setCustomRequirements("");
    setMessage("");
    setHoney("");
    setHasCompany(null);
    setCompanyInput("");
    setHasProject(null);
    setProjectInput("");
    setProjectNotes("");
    setQuoteStep(1);
    setQuoteError("");
    setStatus({ kind: "idle" });
  }

  async function submitInquiry(payloadData: {
    nameVal: string;
    emailVal: string;
    companyVal: string;
    servicesVal: string;
    customVal: string;
    messageVal: string;
    subjectVal: string;
  }) {
    if (status.kind === "submitting") return;
    setStatus({ kind: "submitting" });

    if (!WEB3FORMS_KEY) {
      setStatus({
        kind: "error",
        message: `Direct form delivery is not configured on this deployment yet. Please write to ${CONTACT_EMAIL} or message us on WhatsApp.`,
      });
      return;
    }

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: payloadData.subjectVal,
          from_name: payloadData.nameVal,
          name: payloadData.nameVal,
          email: payloadData.emailVal,
          replyto: payloadData.emailVal,
          company: payloadData.companyVal || "Not provided",
          services: payloadData.servicesVal || "Not specified",
          custom_requirements: payloadData.customVal,
          message: payloadData.messageVal,
          botcheck: honey,
        }),
      });

      const payload = (await response.json().catch(() => null)) as
        | { success?: boolean }
        | null;
      const ok = response.ok && payload?.success === true;

      if (ok) {
        setQuoteOpen(false);
        setStatus({
          kind: "success",
          message: `Your inquiry has been sent to ${CONTACT_EMAIL}.`,
        });
        return;
      }

      setStatus({
        kind: "error",
        message: `Unable to send right now. Please write directly to ${CONTACT_EMAIL} or reach out via WhatsApp.`,
      });
    } catch {
      setStatus({
        kind: "error",
        message: `Unable to send right now. Please write directly to ${CONTACT_EMAIL} or reach out via WhatsApp.`,
      });
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await submitInquiry({
      nameVal: name.trim(),
      emailVal: email.trim(),
      companyVal: company.trim() || "Not provided",
      servicesVal: selectedTitles.length > 0 ? selectedTitles.join(", ") : "Not specified",
      customVal: hasCustom ? customRequirements.trim() : "N/A",
      messageVal: message.trim() || (hasCustom ? "See custom requirements" : ""),
      subjectVal: subject,
    });
  }

  function nextQuoteStep() {
    setQuoteError("");
    if (quoteStep === 1) {
      if (selected.length === 0) {
        setQuoteError("Please select at least one service to continue.");
        return;
      }
      setQuoteStep(2);
      return;
    }
    if (quoteStep === 2) {
      if (hasCompany === null) {
        setQuoteError("Please choose whether you are inquiring for a company.");
        return;
      }
      if (hasCompany === "yes" && !companyInput.trim()) {
        setQuoteError("Please enter your company name.");
        return;
      }
      setQuoteStep(3);
      return;
    }
    if (quoteStep === 3) {
      if (hasProject === null) {
        setQuoteError("Please choose whether this is for a named project.");
        return;
      }
      if (hasProject === "yes" && !projectInput.trim()) {
        setQuoteError("Please enter your project name.");
        return;
      }
      setQuoteStep(4);
    }
  }

  async function handleQuoteSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setQuoteError("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName) {
      setQuoteError("Please enter your name.");
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setQuoteError("Please enter a valid email address.");
      return;
    }

    const companyLabel = hasCompany === "yes" ? companyInput.trim() : "";
    const projectLabel = hasProject === "yes" ? projectInput.trim() : "";
    const combinedCompany = [companyLabel, projectLabel].filter(Boolean).join(" / ");

    const composedMessage = [
      projectLabel ? `Project: ${projectLabel}` : "Project: Early concept / unnamed",
      companyLabel ? `Company: ${companyLabel}` : "Company: Individual / independent",
      `Email type: ${emailKind === "company" ? "Company" : "Personal"}`,
      projectNotes.trim() ? `Notes: ${projectNotes.trim()}` : "Instant quote questionnaire submission.",
    ].join("\n");

    const customText = hasCustom
      ? projectNotes.trim() || "Requested via Instant Quote Q&A"
      : "N/A";

    // Auto-fill the main contact form fields
    setCompany(combinedCompany);
    setMessage(composedMessage);
    if (hasCustom) setCustomRequirements(customText);

    const quoteSubject =
      selectedTitles.length > 0
        ? `Instant Quote - ${selectedTitles.join(", ")}`
        : "Instant Quote Request";

    await submitInquiry({
      nameVal: trimmedName,
      emailVal: trimmedEmail,
      companyVal: combinedCompany || "Not provided",
      servicesVal: selectedTitles.length > 0 ? selectedTitles.join(", ") : "Not specified",
      customVal: customText,
      messageVal: composedMessage,
      subjectVal: quoteSubject,
    });
  }

  if (status.kind === "success") {
    return (
      <div className="contact-status contact-status-ok" role="status" aria-live="polite">
        <h2>Inquiry received</h2>
        <p>{status.message}</p>
        <div className="contact-status-summary">
          <div>
            <span>Name</span>
            <strong>{name}</strong>
          </div>
          <div>
            <span>Email</span>
            <strong>{email}</strong>
          </div>
          {company ? (
            <div>
              <span>Company / Project</span>
              <strong>{company}</strong>
            </div>
          ) : null}
          <div>
            <span>Services</span>
            <strong>{selectedTitles.join(", ") || "General inquiry"}</strong>
          </div>
        </div>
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

  const progressPct = (quoteStep / 4) * 100;

  return (
    <>
      <div className="quote-banner">
        <div>
          <strong>Prefer a guided setup?</strong>
          <span>Answer 4 quick questions to auto-fill and submit your quote request.</span>
        </div>
        <button
          type="button"
          className="text-link"
          onClick={() => {
            setQuoteOpen(true);
            setQuoteStep(1);
            setQuoteError("");
          }}
        >
          Open Q&amp;A wizard
        </button>
      </div>

      <form
        className="contact-form"
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          name="botcheck"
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
            <div className="studio-switch-inline" role="group" aria-label="Filter services by studio">
              {(
                [
                  ["all", "All"],
                  ["hardware", "Hardware"],
                  ["software", "Software"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={studioGroup === key ? "is-on" : undefined}
                  aria-pressed={studioGroup === key}
                  onClick={() => setStudioGroup(key)}
                >
                  {label}
                </button>
              ))}
            </div>
            <Link
              className="field-group-link"
              href={studioGroup === "software" ? "/software/services" : "/services"}
            >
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
                {visibleServiceOptions.map((option) => {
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
            {visibleServiceOptions.map((option) => {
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

      {quoteOpen ? (
        <div
          className="folio-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget && status.kind !== "submitting") {
              setQuoteOpen(false);
            }
          }}
        >
          <div className="quote-modal">
            <header className="quote-modal-header">
              <div className="quote-modal-title-wrap">
                <SegmentPair value={String(quoteStep).padStart(2, "0")} size="row" lit />
                <div>
                  <h2 id="quote-modal-title">Instant Quote</h2>
                  <p className="quote-modal-sub">Step {quoteStep} of 4</p>
                </div>
              </div>
              <button
                type="button"
                className="folio-modal-close"
                disabled={status.kind === "submitting"}
                onClick={() => setQuoteOpen(false)}
                aria-label="Close instant quote"
              >
                Close ✕
              </button>
            </header>

            <div className="quote-progress-track" aria-hidden="true">
              <div className="quote-progress-fill" style={{ width: `${progressPct}%` }} />
            </div>

            <form className="quote-modal-body" onSubmit={handleQuoteSubmit} noValidate>
              {quoteStep === 1 ? (
                <div className="quote-step">
                  <div className="quote-step-top">
                    <div>
                      <h3>What service do you need?</h3>
                      <p className="quote-step-hint">Select one or more capabilities for your build.</p>
                    </div>
                    <div className="studio-switch-inline" role="group" aria-label="Filter quote services by studio">
                      {(
                        [
                          ["all", "All"],
                          ["hardware", "Hardware"],
                          ["software", "Software"],
                        ] as const
                      ).map(([key, label]) => (
                        <button
                          key={key}
                          type="button"
                          className={studioGroup === key ? "is-on" : undefined}
                          aria-pressed={studioGroup === key}
                          onClick={() => setStudioGroup(key)}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="quote-options-grid">
                    {visibleServiceOptions.map((option) => {
                      const checked = selected.includes(option.id);
                      return (
                        <button
                          key={option.id}
                          type="button"
                          className={`quote-choice ${checked ? "is-selected" : ""}`}
                          aria-pressed={checked}
                          onClick={() => toggleOption(option.id)}
                        >
                          <strong>{option.title}</strong>
                          <span>{option.detail}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {quoteStep === 2 ? (
                <div className="quote-step">
                  <h3>Do you have a company?</h3>
                  <p className="quote-step-hint">Let us know if this inquiry is for an organization.</p>
                  <div className="quote-binary">
                    <button
                      type="button"
                      className={`quote-choice ${hasCompany === "yes" ? "is-selected" : ""}`}
                      aria-pressed={hasCompany === "yes"}
                      onClick={() => {
                        setHasCompany("yes");
                        setQuoteError("");
                      }}
                    >
                      <strong>Yes, I have a company</strong>
                      <span>Enter your company or studio name</span>
                    </button>
                    <button
                      type="button"
                      className={`quote-choice ${hasCompany === "no" ? "is-selected" : ""}`}
                      aria-pressed={hasCompany === "no"}
                      onClick={() => {
                        setHasCompany("no");
                        setCompanyInput("");
                        setQuoteError("");
                      }}
                    >
                      <strong>No, personal or early stage</strong>
                      <span>Proceeding as an individual</span>
                    </button>
                  </div>

                  {hasCompany === "yes" ? (
                    <div className="field quote-inline-field">
                      <label htmlFor="quote-company-name">Company name</label>
                      <input
                        id="quote-company-name"
                        type="text"
                        autoFocus
                        placeholder="e.g. Exotic Innovations"
                        value={companyInput}
                        onChange={(e) => {
                          setCompanyInput(e.target.value);
                          if (quoteError) setQuoteError("");
                        }}
                      />
                    </div>
                  ) : null}
                </div>
              ) : null}

              {quoteStep === 3 ? (
                <div className="quote-step">
                  <h3>Is this for a named project?</h3>
                  <p className="quote-step-hint">Share your project name and any quick context.</p>
                  <div className="quote-binary">
                    <button
                      type="button"
                      className={`quote-choice ${hasProject === "yes" ? "is-selected" : ""}`}
                      aria-pressed={hasProject === "yes"}
                      onClick={() => {
                        setHasProject("yes");
                        setQuoteError("");
                      }}
                    >
                      <strong>Yes, it has a project name</strong>
                      <span>Specify the product or board name</span>
                    </button>
                    <button
                      type="button"
                      className={`quote-choice ${hasProject === "no" ? "is-selected" : ""}`}
                      aria-pressed={hasProject === "no"}
                      onClick={() => {
                        setHasProject("no");
                        setProjectInput("");
                        setQuoteError("");
                      }}
                    >
                      <strong>No, still defining it</strong>
                      <span>Skip naming for now</span>
                    </button>
                  </div>

                  {hasProject === "yes" ? (
                    <div className="field quote-inline-field">
                      <label htmlFor="quote-project-name">Project name</label>
                      <input
                        id="quote-project-name"
                        type="text"
                        autoFocus
                        placeholder="e.g. Solar BMS V3"
                        value={projectInput}
                        onChange={(e) => {
                          setProjectInput(e.target.value);
                          if (quoteError) setQuoteError("");
                        }}
                      />
                    </div>
                  ) : null}

                  <div className="field quote-inline-field">
                    <label htmlFor="quote-project-notes">
                      Brief notes <span className="field-optional">(optional)</span>
                    </label>
                    <textarea
                      id="quote-project-notes"
                      rows={2}
                      placeholder="Target timeline, board count, or key requirements"
                      value={projectNotes}
                      onChange={(e) => setProjectNotes(e.target.value)}
                    />
                  </div>
                </div>
              ) : null}

              {quoteStep === 4 ? (
                <div className="quote-step">
                  <h3>Your contact details</h3>
                  <p className="quote-step-hint">
                    Submitting will auto-fill the inquiry form and send it directly to{" "}
                    {CONTACT_EMAIL}.
                  </p>

                  <div className="field-row">
                    <div className="field">
                      <label htmlFor="quote-name">Name</label>
                      <input
                        id="quote-name"
                        type="text"
                        autoFocus
                        required
                        placeholder="Your name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (quoteError) setQuoteError("");
                        }}
                      />
                    </div>
                    <div className="field">
                      <div className="quote-email-head">
                        <label htmlFor="quote-email">Email</label>
                        <div className="quote-email-toggle" role="group" aria-label="Email type">
                          <button
                            type="button"
                            className={emailKind === "company" ? "is-on" : undefined}
                            aria-pressed={emailKind === "company"}
                            onClick={() => setEmailKind("company")}
                          >
                            Company
                          </button>
                          <button
                            type="button"
                            className={emailKind === "personal" ? "is-on" : undefined}
                            aria-pressed={emailKind === "personal"}
                            onClick={() => setEmailKind("personal")}
                          >
                            Personal
                          </button>
                        </div>
                      </div>
                      <input
                        id="quote-email"
                        type="email"
                        required
                        placeholder={
                          emailKind === "company" ? "you@company.com" : "you@gmail.com"
                        }
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (quoteError) setQuoteError("");
                        }}
                      />
                    </div>
                  </div>

                  <div className="quote-review">
                    <div>
                      <span>Services</span>
                      <strong>{selectedTitles.join(", ")}</strong>
                    </div>
                    <div>
                      <span>Company</span>
                      <strong>
                        {hasCompany === "yes" ? companyInput.trim() : "Personal / early stage"}
                      </strong>
                    </div>
                    <div>
                      <span>Project</span>
                      <strong>
                        {hasProject === "yes" ? projectInput.trim() : "Unnamed / defining"}
                      </strong>
                    </div>
                  </div>
                </div>
              ) : null}

              {quoteError ? (
                <div className="contact-status contact-status-err" role="alert">
                  <p>{quoteError}</p>
                </div>
              ) : null}

              {status.kind === "error" ? (
                <div className="contact-status contact-status-err" role="alert">
                  <p>{status.message}</p>
                </div>
              ) : null}

              {status.kind === "submitting" ? (
                <div className="quote-submitting" role="status" aria-live="polite">
                  <span className="glb-spinner" aria-hidden="true" />
                  <span>Auto-filling form and submitting your inquiry…</span>
                </div>
              ) : null}

              <footer className="quote-modal-footer">
                {quoteStep > 1 ? (
                  <button
                    type="button"
                    className="text-link"
                    disabled={status.kind === "submitting"}
                    onClick={() => {
                      setQuoteError("");
                      setQuoteStep((s) => (s > 1 ? ((s - 1) as QuoteStep) : s));
                    }}
                  >
                    ← Back
                  </button>
                ) : (
                  <span />
                )}

                {quoteStep < 4 ? (
                  <button
                    type="button"
                    className="text-link text-link-primary"
                    onClick={nextQuoteStep}
                  >
                    Next →
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="text-link text-link-primary"
                    disabled={status.kind === "submitting"}
                    aria-busy={status.kind === "submitting"}
                  >
                    {status.kind === "submitting"
                      ? "Submitting..."
                      : "Submit & send inquiry →"}
                  </button>
                )}
              </footer>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}
