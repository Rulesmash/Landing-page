"use client";

import { useState } from "react";
import Link from "next/link";
import { faqs as defaultFaqs, type FaqItem } from "@/data/content";
import { FoldText } from "./fold-text";

export function FaqSection({
  items: faqs = defaultFaqs,
  lead = "Common questions about scope, prototyping, IP, revisions, and support.",
  contactHref = "/contact",
}: {
  items?: FaqItem[];
  lead?: string;
  contactHref?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="faq-section" aria-labelledby="faq-heading">
      <div className="shell">
        <div className="faq-head">
          <h2 id="faq-heading">
            <FoldText>Frequently asked questions</FoldText>
          </h2>
          <p className="faq-lead">{lead}</p>
        </div>
        <div className="faq-list">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question} className={isOpen ? "faq-item is-open" : "faq-item"}>
                <h3 className="faq-question">
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <span>{item.question}</span>
                    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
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
                </h3>
                {isOpen ? (
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
        <div className="faq-foot">
          <Link className="text-link" href={contactHref}>
            Still have a question? Contact the studio
          </Link>
        </div>
      </div>
    </section>
  );
}
