"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  MessageCircle,
  Moon,
  ShieldCheck,
  Star,
  Sun
} from "lucide-react";
import {
  assetPath,
  clinicConfig,
  type ComplianceRegion,
  type CurrencyCode
} from "@/config/site.config";
import { BookingDrawer } from "./BookingDrawer";
import { DoctorBioDrawer } from "./DoctorBioDrawer";

export function LuxuryClinicApp() {
  const [theme, setTheme] = useState<"day" | "night">("day");
  const [region, setRegion] = useState<ComplianceRegion>(clinicConfig.defaultRegion);
  const [currency, setCurrency] = useState<CurrencyCode>(clinicConfig.defaultCurrency);
  const [activeZoneId, setActiveZoneId] = useState<string>(clinicConfig.zones[2]?.id ?? "cheeks");
  const [techIndex, setTechIndex] = useState<number>(0);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [doctorOpen, setDoctorOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const meta = clinicConfig.regionMeta[region];
  const leadDoctor = clinicConfig.doctors[0] ?? null;
  const activeZone = useMemo(
    () => clinicConfig.zones.find((z) => z.id === activeZoneId) ?? clinicConfig.zones[0],
    [activeZoneId]
  );
  const activeTech = clinicConfig.technologies[techIndex] ?? clinicConfig.technologies[0];

  useEffect(() => {
    const initial = document.documentElement.getAttribute("data-theme");
    if (initial === "night" || initial === "day") setTheme(initial);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.from(".soft-reveal", {
        y: 18,
        opacity: 0,
        duration: 0.72,
        ease: "power3.out",
        stagger: 0.08,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: "#treatments", start: "top 85%", once: true }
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

  const stepTech = (dir: -1 | 1) => {
    const n = clinicConfig.technologies.length;
    setTechIndex((prev) => (prev + dir + n) % n);
  };

  const quickWaUrl = `https://wa.me/${meta.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${clinicConfig.clinicName} (${meta.cityCode}),\nI would like to book a private consultation regarding ${activeZone?.label ?? "skin care"}.`
  )}`;

  return (
    <div ref={rootRef} id="top">
      {/* 81px Translucent Editorial Header (pure wordmark, no monogram box) */}
      <header className="site-header">
        <div className="shell header-inner">
          <a href="#top" className="wordmark">
            {clinicConfig.clinicName}
          </a>

          <nav className="header-nav" aria-label="Primary navigation">
            <a href="#treatments">Treatments</a>
            <a href="#technology">Technology</a>
            <a href="#doctor">Doctor</a>
          </nav>

          <div className="header-actions">
            <label htmlFor="region-switcher" className="sr-only">
              Compliance region
            </label>
            <select
              id="region-switcher"
              className="pill-select"
              value={region}
              onChange={(e) => handleRegionChange(e.target.value as ComplianceRegion)}
            >
              <option value="KERALA">IN · KSMC</option>
              <option value="DHA_DUBAI">DXB · DHA</option>
              <option value="UK_ASA">UK · ASA</option>
            </select>

            <button
              type="button"
              className="pill-btn-soft"
              onClick={toggleTheme}
              aria-label={theme === "day" ? "Switch to Velvet Obsidian mode" : "Switch to Porcelain mode"}
              style={{ padding: "8px 12px" }}
            >
              {theme === "day" ? <Moon size={15} aria-hidden="true" /> : <Sun size={15} aria-hidden="true" />}
            </button>

            <button
              type="button"
              className="pill-btn desktop-only"
              style={{ minHeight: 40, padding: "8px 20px", fontSize: "0.82rem" }}
              onClick={() => setBookingOpen(true)}
            >
              Book Consultation
            </button>
          </div>
        </div>
      </header>

      <div className="compliance-ribbon" role="note">
        <div className="shell compliance-inner">
          <span>{meta.disclosureBanner}</span>
          <span className="desktop-only tabular" style={{ fontWeight: 500 }}>
            {meta.clinicAddress}
          </span>
        </div>
      </div>

      <main>
        {/* LYEV-Inspired Editorial Portrait Arch Hero */}
        <section className="shell hero-section">
          <div className="hero-stage">
            <div>
              <span className="eyebrow">{clinicConfig.tagline}</span>
              <h1 className="hero-title">
                {clinicConfig.heroTitleLead}
                <br />
                <em>{clinicConfig.heroTitleItalic}</em>
              </h1>
              <p className="hero-copy">{clinicConfig.heroSubline}</p>

              <div className="hero-cta-row">
                <button type="button" className="pill-btn" onClick={() => setBookingOpen(true)}>
                  <Calendar size={15} aria-hidden="true" />
                  <span>Book Consultation</span>
                </button>
                <a href="#treatments" className="text-link">
                  Explore treatments
                </a>
              </div>

              <div className="hero-trust-row">
                <span className="sage-pill">
                  <Star size={13} fill="currentColor" aria-hidden="true" />
                  <span className="tabular">{clinicConfig.ratingAggregate}</span>
                  <span>({clinicConfig.reviewCount})</span>
                </span>
                {leadDoctor && <span>Led by {leadDoctor.name}, MD</span>}
              </div>
            </div>

            <div className="arch-frame">
              <img
                src={assetPath(clinicConfig.heroImage)}
                alt={clinicConfig.heroImageAlt}
                width={960}
                height={1200}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="arch-img"
              />
            </div>
          </div>
        </section>

        {/* LYEV-Inspired Interactive 1-7 Facial & Smile Zone Explorer */}
        {activeZone && (
          <section id="treatments" className="section-block">
            <div className="shell">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16 }}>
                <div>
                  <span className="eyebrow">Interactive Consultation</span>
                  <h2 className="section-title">
                    What would you like to <em>highlight?</em>
                  </h2>
                </div>

                <div style={{ display: "flex", gap: 6 }} role="group" aria-label="Currency selector">
                  {clinicConfig.currencies.map((code) => (
                    <button
                      key={code}
                      type="button"
                      className="zone-chip"
                      aria-pressed={currency === code}
                      onClick={() => setCurrency(code)}
                      style={currency !== code ? { background: "var(--surface)" } : undefined}
                    >
                      {code}
                    </button>
                  ))}
                </div>
              </div>

              <div className="zone-layout soft-reveal">
                <div className="zone-map-card">
                  <svg
                    viewBox="0 0 300 320"
                    className="zone-svg"
                    role="img"
                    aria-label="Interactive facial and smile consultation zones 1 through 7"
                  >
                    <path
                      d="M150 28 C96 28 66 78 68 144 C70 210 104 268 150 280 C196 268 230 210 232 144 C234 78 204 28 150 28 Z"
                      fill="none"
                      stroke="currentColor"
                      strokeOpacity="0.28"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M104 126 Q118 118 132 126 M168 126 Q182 118 196 126"
                      fill="none"
                      stroke="currentColor"
                      strokeOpacity="0.26"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M150 128 L146 168 Q150 174 156 170"
                      fill="none"
                      stroke="currentColor"
                      strokeOpacity="0.22"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M128 204 Q150 216 172 204"
                      fill="none"
                      stroke="currentColor"
                      strokeOpacity="0.28"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                    {clinicConfig.zones.map((z) => {
                      const active = z.id === activeZone.id;
                      return (
                        <g
                          key={z.id}
                          style={{ cursor: "pointer" }}
                          onClick={() => setActiveZoneId(z.id)}
                          role="button"
                          tabIndex={0}
                          aria-label={`Zone ${z.number}: ${z.label}`}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setActiveZoneId(z.id);
                            }
                          }}
                        >
                          <circle
                            cx={z.pinX}
                            cy={z.pinY}
                            r={active ? 16 : 13}
                            fill={active ? "var(--accent)" : "var(--bg)"}
                            stroke="var(--accent)"
                            strokeWidth="1.5"
                          />
                          <text
                            x={z.pinX}
                            y={z.pinY + 4}
                            textAnchor="middle"
                            fontSize="12"
                            fontWeight="600"
                            fill={active ? "var(--accent-ink)" : "var(--ink)"}
                          >
                            {z.number}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                  <span style={{ fontSize: "0.82rem", color: "var(--muted)" }}>
                    Select a pin to preview recovery timing &amp; indicative fee.
                  </span>
                </div>

                <div className="zone-detail-card">
                  <div className="zone-chips" role="group" aria-label="Treatment zones">
                    {clinicConfig.zones.map((z) => (
                      <button
                        key={z.id}
                        type="button"
                        className="zone-chip"
                        aria-pressed={activeZone.id === z.id}
                        onClick={() => setActiveZoneId(z.id)}
                      >
                        {z.number}. {z.label}
                      </button>
                    ))}
                  </div>

                  <div>
                    <span className="sage-pill">{meta.label}</span>
                    <h3 className="display" style={{ fontSize: "clamp(1.9rem, 3vw, 2.6rem)", margin: "12px 0 8px" }}>
                      {activeZone.protocolName[region]}
                    </h3>
                    <p style={{ margin: 0, color: "var(--muted)", maxWidth: "54ch" }}>
                      {activeZone.summary[region]}
                    </p>
                  </div>

                  <div className="protocol-metrics tabular">
                    <div>
                      <span className="eyebrow" style={{ display: "block" }}>Sessions</span>
                      <strong>{activeZone.sessions}</strong>
                    </div>
                    <div>
                      <span className="eyebrow" style={{ display: "block" }}>Comfort</span>
                      <strong>{activeZone.comfort}</strong>
                    </div>
                    <div>
                      <span className="eyebrow" style={{ display: "block" }}>Indicative fee</span>
                      <strong>{activeZone.startingFee[currency]}</strong>
                    </div>
                  </div>

                  <div>
                    <span className="eyebrow" style={{ display: "block", marginBottom: 10 }}>
                      Expected Recovery Timeline
                    </span>
                    <div className="downtime-row">
                      {activeZone.downtime.map((d) => (
                        <div key={d.label} className="downtime-pill-card">
                          <strong style={{ fontSize: "0.82rem" }}>{d.label}</strong>
                          <span className="dot-bar" aria-label={`Recovery intensity ${d.intensity} of 3`}>
                            {[1, 2, 3].map((n) => (
                              <span key={n} className={`dot ${n <= d.intensity ? "on" : ""}`} />
                            ))}
                          </span>
                          <span style={{ fontSize: "0.78rem", color: "var(--muted)" }}>{d.note}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="hero-cta-row" style={{ marginTop: 4 }}>
                    <button type="button" className="pill-btn" onClick={() => setBookingOpen(true)}>
                      Book {activeZone.label}
                    </button>
                    <a href={quickWaUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                      Ask on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Aventura-Inspired Numbered Technology Carousel (01/04) */}
        {activeTech && (
          <section id="technology" className="section-block">
            <div className="shell">
              <span className="eyebrow">Clinical Technology</span>
              <h2 className="section-title">
                Registered instruments, <em>calm precision.</em>
              </h2>

              <div className="tech-card">
                <div className="tech-counter">
                  {activeTech.index} / 0{clinicConfig.technologies.length}
                </div>
                <div>
                  <span className="sage-pill">{activeTech.certification}</span>
                  <h3 className="display" style={{ fontSize: "clamp(1.7rem, 2.8vw, 2.4rem)", margin: "12px 0 8px" }}>
                    {activeTech.name}
                  </h3>
                  <p style={{ margin: "0 0 8px", color: "var(--muted)", maxWidth: "56ch" }}>
                    {activeTech.summary}
                  </p>
                  <strong style={{ fontSize: "0.9rem" }}>{activeTech.benefit}</strong>
                </div>
                <div className="tech-controls">
                  <button
                    type="button"
                    className="circle-btn"
                    onClick={() => stepTech(-1)}
                    aria-label="Previous technology"
                  >
                    <ArrowLeft size={18} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="circle-btn"
                    onClick={() => stepTech(1)}
                    aria-label="Next technology"
                  >
                    <ArrowRight size={18} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Arched Doctor Governance Card */}
        {leadDoctor && (
          <section id="doctor" className="section-block">
            <div className="shell">
              <span className="eyebrow">Medical Direction</span>
              <h2 className="section-title">
                Physician-led, <em>never hurried.</em>
              </h2>

              <div className="doctor-card">
                <div className="doctor-arch">
                  <img
                    src={assetPath(leadDoctor.portrait)}
                    alt={leadDoctor.name}
                    width={720}
                    height={960}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div>
                  <span className="sage-pill">
                    <ShieldCheck size={14} aria-hidden="true" />
                    <span>{leadDoctor.licenseByRegion[region]}</span>
                  </span>
                  <h3 className="display" style={{ fontSize: "clamp(2rem, 3.4vw, 2.9rem)", margin: "14px 0 6px" }}>
                    {leadDoctor.name}
                  </h3>
                  <p style={{ margin: "0 0 14px", color: "var(--muted)" }}>
                    {leadDoctor.role} · {leadDoctor.experienceYears}
                  </p>
                  <p style={{ margin: "0 0 22px", maxWidth: "54ch", fontSize: "1rem", lineHeight: 1.7 }}>
                    {leadDoctor.philosophy}
                  </p>
                  <div className="hero-cta-row" style={{ marginTop: 0 }}>
                    <button type="button" className="pill-btn" onClick={() => setBookingOpen(true)}>
                      Consult with {leadDoctor.name}
                    </button>
                    <button type="button" className="text-link" style={{ background: "none", borderTop: 0, borderLeft: 0, borderRight: 0 }} onClick={() => setDoctorOpen(true)}>
                      View full credentials
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Patient Reflections */}
        <section id="reviews" className="section-block">
          <div className="shell">
            <span className="eyebrow">Patient Reflections · {clinicConfig.ratingAggregate} / 5.0</span>
            <h2 className="section-title">
              Rested results, <em>honest guidance.</em>
            </h2>
            <div className="reviews-grid">
              {clinicConfig.reviews.map((r) => (
                <article key={r.id} className="review-card">
                  <p style={{ margin: 0, fontSize: "1rem", lineHeight: 1.7 }}>
                    &ldquo;{r.quote}&rdquo;
                  </p>
                  <div style={{ borderTop: "1px solid var(--line)", paddingTop: 14 }}>
                    <strong style={{ display: "block", fontSize: "0.92rem" }}>{r.author}</strong>
                    <span style={{ fontSize: "0.82rem", color: "var(--muted)" }}>
                      {r.location} · {r.treatment}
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
            <span className="wordmark" style={{ fontSize: "1.2rem", display: "block" }}>
              {clinicConfig.clinicName}
            </span>
            <span style={{ fontSize: "0.84rem", color: "var(--muted)" }}>
              {meta.clinicAddress} · {meta.phoneDisplay} · {meta.email}
            </span>
          </div>
          <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
            <a href={quickWaUrl} target="_blank" rel="noopener noreferrer" className="text-link">
              WhatsApp Concierge
            </a>
            <button type="button" className="pill-btn" onClick={() => setBookingOpen(true)}>
              Book Consultation
            </button>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Pill Bar */}
      <div className="mobile-sticky-bar" aria-label="Quick mobile booking">
        <a href={quickWaUrl} target="_blank" rel="noopener noreferrer" className="pill-btn-soft" style={{ width: "100%" }}>
          <MessageCircle size={15} aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <button type="button" className="pill-btn" style={{ width: "100%" }} onClick={() => setBookingOpen(true)}>
          <Calendar size={15} aria-hidden="true" />
          <span>Book Slot</span>
        </button>
      </div>

      <BookingDrawer
        open={bookingOpen}
        region={region}
        currency={currency}
        defaultConcern={activeZone?.label ?? "Pigmentation & Glow"}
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
