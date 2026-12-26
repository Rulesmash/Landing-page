import type {
  FaqItem,
  OfferingItem,
  PracticeFact,
  ServiceOverviewItem,
  Slide,
  Stage,
  Testimonial,
  ToolItem,
} from "./content";

/**
 * Software Studio Content Layer
 *
 * Media slots follow the exact same structure as `data/content.ts`:
 * - To add hero videos: place `.mp4` and `-poster.jpg` files in `public/software/process/`
 *   and set `video: "/software/process/<file>.mp4"` and `poster: "/software/process/<file>-poster.jpg"`.
 * - The `image` field provides a crisp dark-studio visual plate as a default and fallback.
 */

export const softwareStudioDescription =
  "The Nodewise software studio. Custom ERPs, CRMs, SaaS products, AI workflows, and hardware-connected IoT software engineered for clear operations and full source ownership.";

export const softwareSlides: Slide[] = [
  {
    id: "business-automation",
    sheet: "01",
    title: "Business Automation",
    caption: "Automations that remove manual steps and keep the business moving.",
    image: "/software/process/business-automation.svg",
    // Drop video at public/software/process/business-automation.mp4 and uncomment:
    // video: "/software/process/business-automation.mp4",
    // poster: "/software/process/business-automation-poster.jpg",
    video: null,
    poster: null,
    imageAlt:
      "Automated workflow pipeline connecting email, spreadsheets, CRM, and internal operational systems.",
  },
  {
    id: "erp-operations",
    sheet: "02",
    title: "ERP & Operations",
    caption:
      "One system for inventory, orders, and operations — so nothing is tracked in spreadsheets.",
    image: "/software/process/erp-operations.svg",
    // video: "/software/process/erp-operations.mp4",
    // poster: "/software/process/erp-operations-poster.jpg",
    video: null,
    poster: null,
    imageAlt:
      "Unified ERP operations interface tracking inventory stock levels, production orders, and dispatch status.",
  },
  {
    id: "crm-platforms",
    sheet: "03",
    title: "CRM & Customer Tools",
    caption: "Clear visibility into customers and sales so the team can act faster.",
    image: "/software/process/crm-platforms.svg",
    // video: "/software/process/crm-platforms.mp4",
    // poster: "/software/process/crm-platforms-poster.jpg",
    video: null,
    poster: null,
    imageAlt:
      "Customer relationship pipeline showing structured deal stages, support tickets, and lifecycle metrics.",
  },
  {
    id: "saas-products",
    sheet: "04",
    title: "SaaS & MicroSaaS",
    caption: "Complete products with auth, billing, and clean architecture — ready to run.",
    image: "/software/process/saas-products.svg",
    // video: "/software/process/saas-products.mp4",
    // poster: "/software/process/saas-products-poster.jpg",
    video: null,
    poster: null,
    imageAlt:
      "Multi-tenant SaaS architecture plate showing organization isolation, subscription billing, and API gateway.",
  },
  {
    id: "ai-integration",
    sheet: "05",
    title: "AI Integration",
    caption: "AI that fits into real workflows and reduces manual work.",
    image: "/software/process/ai-integration.svg",
    // video: "/software/process/ai-integration.mp4",
    // poster: "/software/process/ai-integration-poster.jpg",
    video: null,
    poster: null,
    imageAlt:
      "Document extraction, classification, and retrieval pipeline integrated into operational tools.",
  },
  {
    id: "iot-embedded",
    sheet: "06",
    title: "IoT & Embedded",
    caption:
      "Firmware and apps written to the exact hardware so the product works in the field.",
    image: "/software/process/iot-embedded.svg",
    // video: "/software/process/iot-embedded.mp4",
    // poster: "/software/process/iot-embedded-poster.jpg",
    video: null,
    poster: null,
    imageAlt:
      "Real-time WebSocket and MQTT telemetry link between embedded microcontroller hardware and mobile SCADA app.",
  },
];

