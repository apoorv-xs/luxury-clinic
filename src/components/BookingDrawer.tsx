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

const DAYS = ["Tomorrow", "This Week", "Weekend", "Flexible"];
const SLOTS = ["Morning (10:00-13:00)", "Afternoon (14:00-17:00)", "Evening (17:30-20:00)"];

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
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setConcern(defaultConcern);
  }, [defaultConcern]);

  useEffect(() => {
    if (!open) return;
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const raf = window.requestAnimationFrame(() => closeRef.current?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && panelRef.current) {
        const items = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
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
  const waHref = `https://wa.me/${meta.whatsappNumber}?text=${encodeURIComponent(
    [
      `Hello ${clinicConfig.clinicName} (${meta.cityCode}),`,
      `I would like to request a private consultation.`,
      `Area of focus: ${concern}`,
      `Preferred window: ${dayPref}, ${slotPref}`,
      `Currency: ${currency}`,
      name ? `Name: ${name.trim()}` : "",
      phone ? `Callback: ${phone.trim()}` : ""
    ]
      .filter(Boolean)
      .join("\n")
  )}`;

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div ref={panelRef} className="drawer-panel">
        <div className="drawer-head">
          <span className="eyebrow">Step {step} of 2</span>
          <button ref={closeRef} type="button" className="pill-btn-soft" onClick={onClose}>
            <X size={14} aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>

        <h2 id="booking-title" className="display" style={{ fontSize: "2.15rem", margin: 0 }}>
          {step === 1 ? "Select your focus & time" : "Private WhatsApp handoff"}
        </h2>

        {step === 1 ? (
          <>
            <div>
              <span className="eyebrow">Area of focus</span>
              <div className="zone-chips" style={{ marginTop: 10 }}>
                {clinicConfig.zones.map((z) => (
                  <button
                    key={z.id}
                    type="button"
                    className="zone-chip"
                    style={{ background: concern === z.label ? "var(--accent)" : "var(--surface)" }}
                    aria-pressed={concern === z.label}
                    onClick={() => setConcern(z.label)}
                  >
                    {z.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="eyebrow">Preferred day</span>
              <div className="zone-chips" style={{ marginTop: 10 }}>
                {DAYS.map((d) => (
                  <button
                    key={d}
                    type="button"
                    className="zone-chip"
                    style={{ background: dayPref === d ? "var(--accent)" : "var(--surface)" }}
                    aria-pressed={dayPref === d}
                    onClick={() => setDayPref(d)}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="eyebrow">Preferred window</span>
              <div className="zone-chips" style={{ marginTop: 10 }}>
                {SLOTS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className="zone-chip"
                    style={{ background: slotPref === s ? "var(--accent)" : "var(--surface)" }}
                    aria-pressed={slotPref === s}
                    onClick={() => setSlotPref(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <button type="button" className="pill-btn" onClick={() => setStep(2)}>
              <span>Continue</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </>
        ) : (
          <>
            <div
              style={{
                padding: "12px 16px",
                borderRadius: 16,
                background: "var(--surface)",
                fontSize: "0.9rem"
              }}
            >
              {concern} · {dayPref} · {slotPref}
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
                fontSize: "0.86rem"
              }}
            >
              <ArrowLeft size={13} aria-hidden="true" />
              <span>Edit selection</span>
            </button>

            <label>
              <span className="eyebrow">Your name</span>
              <input
                type="text"
                className="field-input"
                placeholder="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>

            <label>
              <span className="eyebrow">WhatsApp / Phone</span>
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
                procedure names are never shared in notification previews.
              </span>
            </label>

            {consent ? (
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="pill-btn">
                <MessageCircle size={15} aria-hidden="true" />
                <span>Open WhatsApp Concierge</span>
              </a>
            ) : (
              <button type="button" className="pill-btn" disabled style={{ opacity: 0.45 }}>
                <MessageCircle size={15} aria-hidden="true" />
                <span>Accept consent to continue</span>
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
