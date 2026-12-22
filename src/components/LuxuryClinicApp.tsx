"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { Calendar, MessageCircle, Moon, ShieldCheck, Star, Sun } from "lucide-react";
import {
  assetPath,
  clinicConfig,
  type ComplianceRegion,
  type CurrencyCode
} from "@/config/site.config";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import { BookingDrawer } from "./BookingDrawer";
import { DoctorBioDrawer } from "./DoctorBioDrawer";

export function LuxuryClinicApp() {
  const [theme, setTheme] = useState<"day" | "night">("day");
  const [region, setRegion] = useState<ComplianceRegion>(clinicConfig.defaultRegion);
  const [currency, setCurrency] = useState<CurrencyCode>(clinicConfig.defaultCurrency);
  const [selectedConcernId, setSelectedConcernId] = useState<string>(
    clinicConfig.concerns[0]?.id ?? "pigmentation"
  );
  const [bookingOpen, setBookingOpen] = useState(false);
  const [doctorOpen, setDoctorOpen] = useState(false);
  const [clockText, setClockText] = useState("");
  const rootRef = useRef<HTMLDivElement | null>(null);

  const meta = clinicConfig.regionMeta[region];
  const leadDoctor = clinicConfig.doctors[0] ?? null;
  const activeConcern = useMemo(
    () => clinicConfig.concerns.find((c) => c.id === selectedConcernId) ?? clinicConfig.concerns[0],
    [selectedConcernId]
  );

  useEffect(() => {
    const initial = document.documentElement.getAttribute("data-theme");
    if (initial === "night" || initial === "day") setTheme(initial);
  }, []);

  useEffect(() => {
    const tick = () => {
      try {
        const t = new Intl.DateTimeFormat("en-GB", {
          timeZone: meta.timeZone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: false
        }).format(new Date());
        setClockText(`${meta.cityCode} ${t} ${meta.timeZoneLabel}`);
      } catch {
        setClockText(`${meta.cityCode} ${meta.timeZoneLabel}`);
      }
    };
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, [meta.cityCode, meta.timeZone, meta.timeZoneLabel]);

  // Single-RAF Lenis + GSAP ScrollTrigger cleanup
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.from(".clinic-reveal", {
        y: 18,
        opacity: 0,
        duration: 0.68,
        ease: "power3.out",
        stagger: 0.07,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: "#concerns", start: "top 85%", once: true }
      });
    }, rootRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  const toggleTheme = () => {
    const next = theme === "day" ? "night" : "day";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(clinicConfig.themeStorageKey, next);
    } catch {
      // ignore storage errors
    }
  };

  const handleRegionChange = (next: ComplianceRegion) => {
    setRegion(next);
    setCurrency(clinicConfig.regionMeta[next].defaultCurrency);
  };

  const quickWaUrl = `https://wa.me/${meta.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${clinicConfig.clinicName} (${meta.cityCode}),\nI would like to schedule a private consultation regarding ${activeConcern?.label ?? "skin care"}.`
  )}`;

  return (
    <div ref={rootRef} id="top">
      <header className="site-header">
        <div className="shell header-inner">
          <a href="#top" className="brand-mark" aria-label={clinicConfig.clinicName}>
            <span className="brand-mono" aria-hidden="true">
              {clinicConfig.monogram}
            </span>
            <span>{clinicConfig.clinicName}</span>
          </a>

          <div className="header-right">
            <nav className="header-nav" aria-label="Primary navigation">
              <a href="#doctor">Doctor</a>
              <a href="#concerns">Treatments</a>
              <a href="#journey">Journey</a>
              <a href="#reviews">Reviews</a>
            </nav>

            <label htmlFor="region-switcher" className="sr-only">
              Compliance region
            </label>
            <select
              id="region-switcher"
              className="control-select"
              value={region}
              onChange={(e) => handleRegionChange(e.target.value as ComplianceRegion)}
            >
              <option value="KERALA">IN / KSMC</option>
              <option value="DHA_DUBAI">DXB / DHA</option>
              <option value="UK_ASA">UK / ASA</option>
            </select>

            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={theme === "day" ? "Switch to evening mode" : "Switch to daylight mode"}
            >
              {theme === "day" ? <Moon size={13} aria-hidden="true" /> : <Sun size={13} aria-hidden="true" />}
              <span className="desktop-only">{theme === "day" ? "Night" : "Day"}</span>
            </button>

            <button
              type="button"
              className="btn-primary desktop-only"
              style={{ minHeight: 36, padding: "6px 14px", fontSize: "0.78rem" }}
              onClick={() => setBookingOpen(true)}
            >
              Book Slot
            </button>
          </div>
        </div>
      </header>

      <div className="disclosure-bar" role="note">
        <div className="shell" style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
          <span>{meta.disclosureBanner}</span>
          <span className="mono desktop-only">{clockText || `${meta.cityCode} ${meta.timeZoneLabel}`}</span>
        </div>
      </div>

      <main>
        {/* Trust-First Asymmetric Hero */}
        <section className="shell hero-section">
          <div className="hero-grid">
            <div>
              <h1 className="hero-title">{clinicConfig.heroHeadline}</h1>
              <p className="hero-subline">{clinicConfig.heroSubline}</p>

              <div className="hero-meta-line">
                {leadDoctor && (
                  <span>
                    <strong>{leadDoctor.name}</strong>, {leadDoctor.credentials}
                  </span>
                )}
                <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                  <Star size={14} fill="currentColor" aria-hidden="true" />
                  <strong className="tabular">{clinicConfig.ratingAggregate}</strong>
                  <span style={{ color: "var(--muted)" }}>({clinicConfig.reviewCount})</span>
                </span>
              </div>

              <div className="hero-cta-row">
                <button type="button" className="btn-primary" onClick={() => setBookingOpen(true)}>
                  <Calendar size={15} aria-hidden="true" />
                  <span>Book Consultation</span>
                </button>
                <a href={quickWaUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  <MessageCircle size={15} aria-hidden="true" />
                  <span>WhatsApp Concierge</span>
                </a>
              </div>
            </div>

            <div className="hero-media-frame">
              <img
                src={assetPath(clinicConfig.heroImage)}
                alt={clinicConfig.heroImageAlt}
                width={1344}
                height={756}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="hero-media-img hero-media-day"
              />
              <img
                src={assetPath(clinicConfig.heroImageNight)}
                alt={`${clinicConfig.heroImageAlt} in evening light`}
                width={1344}
                height={756}
                loading="eager"
                decoding="async"
                className="hero-media-img hero-media-night"
                aria-hidden="true"
              />
            </div>
          </div>
        </section>

        {/* Doctor Governance Strip */}
        {leadDoctor && (
          <section id="doctor" className="section-block">
            <div className="shell">
              <span className="mono" style={{ color: "var(--muted)" }}>
                Medical Leadership / {meta.label}
              </span>
              <h2 className="section-title" style={{ marginBottom: 24 }}>
                Physician-led clinical governance.
              </h2>

              <div className="doctor-strip">
                <img
                  src={assetPath(leadDoctor.portrait)}
                  alt={leadDoctor.name}
                  width={720}
                  height={960}
                  loading="eager"
                  decoding="async"
                  className="doctor-portrait"
                />
                <div>
                  <h3 className="display" style={{ fontSize: "1.95rem", margin: 0 }}>
                    {leadDoctor.name}
                  </h3>
                  <p style={{ margin: "4px 0 0", color: "var(--muted)" }}>{leadDoctor.role}</p>
                  <p className="mono" style={{ margin: "12px 0", color: "var(--accent)" }}>
                    {leadDoctor.licenseByRegion[region]}
                  </p>
                  <p style={{ margin: "0 0 18px", maxWidth: "56ch", fontSize: "0.96rem" }}>
                    {leadDoctor.philosophy}
                  </p>
                  <div className="hero-cta-row" style={{ marginTop: 0 }}>
                    <button type="button" className="btn-ghost" onClick={() => setDoctorOpen(true)}>
                      View full credentials
                    </button>
                    <button type="button" className="btn-primary" onClick={() => setBookingOpen(true)}>
                      Consult with {leadDoctor.name}
                    </button>
                  </div>
                </div>

                <div className="device-list">
                  <span className="mono" style={{ color: "var(--muted)", marginBottom: 4 }}>
                    Registered Technology
                  </span>
                  {clinicConfig.devicePartners.map((d) => (
                    <span
                      key={d}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        fontSize: "0.86rem"
                      }}
                    >
                      <ShieldCheck size={14} style={{ color: "var(--accent)", flexShrink: 0 }} aria-hidden="true" />
                      <span>{d}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Interactive Concern-to-Treatment Selector + Downtime Rail */}
        {activeConcern && (
          <section id="concerns" className="section-block">
            <div className="shell">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16 }}>
                <div>
                  <span className="mono" style={{ color: "var(--muted)" }}>
                    Protocol Explorer / {currency}
                  </span>
                  <h2 className="section-title">Select your primary concern.</h2>
                </div>

                <div style={{ display: "flex", gap: 6 }} role="group" aria-label="Currency selector">
                  {clinicConfig.currencies.map((code) => (
                    <button
                      key={code}
                      type="button"
                      className="control-select"
                      aria-pressed={currency === code}
                      onClick={() => setCurrency(code)}
                      style={
                        currency === code
                          ? { background: "var(--ink)", color: "var(--bg)", borderColor: "var(--ink)" }
                          : undefined
                      }
                    >
                      {code}
                    </button>
                  ))}
                </div>
              </div>

              <div className="concern-tabs" role="group" aria-label="Skin, hair, and dental concerns">
                {clinicConfig.concerns.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className="concern-btn"
                    aria-pressed={selectedConcernId === c.id}
                    onClick={() => setSelectedConcernId(c.id)}
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              <div className="protocol-panel clinic-reveal">
                <div>
                  <span className="mono" style={{ color: "var(--accent)" }}>
                    {activeConcern.devicePartner[region]}
                  </span>
                  <h3 className="display" style={{ fontSize: "clamp(1.7rem, 2.8vw, 2.4rem)", margin: "8px 0 12px" }}>
                    {activeConcern.protocolName[region]}
                  </h3>
                  <p style={{ margin: 0, color: "var(--muted)", maxWidth: "54ch" }}>
                    {activeConcern.summary[region]}
                  </p>

                  <div className="metrics-grid tabular">
                    <div>
                      <span className="mono" style={{ color: "var(--muted)", display: "block" }}>Sessions</span>
                      <strong>{activeConcern.sessions}</strong>
                    </div>
                    <div>
                      <span className="mono" style={{ color: "var(--muted)", display: "block" }}>Comfort</span>
                      <strong>{activeConcern.painLevel}</strong>
                    </div>
                    <div>
                      <span className="mono" style={{ color: "var(--muted)", display: "block" }}>Indicative fee</span>
                      <strong>{activeConcern.startingFee[currency]}</strong>
                    </div>
                  </div>

                  <div style={{ marginTop: 22 }}>
                    <span className="mono" style={{ color: "var(--muted)" }}>
                      Expected Downtime Timeline
                    </span>
                    <div className="downtime-rail">
                      {activeConcern.downtime.map((st) => (
                        <div key={st.label} className="downtime-step">
                          <span className="mono">{st.label}</span>
                          <span className="intensity-dots" aria-label={`Recovery intensity ${st.intensity} of 3`}>
                            {[1, 2, 3].map((n) => (
                              <span
                                key={n}
                                className={`intensity-dot ${n <= st.intensity ? "filled" : ""}`}
                              />
                            ))}
                          </span>
                          <span style={{ fontSize: "0.78rem", color: "var(--muted)", lineHeight: 1.35 }}>
                            {st.note}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="hero-cta-row">
                    <button type="button" className="btn-primary" onClick={() => setBookingOpen(true)}>
                      Book {activeConcern.label}
                    </button>
                    <a href={quickWaUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                      Ask via WhatsApp
                    </a>
                  </div>
                </div>

                <div>
                  {meta.allowBeforeAfter && activeConcern.showBeforeAfter ? (
                    <>
                      <span className="mono" style={{ color: "var(--muted)", display: "block", marginBottom: 10 }}>
                        Clinical Lighting &amp; Framing Comparison
                      </span>
                      <BeforeAfterSlider
                        beforeSrc={assetPath("/images/clinic-suite-before.webp")}
                        afterSrc={assetPath("/images/clinic-suite-after.webp")}
                        beforeLabel="Baseline light"
                        afterLabel="Calibrated view"
                        alt={activeConcern.label}
                      />
                      <p style={{ margin: "10px 0 0", fontSize: "0.78rem", color: "var(--muted)" }}>
                        {activeConcern.beforeAfterCaption[region]}
                      </p>
                    </>
                  ) : (
                    <figure style={{ margin: 0 }}>
                      <div
                        style={{
                          width: "100%",
                          aspectRatio: "4 / 3",
                          overflow: "hidden",
                          border: "1px solid var(--hairline)",
                          background: "var(--bg)"
                        }}
                      >
                        <img
                          src={assetPath(clinicConfig.treatmentImage)}
                          alt={clinicConfig.treatmentImageAlt}
                          width={1152}
                          height={864}
                          loading="lazy"
                          decoding="async"
                          style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                      </div>
                      <figcaption className="mono" style={{ marginTop: 10, color: "var(--muted)" }}>
                        {region === "UK_ASA"
                          ? "ASA/CAP 12.12 mode: before and after imagery gated to private medical consultation."
                          : activeConcern.beforeAfterCaption[region]}
                      </figcaption>
                    </figure>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 4-Step Patient Journey */}
        <section id="journey" className="section-block">
          <div className="shell">
            <span className="mono" style={{ color: "var(--muted)" }}>Patient Pathway</span>
            <h2 className="section-title">Calm, structured care from first inquiry.</h2>
            <div className="journey-grid">
              {clinicConfig.journey.map((item) => (
                <div key={item.step} className="journey-cell">
                  <span className="mono" style={{ color: "var(--accent)" }}>
                    {item.step}
                  </span>
                  <h3 className="display" style={{ fontSize: "1.55rem", margin: "10px 0 8px" }}>
                    {item.title}
                  </h3>
                  <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.92rem" }}>
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Verified Reviews */}
        <section id="reviews" className="section-block">
          <div className="shell">
            <span className="mono" style={{ color: "var(--muted)" }}>
              Patient Reflections / {clinicConfig.ratingAggregate} ★
            </span>
            <h2 className="section-title">Unhurried care patients remember.</h2>
            <div className="reviews-grid">
              {clinicConfig.reviews.map((r) => (
                <article key={r.id} className="review-card">
                  <p style={{ margin: 0, fontSize: "0.96rem", lineHeight: 1.7 }}>
                    &ldquo;{r.quote}&rdquo;
                  </p>
                  <div style={{ borderTop: "1px solid var(--hairline)", paddingTop: 12 }}>
                    <strong style={{ display: "block", fontSize: "0.9rem" }}>{r.author}</strong>
                    <span className="mono" style={{ color: "var(--muted)" }}>
                      {r.location} / {r.treatment}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <div>
            <span className="mono" style={{ display: "block" }}>
              {clinicConfig.clinicName} / {meta.clinicAddress}
            </span>
            <span style={{ color: "var(--muted)", fontSize: "0.84rem" }}>
              {meta.phoneDisplay} · {meta.email}
            </span>
          </div>
          <div style={{ display: "flex", gap: 18, fontSize: "0.88rem" }}>
            <a href={quickWaUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>
              WhatsApp Concierge
            </a>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              style={{ background: "none", border: 0, padding: 0, textDecoration: "underline", fontSize: "0.88rem" }}
            >
              Book Consultation
            </button>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Bottom Bar */}
      <div className="mobile-sticky-bar" aria-label="Quick mobile booking actions">
        <a href={quickWaUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ width: "100%" }}>
          <MessageCircle size={15} aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <button type="button" className="btn-primary" style={{ width: "100%" }} onClick={() => setBookingOpen(true)}>
          <Calendar size={15} aria-hidden="true" />
          <span>Book Slot</span>
        </button>
      </div>

      <BookingDrawer
        open={bookingOpen}
        region={region}
        currency={currency}
        defaultConcern={activeConcern?.label ?? "Pigmentation & Glow"}
        onClose={() => setBookingOpen(false)}
      />

      <DoctorBioDrawer
        doctor={doctorOpen ? leadDoctor : null}
        region={region}
        onClose={() => setDoctorOpen(false)}
        onBook={() => {
          setDoctorOpen(false);
          setBookingOpen(true);
        }}
      />
    </div>
  );
}