export const softwareStages: Stage[] = [
  {
    sheet: "01",
    title: "Define",
    record: "Requirements and constraints",
    essay: [
      "The system is defined around real operational bottlenecks: who uses it, what manual steps it replaces, which numbers leadership needs to see, and what existing tools it must talk to.",
      "Scope, latency, access roles, and compliance rules are locked before code is written. Software that ignores how the team actually works fails here, not at launch.",
    ],
  },
  {
    sheet: "02",
    title: "Architect",
    record: "System design and interfaces",
    essay: [
      "The platform is split into clear modules (database schema, API contracts, background workers, UI surfaces, and device or third-party integrations) with every interface explicitly typed.",
      "Data ownership, multi-tenancy, and failure recovery are designed up front so the system stays predictable under load and straightforward for another engineer to extend later.",
    ],
  },
  {
    sheet: "03",
    title: "Prove",
    record: "Prototype or proof-of-concept",
    essay: [
      "Risky assumptions — whether an AI extraction step, an ERP data migration, or a hardware WebSocket link — are tested early with a working vertical slice against real inputs.",
      "Reviewing a concrete prototype with operators catches workflow friction in days rather than after weeks of full-stack buildout.",
    ],
  },
  {
    sheet: "04",
    title: "Build",
    record: "Development of the software",
    essay: [
      "Frontend, backend, database migrations, authentication, billing, and automation flows are implemented against the locked architecture in clean, versioned increments.",
      "Every module is built with strict typing, deterministic state transitions, and clear separation between business rules and UI presentation.",
    ],
  },
  {
    sheet: "05",
    title: "Validate",
    record: "Testing against real workflows",
    essay: [
      "The software is exercised end to end against real records, edge cases, permission boundaries, and failure modes — including network drops, malformed inputs, and queue retries.",
      "Performance, error monitoring, and operator acceptance checks are verified before production cutover so the first week of live use runs smoothly.",
    ],
  },
  {
    sheet: "06",
    title: "Hand off",
    record: "Source code, documentation, and deployment",
    essay: [
      "Production deployment, environment configuration, database backups, and runbooks are completed on infrastructure the client owns and controls.",
      "The complete source repository, architecture notes, and handover documentation leave with the client. Ongoing revisions and support are scoped cleanly with the engagement.",
    ],
  },
];

export const softwareTools: ToolItem[] = [
  { name: "Next.js", src: "/software/tools/nextjs.svg", fit: "word" },
  { name: "React", src: "/software/tools/react.svg", fit: "mark" },
  { name: "Node.js", src: "/software/tools/nodejs.svg", fit: "word" },
  { name: "PostgreSQL", src: "/software/tools/postgresql.svg", fit: "mark" },
  { name: "Supabase", src: "/software/tools/supabase.svg", fit: "word" },
  { name: "React Native", src: "/software/tools/react-native.svg", fit: "mark" },
  { name: "Flutter", src: "/software/tools/flutter.svg", fit: "mark" },
  { name: "MQTT", src: "/software/tools/mqtt.svg", fit: "word" },
  { name: "WebSockets", src: "/software/tools/websockets.svg", fit: "word" },
  { name: "Gemini", src: "/software/tools/gemini.svg", fit: "word" },
  { name: "Mistral", src: "/software/tools/mistral.svg", fit: "word" },
  { name: "n8n", src: "/software/tools/n8n.svg", fit: "word" },
];

