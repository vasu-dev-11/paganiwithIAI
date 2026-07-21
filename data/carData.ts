export interface CarSpec {
  label: string;
  value: string;
  detail?: string;
}

export interface FeatureBlock {
  title: string;
  description: string;
  metric?: string;
  icon?: string;
}

export const ZONDA_SPECS: CarSpec[] = [
  { label: "ENGINE", value: "AMG V12", detail: "6.0L Naturally Aspirated" },
  { label: "POWER", value: "750 HP", detail: "552 kW @ 7,500 rpm" },
  { label: "TORQUE", value: "710 NM", detail: "At 5,700 rpm" },
  { label: "0-100 KM/H", value: "2.7 SEC", detail: "Launch Controlled" },
  { label: "TOP SPEED", value: "350 KM/H", detail: "Electronically limited" },
  { label: "DRY WEIGHT", value: "1,070 KG", detail: "Carbon-Titanium Monocoque" },
  { label: "GEARBOX", value: "6-SPEED", detail: "Xtrac Sequential Transaxle" },
  { label: "DOWNFORCE", value: "1,500 KG", detail: "At 300 km/h (1:1.4 weight ratio)" },
];

export const PHASE_CONTENT = {
  hero: {
    title: "PAGANI ZONDA R",
    subtitle: "THE PURSUIT OF AUDACIOUS VELOCITY",
    price: "€1.5M",
    priceLabel: "STARTING EXCLUDING TAXES",
    cta: "INQUIRE NOW",
    details: [
      { label: "PRODUCTION RUN", value: "15 UNITS WORLDWIDE" },
      { label: "TRACK STATUS", value: "NON-STREET LEGAL / RACING SPEC" },
    ]
  },
  design: {
    title: "DESIGN & AERODYNAMICS",
    subtitle: "SCULPTED BY THE WIND",
    paragraphs: [
      "The bodywork is crafted entirely from premium carbon-titanium composite, offering unparalleled torsional rigidity and saving every possible gram of weight.",
      "Every curve is designed to channel airflow directly to the massive rear adjustable wing and underbody diffuser, generating extreme levels of downforce that defy gravity."
    ],
    highlights: [
      { label: "CHASSIS", value: "Carbo-Titanium HP27 Monocoque" },
      { label: "BODYWORK", value: "MD System Carbon Fiber" },
      { label: "DOWNFORCE RATIO", value: "1.4x Vehicle Weight" },
    ]
  },
  engine: {
    title: "MERCEDES-AMG V12 HEART",
    subtitle: "750 HORSEPOWER OF PURE FURY",
    paragraphs: [
      "The naturally aspirated 6.0-liter Mercedes-AMG V12 engine is bolted directly to the central monocoque, acting as a structural member of the car.",
      "Redlining at 8,000 RPM, it produces a symphonic, spine-tingling exhaust note through the signature Pagani quad ceramic-coated tailpipes."
    ],
    specs: [
      { label: "DISPLACEMENT", value: "5987 CC" },
      { label: "POWER OUTPUT", value: "750 HP @ 7,500 RPM" },
      { label: "POWER-TO-WEIGHT", value: "701 HP PER TON" },
      { label: "EXHAUST SYSTEM", value: "Hydroformed Inconel 625" },
    ]
  }
};

export const INTERACTIVE_FEATURES: FeatureBlock[] = [
  {
    title: "Carbo-Titanium Monocoque",
    description: "An advanced weave of carbon fiber and titanium wire, pioneered by Horacio Pagani, combining the highest tensile strength with absolute lightness.",
    metric: "26,000 NM/DEG RIGIDITY"
  },
  {
    title: "Avionic Instrumentation",
    description: "A cockpit reminiscent of jet fighters, featuring custom hand-milled aluminum switches, analog gauges, and telemetry instrumentation.",
    metric: "REAL-TIME TELEMETRY"
  },
  {
    title: "Ceramic-Coated Exhaust",
    description: "Hydroformed Inconel 625 pipes coated in high-performance ceramic, delivering the signature high-pitched V12 F1 scream.",
    metric: "QUAD MONSTER PIPES"
  },
  {
    title: "Track Record Holder",
    description: "Conquered the legendary Nürburgring Nordschleife in an astonishing 6 minutes and 47 seconds, setting a historic benchmark.",
    metric: "6:47.50 NURBURGRING"
  }
];
