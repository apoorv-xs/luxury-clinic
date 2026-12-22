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
      aria-labelledby="doctor-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="drawer-panel">
        <div className="drawer-topbar">
          <span className="mono">Clinical Governance</span>
          <button ref={closeRef} type="button" className="icon-btn" onClick={onClose}>
            <X size={14} aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>

        <div className="drawer-body">
          <img
            src={assetPath(doctor.portrait)}
            alt={doctor.name}
            width={720}
            height={960}
            style={{ width: 168, height: 224, objectFit: "cover", border: "1px solid var(--hairline)" }}
          />
          <div>
            <h2 id="doctor-drawer-title" className="display" style={{ fontSize: "2rem", margin: 0 }}>
              {doctor.name}
            </h2>
            <p style={{ margin: "6px 0 0", color: "var(--muted)" }}>{doctor.role}</p>
            <p className="mono" style={{ margin: "10px 0 0", color: "var(--accent)" }}>
              {doctor.licenseByRegion[region]}
            </p>
          </div>

          <p style={{ margin: 0, lineHeight: 1.7 }}>{doctor.philosophy}</p>

          <div style={{ borderTop: "1px solid var(--hairline)", paddingTop: 16 }}>
            <span className="mono" style={{ color: "var(--muted)" }}>Training &amp; Fellowships</span>
            <ul style={{ margin: "10px 0 0", paddingLeft: 18, lineHeight: 1.75 }}>
              {doctor.fellowships.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>

          <button type="button" className="btn-primary" onClick={onBook}>
            Book with {doctor.name}
          </button>
        </div>
      </div>
    </div>
  );
}
