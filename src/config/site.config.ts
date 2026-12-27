export type ComplianceRegion = "KERALA" | "DHA_DUBAI" | "UK_ASA";
export type CurrencyCode = "INR" | "AED" | "GBP";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "/luxury-clinic";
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

export interface ZoneProtocol {
  id: string;
  number: string;
  label: string;
  pinX: number;
  pinY: number;
  protocolName: Record<ComplianceRegion, string>;
  summary: Record<ComplianceRegion, string>;
  sessions: string;
  comfort: string;
  startingFee: Record<CurrencyCode, string>;
  downtime: DowntimeStage[];
}

export interface TechnologySlide {
  index: string;
  name: string;
  certification: string;
  summary: string;
  benefit: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  location: string;
  treatment: string;
  quote: string;
}

export interface ClinicConfig {
  clinicName: string;
  tagline: string;
  themeStorageKey: string;
  heroTitleLead: string;
  heroTitleItalic: string;
  heroSubline: string;
  heroImage: string;
  heroImageAlt: string;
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
      allowClinicalPreview: boolean;
    }
  >;
  doctors: DoctorProfile[];
  zones: ZoneProtocol[];
  technologies: TechnologySlide[];
  reviews: ReviewItem[];
}

export const clinicConfig: ClinicConfig = {
  clinicName: "Malabar Aesthetic",
  tagline: "Dermatology, Skin & Smile Studio",
  themeStorageKey: "luxury_clinic_theme",
  heroTitleLead: "Thoughtful care,",
  heroTitleItalic: "naturally yours.",
  heroSubline:
    "Physician-led dermatology, regenerative skin protocols, and conservative smile design in calm, private suites.",
  heroImage: "/images/clinic-hero-portrait.webp",
  heroImageAlt: "Calm editorial portrait representing natural skin health in soft porcelain daylight",
  ratingAggregate: "4.9",
  reviewCount: "312 verified Google reviews",
  defaultRegion: "KERALA",
  defaultCurrency: "INR",
  currencies: ["INR", "AED", "GBP"],
  regionMeta: {
    KERALA: {
      label: "Kerala (NMC / KSMC)",
      shortLabel: "IN · KSMC",
      cityCode: "TRV",
      timeZone: "Asia/Kolkata",
      timeZoneLabel: "IST",
      defaultCurrency: "INR",
      clinicAddress: "Kuravankonam, Trivandrum",
      whatsappNumber: "917012945209",
      phoneDisplay: "+91 70129 45209",
      email: "care@malabaraesthetic.com",
      disclosureBanner:
        "Every plan follows an in-person medical assessment. Outcomes vary with individual skin type and adherence.",
      allowClinicalPreview: true
    },
    DHA_DUBAI: {
      label: "Dubai (DHA Licensed)",
      shortLabel: "DXB · DHA",
      cityCode: "DXB",
      timeZone: "Asia/Dubai",
      timeZoneLabel: "GST",
      defaultCurrency: "AED",
      clinicAddress: "Jumeirah 2, Dubai",
      whatsappNumber: "917012945209",
      phoneDisplay: "+971 4 555 0192",
      email: "dubai@malabaraesthetic.com",
      disclosureBanner:
        "DHA-licensed practice. Clinical documentation is unedited and shared solely with signed patient consent.",
      allowClinicalPreview: true
    },
    UK_ASA: {
      label: "London (ASA / CAP 12.12)",
      shortLabel: "UK · ASA",
      cityCode: "LON",
      timeZone: "Europe/London",
      timeZoneLabel: "GMT",
      defaultCurrency: "GBP",
      clinicAddress: "Marylebone, London W1G",
      whatsappNumber: "917012945209",
      phoneDisplay: "+44 20 7946 0192",
      email: "london@malabaraesthetic.com",
      disclosureBanner:
        "UK ASA & CAP Rule 12.12 compliant view: prescription-only treatments are discussed solely during medical consultation.",
      allowClinicalPreview: false
    }
  },
  doctors: [
    {
      id: "dr-meera-nair",
      name: "Dr. Meera Nair",
      role: "Medical Director & Consultant Dermatologist",
      credentials: "MBBS, MD (Dermatology), Fellow in Aesthetic Medicine",
      experienceYears: "12 years in practice",
      languages: "English, Malayalam, Hindi",
      licenseByRegion: {
        KERALA: "KSMC Reg. 54821 · NMC Verified",
        DHA_DUBAI: "DHA Specialist Dermatologist · DHA-P-0094821",
        UK_ASA: "GMC Ref. 7491028 · Consultation-Led Practice"
      },
      philosophy:
        "I favor barrier integrity and gradual, rested results over aggressive single-session trends. Every visit begins with digital skin imaging and a clear recovery timeline.",
      fellowships: [
        "MD Dermatology, Venereology & Leprosy",
        "Clinical Fellowship, Laser & Pigmentary Disorders",
        "Member, International Society of Dermatology"
      ],
      portrait: "/images/clinic-doctor-portrait.webp"
    }
  ],
  zones: [
    {
      id: "forehead",
      number: "1",
      label: "Forehead & Expression",
      pinX: 150,
      pinY: 74,
      protocolName: {
        KERALA: "Soft Expression & Tone Calibration",
        DHA_DUBAI: "Upper-Face Harmony Consultation",
        UK_ASA: "Upper-Face Skin & Expression Review"
      },
      summary: {
        KERALA: "Tailored barrier support and gentle resurfacing designed to soften fatigue while preserving natural movement.",
        DHA_DUBAI: "Calibrated non-surgical review balancing UV stress, hydration, and calm upper-face smoothness.",
        UK_ASA: "Private medical consultation exploring non-prescription skin conditioning and expression-line care."
      },
      sessions: "2 to 4 sessions",
      comfort: "Low discomfort",
      startingFee: { INR: "From ₹7,500", AED: "From AED 950", GBP: "From £260" },
      downtime: [
        { label: "Day 0", note: "Calm pinkness", intensity: 1 },
        { label: "Days 1-3", note: "SPF & balm", intensity: 0 },
        { label: "Days 4-7", note: "Normal routine", intensity: 0 },
        { label: "Week 8", note: "Rested finish", intensity: 0 }
      ]
    },
    {
      id: "undereye",
      number: "2",
      label: "Under-Eye Brightening",
      pinX: 112,
      pinY: 118,
      protocolName: {
        KERALA: "Periorbital Pigment & Hydration Care",
        DHA_DUBAI: "Tear-Trough Vitality Protocol",
        UK_ASA: "Periorbital Assessment & Brightening"
      },
      summary: {
        KERALA: "Delicate brightening peels and gentle light protocols calibrated for thin under-eye skin and pigmentation.",
        DHA_DUBAI: "Multi-session cellular hydration addressing dark shadows and fatigue from frequent travel.",
        UK_ASA: "Medical assessment of skin thickness, circulation, and targeted eye-contour care."
      },
      sessions: "3 to 4 sessions",
      comfort: "Very gentle",
      startingFee: { INR: "From ₹6,000", AED: "From AED 780", GBP: "From £220" },
      downtime: [
        { label: "Day 0", note: "Mild warmth", intensity: 1 },
        { label: "Days 1-3", note: "Hydrating gel", intensity: 0 },
        { label: "Days 4-7", note: "Brighter tone", intensity: 0 },
        { label: "Week 8", note: "Sustained clarity", intensity: 0 }
      ]
    },
    {
      id: "cheeks",
      number: "3",
      label: "Pigmentation & Glow",
      pinX: 196,
      pinY: 152,
      protocolName: {
        KERALA: "Laser Toning & Barrier Radiance",
        DHA_DUBAI: "Pigment Clarity & UV Recovery",
        UK_ASA: "Clinical Tone & Radiance Consultation"
      },
      summary: {
        KERALA: "Low-fluence Q-switched laser paired with barrier serums tuned for Fitzpatrick III to V skin phototypes.",
        DHA_DUBAI: "Controlled pigment lightening and antioxidant repair suited to high-UV desert climates.",
        UK_ASA: "Digital imaging maps sun damage before building a personalized non-prescription radiance plan."
      },
      sessions: "4 to 6 sessions",
      comfort: "Mild warmth",
      startingFee: { INR: "From ₹6,500", AED: "From AED 850", GBP: "From £240" },
      downtime: [
        { label: "Day 0", note: "Light flush, 2h", intensity: 1 },
        { label: "Days 1-3", note: "Gentle cleanser", intensity: 0 },
        { label: "Days 4-7", note: "Even tone, normal routine", intensity: 0 },
        { label: "Week 8", note: "Clearer complexion", intensity: 0 }
      ]
    },
    {
      id: "texture",
      number: "4",
      label: "Acne & Texture",
      pinX: 104,
      pinY: 174,
      protocolName: {
        KERALA: "Active Control & Scar Remodeling",
        DHA_DUBAI: "Comprehensive Acne Recovery Pathway",
        UK_ASA: "Dermatologist Texture & Blemish Review"
      },
      summary: {
        KERALA: "Calms active inflammation first, then gradually refines post-acne texture with controlled resurfacing.",
        DHA_DUBAI: "Targeted plan for oil balance, humidity-induced breakouts, and smooth surface renewal.",
        UK_ASA: "Diagnostic review identifying triggers and evidence-led skin health pathways."
      },
      sessions: "4 to 6 sessions",
      comfort: "Numbing cream",
      startingFee: { INR: "From ₹8,000", AED: "From AED 1,100", GBP: "From £290" },
      downtime: [
        { label: "Day 0", note: "Localized redness", intensity: 2 },
        { label: "Days 1-3", note: "Light flaking", intensity: 2 },
        { label: "Days 4-7", note: "Calm surface", intensity: 1 },
        { label: "Week 8", note: "Refined texture", intensity: 0 }
      ]
    },
    {
      id: "smile",
      number: "5",
      label: "Smile Aesthetics",
      pinX: 150,
      pinY: 196,
      protocolName: {
        KERALA: "Digital Smile Preview & Micro-Veneers",
        DHA_DUBAI: "Conservative Ceramic Smile Design",
        UK_ASA: "3D Smile Assessment & Whitening"
      },
      summary: {
        KERALA: "Enamel-preserving ceramic veneers and natural shade matching previewed digitally before any tooth preparation.",
        DHA_DUBAI: "Biocompatible restorations balanced for facial proportions and natural translucency.",
        UK_ASA: "Optical 3D smile scanning, bite analysis, and conservative cosmetic dental guidance."
      },
      sessions: "2 to 3 visits",
      comfort: "Minimal",
      startingFee: { INR: "From ₹18,000", AED: "From AED 2,400", GBP: "From £550" },
      downtime: [
        { label: "Day 0", note: "3D optical scan", intensity: 0 },
        { label: "Days 1-3", note: "Trial mock-up", intensity: 0 },
        { label: "Days 4-7", note: "Final bonding", intensity: 1 },
        { label: "Week 8", note: "Natural finish", intensity: 0 }
      ]
    },
    {
      id: "jawline",
      number: "6",
      label: "Jawline & Firmness",
      pinX: 184,
      pinY: 222,
      protocolName: {
        KERALA: "RF Microneedling & Collagen Lift",
        DHA_DUBAI: "Structural Skin Tightening Program",
        UK_ASA: "Non-Surgical Firmness Consultation"
      },
      summary: {
        KERALA: "Dermal radiofrequency heat supports natural collagen remodeling along the lower face with brief recovery.",
        DHA_DUBAI: "Layered ultrasound and RF conditioning tailored to travel schedules and skin density.",
        UK_ASA: "One-to-one consultation outlining non-surgical skin conditioning and realistic pacing."
      },
      sessions: "3 sessions",
      comfort: "Numbing cream",
      startingFee: { INR: "From ₹14,000", AED: "From AED 1,850", GBP: "From £480" },
      downtime: [
        { label: "Day 0", note: "Warm flush", intensity: 2 },
        { label: "Days 1-3", note: "Soothing balm", intensity: 1 },
        { label: "Days 4-7", note: "Normal makeup", intensity: 0 },
        { label: "Week 8", note: "Gradual firmness", intensity: 0 }
      ]
    },
    {
      id: "scalp",
      number: "7",
      label: "Hair & Scalp Density",
      pinX: 150,
      pinY: 36,
      protocolName: {
        KERALA: "Trichoscopy & Follicular Support",
        DHA_DUBAI: "Scalp Vitality & Density Program",
        UK_ASA: "Medical Scalp & Density Review"
      },
      summary: {
        KERALA: "Digital trichoscopy paired with nutritional review addresses shedding drivers and supports long-term density.",
        DHA_DUBAI: "Structured care countering hard-water stress with quarterly magnified follicular tracking.",
        UK_ASA: "Physician-led scalp evaluation discussing private, evidence-led management pathways."
      },
      sessions: "4 to 6 sessions",
      comfort: "Low discomfort",
      startingFee: { INR: "From ₹7,500", AED: "From AED 950", GBP: "From £260" },
      downtime: [
        { label: "Day 0", note: "Wash next morning", intensity: 1 },
        { label: "Days 1-3", note: "Zero downtime", intensity: 0 },
        { label: "Days 4-7", note: "Normal routine", intensity: 0 },
        { label: "Week 8", note: "Early density", intensity: 0 }
      ]
    }
  ],
  technologies: [
    {
      index: "01",
      name: "Q-Switched Dual-Wavelength Laser",
      certification: "FDA-Cleared",
      summary:
        "Delivers short optical pulses tuned specifically for melanin clearance without overheating surrounding skin in warmer phototypes.",
      benefit: "Uniform tone refinement with minimal social downtime."
    },
    {
      index: "02",
      name: "Fractional RF Microneedling",
      certification: "CE-Marked",
      summary:
        "Places controlled radiofrequency energy beneath the surface barrier to encourage steady collagen renewal along the jawline and cheeks.",
      benefit: "Gradual firmness that respects natural facial expression."
    },
    {
      index: "03",
      name: "3Shape Intraoral Optical Scanner",
      certification: "Digital Dentistry Standard",
      summary:
        "Replaces putty impressions with a rapid, high-resolution 3D scan so patients preview smile proportions before treatment.",
      benefit: "Enamel-preserving accuracy with zero messy molds."
    },
    {
      index: "04",
      name: "Digital Dermoscopy & Trichoscopy",
      certification: "Diagnostic Imaging",
      summary:
        "Polarized baseline imaging records pigment depth, pore texture, and follicular density so every visit tracks measurable progress.",
      benefit: "Evidence-led decisions instead of guesswork."
    }
  ],
  reviews: [
    {
      id: "rev-1",
      author: "Ananya R.",
      location: "Trivandrum",
      treatment: "Pigmentation & Glow",
      quote:
        "No pushy package sales. Dr. Nair explained what would fade gradually over four months and gave me a calm routine that actually worked."
    },
    {
      id: "rev-2",
      author: "Nadia K.",
      location: "Dubai",
      treatment: "Jawline & Firmness",
      quote:
        "The suite feels like a serene studio rather than a clinic. My skin looked rested within a week and no one could tell I had anything done."
    },
    {
      id: "rev-3",
      author: "Priya S.",
      location: "Kochi",
      treatment: "Smile Aesthetics",
      quote:
        "Previewing the 3D smile mock-up before committing made all the difference. Natural translucency, never overly bright."
    }
  ]
};
