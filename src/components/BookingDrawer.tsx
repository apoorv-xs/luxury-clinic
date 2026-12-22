"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, MessageCircle, X } from "lucide-react";
import { clinicConfig, type ComplianceRegion, type CurrencyCode } from "@/config/site.config";

interface BookingDrawerProps {
  open: boolean;
  region: ComplianceRegion;
  currency: CurrencyCode;
  defaultConcern: string;
  onClose: () => void;
}

const SLOTS = ["Morning (10:00-13:00)", "Afternoon (14:00-17:00)", "Evening (17:30-20:00)"];
const DAYS = ["Tomorrow", "This Week", "Weekend", "Flexible"];

export function BookingDrawer({
  open,
  region,
  currency,
  defaultConcern,
  onClose
}: BookingDrawerProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [concern, setConcern] = useState(defaultConcern);
  const [dayPref, setDayPref] = useState(DAYS[0] ?? "Tomorrow");
  const [slotPref, setSlotPref] = useState(SLOTS[0] ?? "Morning (10:00-13:00)");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);

  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setConcern(defaultConcern);
  }, [defaultConcern]);

  useEffect(() => {
    if (!open) return;
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const raf = window.requestAnimationFrame(() => closeBtnRef.current?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && panelRef.current) {
        const items = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        const first = items[0];
        const last = items[items.length - 1];
        if (!first || !last) return;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.cancelAnimationFrame(raf);
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      openerRef.current?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  const meta = clinicConfig.regionMeta[region];
  const buildWaHref = () => {
    const lines = [
      `Hello ${clinicConfig.clinicName} (${meta.cityCode}),`,
      `I would like to request a private consultation.`,
      `Concern: ${concern}`,
      `Preferred window: ${dayPref}, ${slotPref}`,
      `Currency region: ${currency}`,
      name ? `Name: ${name.trim()}` : "",
      phone ? `Callback: ${phone.trim()}` : ""
    ].filter(Boolean);
    return `https://wa.me/${meta.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div ref={panelRef} className="drawer-panel">
        <div className="drawer-topbar">
          <span className="mono">Step {step} of 2 / Private Consultation</span>
          <button
            ref={closeBtnRef}
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close booking drawer"
          >
            <X size={14} aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>

        <div className="drawer-body">
          <h2 id="booking-drawer-title" className="display" style={{ fontSize: "2rem", margin: 0 }}>
            {step === 1 ? "Select your concern & window" : "Confirm WhatsApp coordination"}
          </h2>

          {step === 1 ? (
            <>
              <div>
                <span className="mono" style={{ color: "var(--muted)" }}>Concern</span>
                <div className="chip-row">
                  {clinicConfig.concerns.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      className="concern-btn"
                      aria-pressed={concern === c.label}
                      onClick={() => setConcern(c.label)}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="mono" style={{ color: "var(--muted)" }}>Preferred day</span>
                <div className="chip-row">
                  {DAYS.map((d) => (
                    <button
                      key={d}
                      type="button"
                      className="concern-btn"
                      aria-pressed={dayPref === d}
                      onClick={() => setDayPref(d)}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="mono" style={{ color: "var(--muted)" }}>Preferred slot</span>
                <div className="chip-row">
                  {SLOTS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      className="concern-btn"
                      aria-pressed={slotPref === s}
                      onClick={() => setSlotPref(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <button type="button" className="btn-primary" onClick={() => setStep(2)}>
                <span>Continue</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </>
          ) : (
            <>
              <div
                className="mono"
                style={{
                  padding: "10px 12px",
                  border: "1px solid var(--hairline)",
                  background: "var(--surface)"
                }}
              >
                {concern} / {dayPref} / {slotPref}
              </div>

              <button
                type="button"
                onClick={() => setStep(1)}
                style={{
                  background: "none",
                  border: 0,
                  padding: 0,
                  alignSelf: "flex-start",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  textDecoration: "underline",
                  fontSize: "0.84rem"
                }}
              >
                <ArrowLeft size={13} aria-hidden="true" />
                <span>Edit selection</span>
              </button>

              <label>
                <span className="mono" style={{ color: "var(--muted)" }}>Your name</span>
                <input
                  type="text"
                  className="field-input"
                  placeholder="Full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>

              <label>
                <span className="mono" style={{ color: "var(--muted)" }}>Phone / WhatsApp</span>
                <input
                  type="tel"
                  className="field-input"
                  placeholder={meta.phoneDisplay}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </label>

              <label style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: "0.84rem" }}>
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  style={{ marginTop: 4 }}
                />
                <span style={{ color: "var(--muted)" }}>
                  I agree to receive discreet appointment coordination via WhatsApp. Specific
                  procedure names are never sent in notifications.
                </span>
              </label>

              {consent ? (
                <a
                  href={buildWaHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  <span>Open WhatsApp Concierge</span>
                </a>
              ) : (
                <button type="button" className="btn-primary" disabled style={{ opacity: 0.45 }}>
                  <MessageCircle size={15} aria-hidden="true" />
                  <span>Accept consent to continue</span>
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