export const softwareServices: ServiceOverviewItem[] = [
  {
    id: "business-automation",
    title: "Business automation",
    detail: "Workflow automation across email, spreadsheets, CRMs, ERPs, and messaging systems.",
    image: "/software/capabilities/business-automation.svg",
    imageAlt: "Automated multi-step workflow nodes linking email, CRM, and ERP pipelines",
    href: "/software/services#business-automation",
  },
  {
    id: "custom-erp",
    title: "Custom ERP & ops",
    detail: "Inventory, production, order, and operations platforms tailored to your workflow.",
    image: "/software/capabilities/custom-erp.svg",
    imageAlt: "Custom ERP inventory and order operations system schematic",
    href: "/software/services#custom-erp",
  },
  {
    id: "crm-platforms",
    title: "CRM & customer tools",
    detail: "Sales, support, and lifecycle platforms with custom pipelines and clear reporting.",
    image: "/software/capabilities/crm-platforms.svg",
    imageAlt: "Customer pipeline stages and lifecycle reporting dashboard plate",
    href: "/software/services#crm-platforms",
  },
  {
    id: "saas-microsaas",
    title: "SaaS & microSaaS",
    detail: "Multi-tenant products with auth, subscription billing, admin views, and clean deployment.",
    image: "/software/capabilities/saas-microsaas.svg",
    imageAlt: "Multi-tenant SaaS application architecture with auth and billing layers",
    href: "/software/services#saas-microsaas",
  },
  {
    id: "ai-integration",
    title: "AI integration",
    detail: "Document processing, RAG, classification, and decision-support flows inside real tools.",
    image: "/software/capabilities/ai-integration.svg",
    imageAlt: "Structured AI document parsing, RAG retrieval, and evaluation workflow",
    href: "/software/services#ai-integration",
  },
  {
    id: "custom-software-tools",
    title: "Custom internal tools",
    detail: "Dashboards, portals, and data pipelines that replace manual spreadsheet work.",
    image: "/software/capabilities/custom-tools.svg",
    imageAlt: "Custom operational dashboard and data pipeline interface",
    href: "/software/services#custom-software-tools",
  },
  {
    id: "iot-embedded-software",
    title: "IoT & embedded software",
    detail: "Firmware, MQTT/WebSocket telemetry, and mobile control apps tied directly to hardware.",
    image: "/software/capabilities/iot-embedded.svg",
    imageAlt: "Embedded telemetry bridge between hardware devices and operator mobile apps",
    href: "/software/services#iot-embedded-software",
  },
];

export const softwarePracticeLead =
  "From scoped operational requirements to production deployment and full source code handoff.";

export const softwareOfferingsLead =
  "Business systems, AI automations, and hardware-connected software engineered for smoother operations, clearer numbers, and complete source ownership.";

export type SoftwareOfferingItem = OfferingItem & {
  pillar: "business" | "iot";
  relatedHref?: string;
  relatedLabel?: string;
};

