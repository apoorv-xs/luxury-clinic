export type ComplianceRegion = "KERALA" | "DHA_DUBAI" | "UK_ASA";
export type CurrencyCode = "INR" | "AED" | "GBP";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export function assetPath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}

export interface DoctorProfile {
  id: string;
  name: string;
  role: string;
  credentials: string;
  experienceYears: string;
  languages: string;
  licenseByRegion: Record<ComplianceRegion, string>;
  philosophy: string;
  fellowships: string[];
  portrait: string;
}

export interface DowntimeStage {
  label: string;
  note: string;
  intensity: 0 | 1 | 2 | 3;
}

export interface ConcernProtocol {
  id: string;
  label: string;
  protocolName: Record<ComplianceRegion, string>;
  summary: Record<ComplianceRegion, string>;
  sessions: string;
  painLevel: string;
  devicePartner: Record<ComplianceRegion, string>;
  startingFee: Record<CurrencyCode, string>;
  downtime: DowntimeStage[];
  showBeforeAfter: boolean;
  beforeAfterCaption: Record<ComplianceRegion, string>;
}

export interface ReviewItem {
  id: string;
  author: string;
  location: string;
  treatment: string;
  quote: string;
}

export interface JourneyStep {
  step: string;
  title: string;
  detail: string;
}

export interface ClinicConfig {
  clinicName: string;
  monogram: string;
  tagline: string;
  themeStorageKey: string;
  heroHeadline: string;
  heroSubline: string;
  heroImage: string;
  heroImageNight: string;
  heroImageAlt: string;
  treatmentImage: string;
  treatmentImageAlt: string;
  ratingAggregate: string;
  reviewCount: string;
  defaultRegion: ComplianceRegion;
  defaultCurrency: CurrencyCode;
  currencies: CurrencyCode[];
  regionMeta: Record<
    ComplianceRegion,
    {
      label: string;
      shortLabel: string;
      cityCode: string;
      timeZone: string;
      timeZoneLabel: string;
      defaultCurrency: CurrencyCode;
      clinicAddress: string;
      whatsappNumber: string;
      phoneDisplay: string;
      email: string;
      disclosureBanner: string;
      allowBeforeAfter: boolean;
    }
  >;
  devicePartners: string[];
  doctors: DoctorProfile[];
  concerns: ConcernProtocol[];
  journey: JourneyStep[];
  reviews: ReviewItem[];
}

