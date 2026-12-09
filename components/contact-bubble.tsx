"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACT_EMAIL } from "@/data/site";
import { MailIcon, WhatsAppIcon } from "./icons";

const WHATSAPP_CONTACTS = [
  {
    name: "Aalif",
    role: "CEO, Hardware Lead",
    display: "+91 73062 74443",
    href: "https://wa.me/917306274443",
  },
  {
    name: "Induchoodan",
    role: "CTO, Software Lead",
    display: "+91 94469 98827",
    href: "https://wa.me/919446998827",
  },
];

export function ContactBubble() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }

    function onPointerDown(e: PointerEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div className="contact-bubble-wrap" ref={wrapRef}>
      {open ? (
        <div
          id="contact-bubble-menu"
          className="contact-bubble-panel"
          role="dialog"
          aria-label="Direct contact options"
        >
          {WHATSAPP_CONTACTS.map((person) => (
            <a
              key={person.name}
              href={person.href}
              target="_blank"
              rel="noreferrer"
              className="contact-bubble-item is-whatsapp"
            >
              <span className="contact-bubble-icon">
                <WhatsAppIcon size={15} />
              </span>
              <span className="contact-bubble-meta">
                <strong>
                  {person.name} <span className="contact-bubble-role">· {person.role}</span>
                </strong>
                <span>{person.display}</span>
              </span>
            </a>
          ))}

          <a href={`mailto:${CONTACT_EMAIL}`} className="contact-bubble-item">
            <span className="contact-bubble-icon">
              <MailIcon size={15} />
            </span>
            <span className="contact-bubble-meta">
              <strong>Email</strong>
              <span>{CONTACT_EMAIL}</span>
            </span>
          </a>
        </div>
      ) : null}

      <button
        type="button"
        className={`contact-bubble-trigger ${open ? "is-open" : ""}`}
        aria-expanded={open}
        aria-controls="contact-bubble-menu"
        aria-label={open ? "Close direct contact menu" : "Contact via WhatsApp or Email"}
        onClick={() => setOpen((v) => !v)}
      >
        <WhatsAppIcon size={18} />
      </button>
    </div>
  );
}