export const softwareOfferings: SoftwareOfferingItem[] = [
  {
    id: "business-automation",
    pillar: "business",
    title: "Business Automation & Workflow Systems",
    detail:
      "Workflow automation across email, spreadsheets, CRMs, ERPs, messaging, and internal systems.",
    image: "/software/capabilities/business-automation.svg",
    imageAlt: "Workflow automation connecting email, spreadsheets, CRMs, and internal APIs",
    elaborated:
      "We map repetitive manual handoffs across departments and replace them with deterministic automations, webhook pipelines, and scheduled syncs — complete with retry logic, dead-letter alerts, and audit logs so operations keep moving without silent failures.",
    deliverables: [
      "Mapped operational processes and bottleneck breakdown",
      "Automated flows across email, sheets, CRM, ERP, and messaging",
      "Structured error handling, retries, and alert notifications",
      "Runbooks and maintainable handover documentation",
    ],
  },
  {
    id: "custom-erp",
    pillar: "business",
    title: "Custom ERP & Operations Platforms",
    detail:
      "Inventory, production, order, and operations systems tailored to the business — not generic off-the-shelf workarounds.",
    image: "/software/capabilities/custom-erp.svg",
    imageAlt: "Custom ERP platform managing inventory, production batches, and orders",
    elaborated:
      "Purpose-built operational platforms designed around your exact bill of materials, warehouse stages, vendor purchase orders, and margin tracking. Replaces fragmented spreadsheets with one single source of truth that reflects how your floor and office actually run.",
    deliverables: [
      "Requirements specification and relational database architecture",
      "Working ERP system with inventory, order, and production views",
      "Role-based admin controls and legacy spreadsheet data migration",
      "Full source code and infrastructure ownership",
    ],
  },
  {
    id: "crm-platforms",
    pillar: "business",
    title: "CRM & Customer Platforms",
    detail:
      "Sales, support, and customer lifecycle tools with custom fields, pipelines, and reporting.",
    image: "/software/capabilities/crm-platforms.svg",
    imageAlt: "CRM sales pipeline and customer lifecycle dashboard",
    elaborated:
      "Whether building a bespoke client portal and CRM from scratch or extending an existing stack with custom pipelines, automated follow-ups, and SLA tracking, we give sales and support teams immediate visibility into every account.",
    deliverables: [
      "Custom CRM build or tailored platform configuration",
      "Email, WhatsApp/messaging, and billing system integrations",
      "Pipeline, conversion, and revenue visibility dashboards",
      "Granular user roles, audit logs, and access control",
    ],
  },
  {
    id: "saas-microsaas",
    pillar: "business",
    title: "SaaS & MicroSaaS Products",
    detail:
      "Full multi-tenant product builds with subscription billing or focused microSaaS tools ready to launch.",
    image: "/software/capabilities/saas-microsaas.svg",
    imageAlt: "Multi-tenant SaaS product architecture with authentication and billing",
    elaborated:
      "End-to-end product engineering from data model and interface design through multi-tenant workspace isolation, subscription billing, transactional email, and production deployment — architected cleanly so your team can iterate fast after launch.",
    deliverables: [
      "Product architecture, UX flows, and responsive web application",
      "Multi-tenant authentication, organizations, and user roles",
      "Subscription billing, webhooks, and admin operations console",
      "Production deployment pipeline and complete source handover",
    ],
  },
  {
    id: "ai-integration",
    pillar: "business",
    title: "AI Integration & Intelligent Automation",
    detail:
      "AI features inside existing tools or new workflows for document processing, classification, RAG, and decision support.",
    image: "/software/capabilities/ai-integration.svg",
    imageAlt: "AI document extraction, retrieval-augmented generation, and evaluation pipeline",
    elaborated:
      "Practical AI engineering focused on measurable time savings and reliable outputs: structured invoice and PDF parsing, internal knowledge search (RAG), ticket routing, and human-in-the-loop agent workflows backed by validation schemas and cost controls.",
    deliverables: [
      "Prompt, structured output schema, and retrieval system design",
      "API integrations into existing ERPs, CRMs, or internal apps",
      "Accuracy evaluation suite on real company documents",
      "Token usage guardrails, fallback handling, and monitoring",
    ],
  },
  {
    id: "custom-software-tools",
    pillar: "business",
    title: "Custom Business Tools & Dashboards",
    detail:
      "Dashboards, portals, reporting tools, internal apps, and data pipelines that replace manual work.",
    image: "/software/capabilities/custom-tools.svg",
    imageAlt: "Custom executive dashboard, reporting portal, and automated data pipeline",
    elaborated:
      "Focused internal utilities and partner portals built to eliminate recurring CSV exports, manual reconciliation, and status chasing. Designed for speed, clear numbers, and zero bloat.",
    deliverables: [
      "Scoped internal tool, portal, or automated reporting pipeline",
      "Clean, responsive UI with filtering, exports, and audit history",
      "Authentication and role-based permissions",
      "Cloud deployment and documented source repository",
    ],
  },
  {
    id: "iot-embedded-software",
    pillar: "iot",
    title: "Hardware, IoT & Embedded Software",
    detail:
      "Firmware, telemetry protocols, and mobile/web control apps written to the exact hardware so the product works in the field.",
    image: "/software/capabilities/iot-embedded.svg",
    imageAlt: "Hardware-connected IoT firmware, WebSocket telemetry, and mobile SCADA app",
    elaborated:
      "Software engineered alongside the electronics: deterministic microcontroller firmware (ESP-IDF, FreeRTOS, STM32, AVR), MQTT and WebSocket telemetry links, and React Native or Flutter operator apps — proven in field-deployed systems like our Solar BMS Mini SCADA platform.",
    deliverables: [
      "Hardware-matched embedded firmware and driver layer",
      "Low-latency MQTT, WebSocket, or BLE telemetry protocols",
      "React Native / Flutter mobile control and SCADA interfaces",
      "Pin-mapped source repository, OTA flow, and test procedures",
    ],
    relatedHref: "/software/projects#solar-bms-iot-firmware",
    relatedLabel: "See Solar BMS IoT case study",
  },
];