export const clinicConfig: ClinicConfig = {
  clinicName: "Malabar Aesthetic",
  monogram: "MA",
  tagline: "Dermatology, Skin & Dental Studio",
  themeStorageKey: "luxury_clinic_theme",
  heroHeadline: "Measured clinical care for skin, hair, and natural smile design.",
  heroSubline:
    "Physician-led dermatology, regenerative skin protocols, and conservative restorative dentistry delivered in calm, private suites.",
  heroImage: "/images/clinic-hero.webp",
  heroImageNight: "/images/clinic-hero-night.webp",
  heroImageAlt: "Warm alabaster and travertine luxury dermatology clinic reception sanctuary",
  treatmentImage: "/images/clinic-treatment.webp",
  treatmentImageAlt: "Private consultation suite with boucle chair and natural linen light",
  ratingAggregate: "4.9",
  reviewCount: "312 verified Google reviews",
  defaultRegion: "KERALA",
  defaultCurrency: "INR",
  currencies: ["INR", "AED", "GBP"],
  regionMeta: {
    KERALA: {
      label: "Kerala (NMC / KSMC)",
      shortLabel: "IN",
      cityCode: "TRV",
      timeZone: "Asia/Kolkata",
      timeZoneLabel: "IST",
      defaultCurrency: "INR",
      clinicAddress: "Kuravankonam, Trivandrum, Kerala",
      whatsappNumber: "917012945209",
      phoneDisplay: "+91 70129 45209",
      email: "care@malabaraesthetic.com",
      disclosureBanner:
        "All clinical plans are prescribed after an in-person consultation. Individual outcomes vary with skin type, medical history, and adherence.",
      allowBeforeAfter: true
    },
    DHA_DUBAI: {
      label: "Dubai (DHA Licensed)",
      shortLabel: "DXB",
      cityCode: "DXB",
      timeZone: "Asia/Dubai",
      timeZoneLabel: "GST",
      defaultCurrency: "AED",
      clinicAddress: "Jumeirah 2, Dubai, UAE",
      whatsappNumber: "917012945209",
      phoneDisplay: "+971 4 555 0192",
      email: "dubai@malabaraesthetic.com",
      disclosureBanner:
        "DHA-licensed practice. Before and after images are unedited, captured under standardized lighting with signed written patient consent.",
      allowBeforeAfter: true
    },
    UK_ASA: {
      label: "London (ASA / CAP 12.12)",
      shortLabel: "UK",
      cityCode: "LON",
      timeZone: "Europe/London",
      timeZoneLabel: "GMT",
      defaultCurrency: "GBP",
      clinicAddress: "Marylebone, London W1G",
      whatsappNumber: "917012945209",
      phoneDisplay: "+44 20 7946 0192",
      email: "london@malabaraesthetic.com",
      disclosureBanner:
        "UK ASA & CAP Rule 12.12 compliant view: prescription-only treatments are never advertised publicly and are discussed solely during medical consultation.",
      allowBeforeAfter: false
    }
  },
  devicePartners: [
    "FDA-Cleared Fractional Laser",
    "CE-Marked RF Microneedling",
    "Digital Smile Scan (3Shape)",
    "Dermoscopy & Skin Imaging"
  ],
  doctors: [
    {
      id: "dr-meera-nair",
      name: "Dr. Meera Nair",
      role: "Medical Director & Consultant Dermatologist",
      credentials: "MBBS, MD (Dermatology), Fellow in Aesthetic Medicine",
      experienceYears: "12 years practice",
      languages: "English, Malayalam, Hindi",
      licenseByRegion: {
        KERALA: "KSMC Reg. 54821 · NMC Verified",
        DHA_DUBAI: "DHA License: Specialist Dermatologist · DHA-P-0094821",
        UK_ASA: "GMC Ref. 7491028 · Consultation-Led Practice"
      },
      philosophy:
        "I prioritize barrier health and gradual, natural correction over aggressive single-session procedures. Every protocol starts with dermoscopic imaging and an honest discussion of downtime.",
      fellowships: [
        "MD Dermatology, Venereology & Leprosy",
        "Clinical Fellowship, Laser & Pigmentary Disorders",
        "Member, International Society of Dermatology"
      ],
      portrait: "/images/clinic-doctor.webp"
    }
  ],
  concerns: [
    {
      id: "pigmentation",
      label: "Pigmentation & Glow",
      protocolName: {
        KERALA: "Laser Toning & Tranexamic Barrier Protocol",
        DHA_DUBAI: "Pigment Clarity & Barrier Calibration",
        UK_ASA: "Clinical Pigment & Tone Consultation"
      },
      summary: {
        KERALA:
          "Staged low-fluence Q-switched laser paired with barrier-repair serums designed for Indian and Mediterranean skin phototypes (Fitzpatrick III to V).",
        DHA_DUBAI:
          "Calibrated pigment reduction under DHA clinical protocol, balancing UV-exposure recovery with gentle brightening peels and LED phototherapy.",
        UK_ASA:
          "Medical skin assessment using digital imaging to map sun damage and uneven tone, followed by a tailored non-prescription light or topical plan."
      },
      sessions: "4 to 6 sessions",
      painLevel: "Mild warmth (1/3)",
      devicePartner: {
        KERALA: "FDA-Cleared Q-Switched Nd:YAG",
        DHA_DUBAI: "DHA-Registered Dual-Wavelength Laser",
        UK_ASA: "CE-Marked Optical Imaging & LED"
      },
      startingFee: {
        INR: "From ₹6,500",
        AED: "From AED 850",
        GBP: "From £240"
      },
      downtime: [
        { label: "Day 0", note: "Mild pinkness, 2 hours", intensity: 1 },
        { label: "Days 1-3", note: "SPF & gentle cleanser", intensity: 0 },
        { label: "Days 4-7", note: "Even, rested tone", intensity: 0 },
        { label: "Result", note: "Clearer after session 3", intensity: 0 }
      ],
      showBeforeAfter: true,
      beforeAfterCaption: {
        KERALA: "Unedited clinical texture comparison under standardized diffused light after 3 sessions. Individual results vary.",
        DHA_DUBAI: "Actual patient documentation (written consent on file). Standardized lighting, zero smoothing filters.",
        UK_ASA: "Consultation-led assessment preview."
      }
    },
    {
      id: "lifting",
      label: "Lifting & Texture",
      protocolName: {
        KERALA: "RF Microneedling & Collagen Remodeling",
        DHA_DUBAI: "Structural Skin Tightening Protocol",
        UK_ASA: "Non-Surgical Texture & Firmness Assessment"
      },
      summary: {
        KERALA:
          "Controlled dermal heat stimulates natural collagen remodeling along the jawline, lower face, and under-eye region with minimal surface disruption.",
        DHA_DUBAI:
          "Layered radiofrequency and ultrasound energy plans tailored to skin laxity, density, and busy travel calendars.",
        UK_ASA:
          "One-to-one consultation covering non-prescription energy-based skin conditioning, timeline expectations, and aftercare."
      },
      sessions: "3 sessions",
      painLevel: "Numbing cream (2/3)",
      devicePartner: {
        KERALA: "CE-Marked Fractional RF System",
        DHA_DUBAI: "DHA-Registered RF & Ultrasound",
        UK_ASA: "CE-Marked Radiofrequency Platform"
      },
      startingFee: {
        INR: "From ₹14,000",
        AED: "From AED 1,850",
        GBP: "From £480"
      },
      downtime: [
        { label: "Day 0", note: "Warm flush, no makeup", intensity: 2 },
        { label: "Days 1-3", note: "Light dryness, soothing balm", intensity: 1 },
        { label: "Days 4-7", note: "Return to normal routine", intensity: 0 },
        { label: "Result", note: "Progressive over 8 weeks", intensity: 0 }
      ],
      showBeforeAfter: true,
      beforeAfterCaption: {
        KERALA: "Unedited clinical follow-up captured 8 weeks post-protocol under matched lighting. Results vary.",
        DHA_DUBAI: "Written consent verified. Standardized studio backdrop, zero retouching.",
        UK_ASA: "Consultation-led assessment preview."
      }
    },
    {
      id: "acne",
      label: "Acne & Scarring",
      protocolName: {
        KERALA: "Active Control & Subcision Resurfacing",
        DHA_DUBAI: "Comprehensive Acne Recovery Pathway",
        UK_ASA: "Dermatologist Acne & Scar Consultation"
      },
      summary: {
        KERALA:
          "Combines calming medical-grade exfoliation with targeted scar remodeling so active inflammation settles before resurfacing begins.",
        DHA_DUBAI:
          "Staged dermatology plan addressing oil regulation, post-inflammatory marks, and textural unevenness across desert humidity shifts.",
        UK_ASA:
          "Diagnostic skin review identifying triggers, barrier status, and evidence-led management pathways discussed strictly in clinic."
      },
      sessions: "4 to 6 sessions",
      painLevel: "Manageable (2/3)",
      devicePartner: {
        KERALA: "Fractional Resurfacing & LED",
        DHA_DUBAI: "DHA-Registered Laser & Dermoscopy",
        UK_ASA: "CE-Marked Diagnostic Imaging"
      },
      startingFee: {
        INR: "From ₹8,000",
        AED: "From AED 1,100",
        GBP: "From £290"
      },
      downtime: [
        { label: "Day 0", note: "Localized redness", intensity: 2 },
        { label: "Days 1-3", note: "Mild flaking, strict SPF", intensity: 2 },
        { label: "Days 4-7", note: "Calm surface recovery", intensity: 1 },
        { label: "Result", note: "Refined texture by week 6", intensity: 0 }
      ],
      showBeforeAfter: true,
      beforeAfterCaption: {
        KERALA: "Captured at baseline and 12 weeks under identical lighting. Individual response varies.",
        DHA_DUBAI: "Consented patient case under DHA clinical documentation guidelines.",
        UK_ASA: "Consultation-led assessment preview."
      }
    },
    {
      id: "hair",
      label: "Hair Restoration",
      protocolName: {
        KERALA: "Trichoscopy & Follicular Growth Support",
        DHA_DUBAI: "Scalp Vitality & Density Program",
        UK_ASA: "Medical Scalp & Hair Density Review"
      },
      summary: {
        KERALA:
          "Begins with digital trichoscopy and blood-panel review to address nutritional, hormonal, and scalp-inflammation drivers alongside regenerative support.",
        DHA_DUBAI:
          "Structured density support for hard-water stress and shedding, tracked quarterly with magnified follicular counts.",
        UK_ASA:
          "Physician consultation diagnosing shedding patterns and reviewing appropriate non-advertised clinical options privately."
      },
      sessions: "4 to 6 sessions",
      painLevel: "Low discomfort (1/3)",
      devicePartner: {
        KERALA: "Digital Trichoscopy & LLLT",
        DHA_DUBAI: "Standardized Follicular Imaging",
        UK_ASA: "CE-Marked Scalp Diagnostics"
      },
      startingFee: {
        INR: "From ₹7,500",
        AED: "From AED 950",
        GBP: "From £260"
      },
      downtime: [
        { label: "Day 0", note: "Wash gently next morning", intensity: 1 },
        { label: "Days 1-3", note: "Zero social downtime", intensity: 0 },
        { label: "Days 4-7", note: "Normal hair routine", intensity: 0 },
        { label: "Result", note: "Visible density at 12 weeks", intensity: 0 }
      ],
      showBeforeAfter: false,
      beforeAfterCaption: {
        KERALA: "Progress measured via standardized trichoscopy scans at 12-week intervals.",
        DHA_DUBAI: "Progress measured via standardized trichoscopy scans at 12-week intervals.",
        UK_ASA: "Progress discussed during private follow-up review."
      }
    },
    {
      id: "smile",
      label: "Smile Aesthetics",
      protocolName: {
        KERALA: "Digital Smile Preview & Micro-Veneers",
        DHA_DUBAI: "Conservative Prosthodontic Smile Design",
        UK_ASA: "Digital Smile Assessment & Whitening"
      },
      summary: {
        KERALA:
          "Enamel-preserving ceramic veneers, clear aligners, and custom shade matching previewed digitally before any tooth preparation begins.",
        DHA_DUBAI:
          "Biocompatible ceramic restorations planned to harmonize with facial proportions and natural light translucency.",
        UK_ASA:
          "GDC-aligned consultation offering 3D optical smile scanning, bite analysis, and conservative cosmetic options."
      },
      sessions: "2 to 3 visits",
      painLevel: "Minimal (1/3)",
      devicePartner: {
        KERALA: "3Shape Intraoral Digital Scan",
        DHA_DUBAI: "CAD/CAM Ceramic Lab & Scan",
        UK_ASA: "3Shape Digital Impression"
      },
      startingFee: {
        INR: "From ₹18,000",
        AED: "From AED 2,400",
        GBP: "From £550"
      },
      downtime: [
        { label: "Day 0", note: "Scan & digital mock-up", intensity: 0 },
        { label: "Days 1-3", note: "Trial smile review", intensity: 0 },
        { label: "Days 4-7", note: "Final ceramic bonding", intensity: 1 },
        { label: "Result", note: "Immediate natural finish", intensity: 0 }
      ],
      showBeforeAfter: false,
      beforeAfterCaption: {
        KERALA: "Digital mock-up reviewed together before any enamel work.",
        DHA_DUBAI: "Digital mock-up reviewed together before any enamel work.",
        UK_ASA: "Discussed privately during dental assessment."
      }
    }
  ],
  journey: [
    {
      step: "01",
      title: "Private assessment",
      detail: "A 30-minute consultation with dermoscopic or digital smile imaging so recommendations match your real anatomy."
    },
    {
      step: "02",
      title: "Written care plan",
      detail: "Clear session spacing, expected downtime days, realistic outcomes, and itemized fees before you commit."
    },
    {
      step: "03",
      title: "Measured treatment",
      detail: "Performed inside unhurried private suites by licensed specialists using calibrated, registered devices."
    },
    {
      step: "04",
      title: "Follow-up & aftercare",
      detail: "Direct WhatsApp coordinator check-ins on Days 1 and 7 with discreet reminders and review scheduling."
    }
  ],
  reviews: [
    {
      id: "rev-1",
      author: "Ananya R.",
      location: "Trivandrum",
      treatment: "Pigmentation & Glow",
      quote: "No pushy package sales. Dr. Nair explained what would actually fade slowly over four months and gave me a simple routine that worked."
    },
    {
      id: "rev-2",
      author: "Nadia K.",
      location: "Dubai",
      treatment: "Lifting & Texture",
      quote: "The suite feels like a quiet gallery rather than a clinic. My skin looked rested within a week and no one could tell I had anything done."
    },
    {
      id: "rev-3",
      author: "Priya S.",
      location: "Kochi",
      treatment: "Smile Aesthetics",
      quote: "Previewing the digital smile mock-up before committing made all the difference. Natural translucency, never overly white."
    }
  ]
};
