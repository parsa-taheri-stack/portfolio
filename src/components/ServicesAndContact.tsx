"use client";

import { FormEvent, useState } from "react";
import { portfolioConfig } from "@/config/portfolio";

export default function ServicesAndContact() {
  const { brand, servicesSection, contactSection } = portfolioConfig;

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [scope, setScope] = useState(contactSection.scopes[0] ?? "");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(brand.email);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleSelectService = (defaultScope: string) => {
    if (contactSection.scopes.includes(defaultScope)) {
      setScope(defaultScope);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, scope, message }),
      });

      if (!res.ok) throw new Error("Request failed");

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="services"
      className="max-w-6xl mx-auto px-page-margin py-section border-t border-outline-variant"
    >
      <div id="contact" className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left: Services */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {servicesSection.title}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {servicesSection.subtitle}
            </p>
          </div>

          <div className="flex flex-col gap-gutter-md">
            {servicesSection.items.map((service) => {
              const isPrimary = service.accentColor === "primary";
              return (
                <a
                  key={service.title}
                  href="#inquiry-form"
                  onClick={() => handleSelectService(service.defaultScopeValue)}
                  className={`flex flex-col gap-gutter-sm p-gutter-lg rounded-md bg-surface-container-low/60 backdrop-blur-xl border border-outline-variant ring-1 ring-inset ring-on-surface/10 transition-colors duration-state-change ease-state-change hover:bg-surface-container/70 ${
                    isPrimary ? "hover:border-primary" : "hover:border-secondary"
                  } liquid-glass`}
                >
                  <header className="flex items-center justify-between gap-gutter-sm">
                    <h3 className="font-headline text-title-lg text-on-surface">
                      {service.title}
                    </h3>
                    <span
                      className={`material-symbols-outlined ${
                        isPrimary ? "text-primary" : "text-secondary"
                      }`}
                    >
                      arrow_outward
                    </span>
                  </header>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {service.description}
                  </p>
                </a>
              );
            })}
          </div>
        </div>

        {/* Right: Contact & Inquiry Form */}
        <div className="lg:col-span-7">
          <div className="p-gutter-lg md:p-gutter-xl rounded-md bg-surface-container-low/65 backdrop-blur-xl border border-success/40 ring-1 ring-inset ring-on-surface/10 flex flex-col gap-gutter-lg liquid-glass">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pb-gutter-md border-b border-on-surface/10">
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-md text-on-surface">
                  {contactSection.title}
                </h3>
                <p className="font-mono text-mono-sm text-on-surface-variant">
                  {brand.email}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-surface-container/70 backdrop-blur-md text-on-surface border border-on-surface/10 font-label text-label-lg hover:border-primary hover:text-primary transition-colors duration-state-change ease-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {copied ? "check" : "content_copy"}
                </span>
                <span>{copied ? "Email copied" : "Copy email"}</span>
              </button>
            </div>

            <form id="inquiry-form" onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="sender-name" className="font-label text-label-lg text-on-surface">
                    Your name
                  </label>
                  <input
                    id="sender-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={contactSection.namePlaceholder}
                    className="w-full px-3 py-2.5 rounded bg-surface-container-lowest/70 backdrop-blur-md border border-on-surface/10 text-on-surface placeholder-on-surface-variant font-body text-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="sender-email" className="font-label text-label-lg text-on-surface">
                    Email address
                  </label>
                  <input
                    id="sender-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={contactSection.emailPlaceholder}
                    className="w-full px-3 py-2.5 rounded bg-surface-container-lowest/70 backdrop-blur-md border border-on-surface/10 text-on-surface placeholder-on-surface-variant font-body text-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="inquiry-scope" className="font-label text-label-lg text-on-surface">
                  What are we discussing?
                </label>
                <select
                  id="inquiry-scope"
                  value={scope}
                  onChange={(e) => setScope(e.target.value)}
                  className="w-full px-3 py-2.5 rounded bg-surface-container-lowest/70 backdrop-blur-md border border-on-surface/10 text-on-surface font-body text-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                >
                  {contactSection.scopes.map((option) => (
                    <option key={option} value={option} className="bg-surface-container-lowest">
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="inquiry-message" className="font-label text-label-lg text-on-surface">
                  Project details
                </label>
                <textarea
                  id="inquiry-message"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={contactSection.messagePlaceholder}
                  className="w-full px-3 py-2.5 rounded bg-surface-container-lowest/70 backdrop-blur-md border border-on-surface/10 text-on-surface placeholder-on-surface-variant font-body text-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-on-primary-container disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>
                    {status === "submitting" ? "Sending..." : contactSection.submitButtonText}
                  </span>
                </button>

                {status === "success" && (
                  <span className="font-mono text-mono-sm text-success">
                    {contactSection.successMessage}
                  </span>
                )}
                {status === "error" && (
                  <span className="font-mono text-mono-sm text-error">
                    Something went wrong — please try copying my email directly.
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
