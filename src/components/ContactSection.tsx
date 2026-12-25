"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { DEVELOPER } from "@/data/portfolio";
import { MaskedTextReveal, Reveal } from "./MotionPrimitives";
import { JourneyStageBadge } from "./ScrollJourney";
import type { ImageOverrides } from "@/lib/content";

export function ContactSection({ images }: { images?: ImageOverrides }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [projectType, setProjectType] = useState("Full-Stack SaaS Build");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  // Start the anti-bot timer when the form mounts, not when the user clicks Send.
  // Starting it on submit made every first submission look like a bot.
  const startedAtRef = useRef<number | null>(null);
  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);
  const [feedback, setFeedback] = useState<{
    type: "idle" | "success" | "error";
    text: string;
    detail?: string;
    code?: string;
  }>({ type: "idle", text: "" });

  const handleCopy = async (value: string, kind: "email" | "phone") => {
    await navigator.clipboard.writeText(value).catch(() => {});
    if (kind === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 1800);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return; // Prevent duplicate clicks

    setSubmitting(true);
    setFeedback({ type: "idle", text: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          subject,
          projectType,
          message,
          website,
          elapsedMs: Date.now() - (startedAtRef.current ?? Date.now()),
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        code?: string;
        error?: string;
        summary?: string;
        messageId?: string;
        delivery?: { provider?: string };
      };

      if (!res.ok || !data.ok) {
        setFeedback({
          type: "error",
          code: data.code,
          text:
            data.error ||
            "Your message could not be sent. Please try emailing me directly at samehboody2@gmail.com.",
        });
        return;
      }

      setFeedback({
        type: "success",
        text: data.summary || "Message delivered successfully!",
        detail: [
          data.delivery?.provider ? `Via ${data.delivery.provider}` : null,
          data.messageId ? `Ref: ${data.messageId.slice(0, 8)}` : null,
        ]
          .filter(Boolean)
          .join(" · "),
      });
      setFullName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setWebsite("");
      startedAtRef.current = Date.now();
    } catch {
      setFeedback({
        type: "error",
        text: "Network error — the message was NOT sent. Please check your connection or use Gmail / WhatsApp.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoFallback = `mailto:${DEVELOPER.email}?subject=${encodeURIComponent(
    subject || `Project Inquiry — ${projectType}`
  )}&body=${encodeURIComponent(
    `Hi Abdelrahman,\n\n${message || "I'd love to discuss a project with you."}\n\n— ${
      fullName || "Visitor"
    }${email ? ` (${email})` : ""}`
  )}`;

  return (
    <section
      id="contact"
      className="bg-[#ECEEEA] py-16 sm:py-24 px-4 sm:px-8 lg:px-12 overflow-hidden"
    >
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[32px] bg-[#042415] shadow-2xl shadow-[#042415]/25">
        <Image
          src={images?.contactBanner || "/images/contact-banner.jpg"}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-80"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#042415]/78 via-[#063B22]/58 to-[#042415]/88"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center p-6 sm:p-10 lg:p-14">
          {/* Left Floating White Contact Card */}
          <Reveal className="lg:col-span-5">
            <div className="mx-auto max-w-md overflow-hidden rounded-2xl bg-white p-2.5 shadow-2xl shadow-black/40">
              <div className="rounded-xl bg-gradient-to-br from-[#0B5332] via-[#063B22] to-[#042415] py-6 text-center text-white bento-dot-pattern-dark">
                <p className="font-display text-xl font-bold tracking-tight">
                  {DEVELOPER.brand}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#62EB2D]">
                  Send directly to my inbox · {DEVELOPER.email}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-3.5" noValidate>
                <h3 className="text-center font-display text-xl font-bold text-[#0D1F16]">
                  Reach Out to Me
                </h3>

                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Leave empty</label>
                  <input
                    id="contact-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-semibold text-[#2A3C33] mb-1"
                    >
                      Full Name*
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl bg-[#F3F7F4] border border-[#063B22]/10 px-3.5 py-2.5 text-sm text-[#0D1F16] placeholder:text-[#8A9991] focus:border-[#00B25A] focus:outline-none focus:ring-2 focus:ring-[#00B25A]/15 transition"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-semibold text-[#2A3C33] mb-1"
                    >
                      E-mail*
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@email.com"
                      className="w-full rounded-xl bg-[#F3F7F4] border border-[#063B22]/10 px-3.5 py-2.5 text-sm text-[#0D1F16] placeholder:text-[#8A9991] focus:border-[#00B25A] focus:outline-none focus:ring-2 focus:ring-[#00B25A]/15 transition"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[11px] font-semibold text-[#2A3C33] mb-1"
                  >
                    Subject*
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="New web app / SaaS inquiry"
                    className="w-full rounded-xl bg-[#F3F7F4] border border-[#063B22]/10 px-3.5 py-2.5 text-sm text-[#0D1F16] placeholder:text-[#8A9991] focus:border-[#00B25A] focus:outline-none focus:ring-2 focus:ring-[#00B25A]/15 transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-type"
                    className="block text-[11px] font-semibold text-[#2A3C33] mb-1"
                  >
                    Project Scope
                  </label>
                  <select
                    id="contact-type"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full rounded-xl bg-[#F3F7F4] border border-[#063B22]/10 px-3.5 py-2.5 text-sm text-[#0D1F16] focus:border-[#00B25A] focus:outline-none focus:ring-2 focus:ring-[#00B25A]/15 transition"
                  >
                    <option>Full-Stack SaaS Build</option>
                    <option>Headless Storefront &amp; R2</option>
                    <option>Cloud &amp; Railway Deployment</option>
                    <option>Open SEO &amp; Analytics Audit</option>
                    <option>Other / Custom Engineering</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-semibold text-[#2A3C33] mb-1"
                  >
                    Message*
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your product, timeline, and goals..."
                    className="w-full rounded-xl bg-[#F3F7F4] border border-[#063B22]/10 px-3.5 py-2.5 text-sm text-[#0D1F16] placeholder:text-[#8A9991] focus:border-[#00B25A] focus:outline-none focus:ring-2 focus:ring-[#00B25A]/15 transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#042415] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-[#063B22] disabled:opacity-60 disabled:cursor-not-allowed transition cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" /> Sending to Gmail...
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" /> Send Message
                    </>
                  )}
                </button>

                {feedback.type !== "idle" && (
                  <div
                    role="alert"
                    className={`rounded-xl p-3 text-xs leading-relaxed ${
                      feedback.type === "success"
                        ? "bg-[#E6EFE9] text-[#063B22] border border-[#00B25A]/30"
                        : "bg-red-50 text-red-900 border border-red-200"
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {feedback.type === "success" ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00B25A] mt-0.5" />
                      ) : (
                        <AlertTriangle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
                      )}
                      <div className="space-y-1.5">
                        <p>{feedback.text}</p>
                        {feedback.detail && (
                          <p className="font-mono text-[10px] opacity-80">
                            {feedback.detail}
                          </p>
                        )}
                        {feedback.type === "error" && (
                          <a
                            href={mailtoFallback}
                            className="inline-flex items-center gap-1 font-semibold text-[#063B22] underline hover:text-[#00B25A]"
                          >
                            <Mail className="h-3 w-3" /> Open in Gmail app instead
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </Reveal>

          {/* Right Editorial Call-to-Action Block with Real Contact Details */}
          <div className="lg:col-span-7 text-white space-y-8">
            <div>
              <Reveal>
                <JourneyStageBadge stage="06" label="Contact Me" dark />
              </Reveal>
              <MaskedTextReveal delay={0.08}>
                <h2 className="mt-5 font-display font-bold uppercase tracking-[-0.04em] leading-[0.92] text-[clamp(2.6rem,6vw,5.4rem)]">
                  Let&apos;s Work
                  <br />
                  <span className="text-[#9FD3B2]">Together</span>
                </h2>
              </MaskedTextReveal>
              <Reveal delay={0.14}>
                <p className="mt-5 max-w-lg text-sm sm:text-base leading-relaxed text-[#D2E4D9]">
                  Whether you are launching a new Next.js SaaS product, migrating
                  media to Cloudflare R2, wiring Paddle billing, or scaling SEO for
                  Google Search — send a message straight to my Gmail or reach out
                  on phone / WhatsApp.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.18} className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleCopy(DEVELOPER.email, "email")}
                className="inline-flex items-center gap-2.5 rounded-full bg-white/12 border border-white/20 px-5 py-3 text-xs font-semibold text-white backdrop-blur-sm hover:bg-white hover:text-[#063B22] transition cursor-pointer"
              >
                {copiedEmail ? (
                  <Check className="h-4 w-4 text-[#00B25A]" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                <span>{copiedEmail ? "Copied Gmail!" : DEVELOPER.email}</span>
              </button>

              <button
                type="button"
                onClick={() => handleCopy(DEVELOPER.phone, "phone")}
                className="inline-flex items-center gap-2.5 rounded-full bg-white/12 border border-white/20 px-5 py-3 text-xs font-semibold text-white backdrop-blur-sm hover:bg-white hover:text-[#063B22] transition cursor-pointer"
              >
                {copiedPhone ? (
                  <Check className="h-4 w-4 text-[#00B25A]" />
                ) : (
                  <Phone className="h-4 w-4 text-[#62EB2D]" />
                )}
                <span>{copiedPhone ? "Copied Phone!" : DEVELOPER.phone}</span>
              </button>

              <a
                href={DEVELOPER.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#62EB2D] px-5 py-3 text-xs font-bold text-[#042415] hover:bg-white transition"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Chat
              </a>
            </Reveal>

            <Reveal delay={0.22} className="border-t border-white/15 pt-6 max-w-md space-y-2">
              <p className="text-[#62EB2D] font-mono text-sm font-bold">+</p>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-white">
                {DEVELOPER.location}
              </p>
              <p className="text-xs leading-relaxed text-[#BDD3C6]">
                Every build ships with strict TypeScript, responsive motion
                design, Open SEO schema, Sentry error boundaries, and zero-bloat
                performance budgets.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
