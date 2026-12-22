"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { assetPath, type ComplianceRegion, type DoctorProfile } from "@/config/site.config";

interface DoctorBioDrawerProps {
  doctor: DoctorProfile | null;
  region: ComplianceRegion;
  onClose: () => void;
  onBook: () => void;
}

export function DoctorBioDrawer({ doctor, region, onClose, onBook }: DoctorBioDrawerProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!doctor) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const raf = window.requestAnimationFrame(() => closeRef.current?.focus());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.cancelAnimationFrame(raf);
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [doctor, onClose]);

  if (!doctor) return null;

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="doc-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="drawer-panel">
        <div className="drawer-head">
          <span className="eyebrow">Clinical Leadership</span>
          <button ref={closeRef} type="button" className="pill-btn-soft" onClick={onClose}>
            <X size={14} aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>

        <div className="doctor-arch" style={{ maxWidth: 200 }}>
          <img src={assetPath(doctor.portrait)} alt={doctor.name} width={720} height={960} />
        </div>

        <div>
          <h2 id="doc-title" className="display" style={{ fontSize: "2.2rem", margin: 0 }}>
            {doctor.name}
          </h2>
          <p style={{ margin: "4px 0 10px", color: "var(--muted)" }}>{doctor.role}</p>
          <span className="sage-pill">{doctor.licenseByRegion[region]}</span>
        </div>

        <p style={{ margin: 0, lineHeight: 1.7 }}>{doctor.philosophy}</p>

        <div style={{ borderTop: "1px solid var(--line)", paddingTop: 18 }}>
          <span className="eyebrow">Training &amp; Fellowships</span>
          <ul style={{ margin: "10px 0 0", paddingLeft: 18, lineHeight: 1.75 }}>
            {doctor.fellowships.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>

        <button type="button" className="pill-btn" onClick={onBook}>
          Book with {doctor.name}
        </button>
      </div>
    </div>
  );
}