export const softwarePracticeFacts: PracticeFact[] = [
  {
    title: "Ownership",
    detail:
      "Complete source code, database schemas, infrastructure scripts, and documentation are handed over cleanly on infrastructure you control — with zero vendor lock-in.",
  },
  {
    title: "Revisions",
    detail:
      "Scoped cleanly per milestone. Each sprint delivers working software verified against real operational workflows before moving to the next module.",
  },
  {
    title: "Support & Pricing",
    detail:
      "Pricing is scoped to operational complexity and deliverables rather than inflated retainers. Standard engineering support runs Mon–Sat (9:30 AM – 6:30 PM IST), with urgent coverage available for live production systems.",
  },
];

export const softwareTestimonials: Testimonial[] = [
  {
    quote:
      "We were quoted two weeks, and Nodewise finished everything in half the time. Along with the fast delivery, their quality and service were far better than others we worked with, and the hospitality was great throughout.",
    name: "Bijudedi",
    role: "Inexpert Uniforms",
    href: "/contact?studio=software",
    portrait: "/people/bijudedi.jpg",
    portraitAlt: "Portrait of Bijudedi",
    initials: "B",
  },
  {
    quote:
      "Nodewise has been on retainer with me while Exotic Innovations came together. They took on a big share of the research and development, and that is the part of the company I stopped worrying about.",
    name: "Surya Suresh",
    role: "Exotic Innovations",
    href: "/projects",
    portrait: "/people/surya-suresh.jpg",
    portraitAlt: "Portrait of Surya Suresh",
    initials: "SS",
  },
];

export const softwareFaqs: FaqItem[] = [
  {
    question: "What types of software does Nodewise build?",
    answer:
      "We build business software (custom ERPs, CRMs, SaaS/microSaaS, AI workflows, automations, and dashboards) alongside embedded firmware and IoT control apps.",
  },
  {
    question: "Who owns the source code and data?",
    answer:
      "You do. Every custom build is delivered with clean repositories, database schemas, deployment documentation, and full intellectual property ownership upon handover.",
  },
  {
    question: "Can you integrate with our existing ERP, CRM, or spreadsheets?",
    answer:
      "Yes. We build workflow automations and custom middleware across email, Google Sheets/Excel, existing CRMs, ERPs, payment gateways, and messaging tools so you do not have to rip out what already works.",
  },
  {
    question: "Can one team handle both our hardware and the software around it?",
    answer:
      "Yes. Because our Hardware Studio and Software Studio share the same engineering leadership, we take products from PCB and enclosure design straight through embedded firmware, cloud telemetry, and mobile or web dashboards.",
  },
  {
    question: "How is software scoped and priced?",
    answer:
      "Every engagement starts with a scoped definition phase — locking requirements, data models, and deliverables upfront. Quotes are shared clearly after reviewing your workflow and technical needs.",
  },
  {
    question: "How do you handle AI reliability and data privacy?",
    answer:
      "AI integrations use strict output schemas, retrieval grounded in your verified documents, accuracy evaluations before rollout, and isolated tenant boundaries. Confidential data and workflows can be protected under mutual NDA from day one.",
  },
  {
    question: "Do you handle deployment and post-launch support?",
    answer:
      "Yes. We deploy to cloud or on-premise infrastructure you own, configure monitoring and backups, and provide scoped post-launch engineering support for updates and critical fixes.",
  },
  {
    question: "How do we start a software project?",
    answer:
      "Select the software services you need on the Contact page or run the Instant Quote Q&A wizard, and we will review your operational requirements and reply with a scoped plan.",
  },
];
