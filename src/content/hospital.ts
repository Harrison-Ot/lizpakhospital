export type VerificationStatus = "needs_confirmation" | "approved";

export interface Service {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  visitQuestions: string[];
  image?: string;
  verificationStatus: VerificationStatus;
}

// Public, owner-editable hospital information. Empty contact fields stay hidden in the UI
// until Lizpak provides real details. Change this object to update the site's shared copy.
export const hospital = {
  name: "Lizpak Hospital",
  location: {
    town: "Suneka",
    county: "Kisii County",
    country: "Kenya",
    address: "Suneka Town, Kisii South Sub-County, Kisii County, Kenya",
    mapUrl: "",
    latitude: null as number | null,
    longitude: null as number | null,
  },
  contact: { phone: "", alternativePhone: "", email: "", whatsapp: "" },
  departments: [
    { name: "Emergency", hours: "24 hours, 7 days a week" },
    { name: "Outpatient", hours: "Monday-Saturday, 8:00 am-6:00 pm" },
    { name: "Pharmacy", hours: "Monday-Saturday, 8:00 am-8:00 pm" },
    { name: "Laboratory", hours: "Monday-Saturday, 7:00 am-7:00 pm" },
    { name: "Inpatient visiting", hours: "Daily, 2:00-4:00 pm and 6:00-7:00 pm" },
  ],
  hours: [] as { days: string; hours: string }[],
  tagline: "Quality healthcare, close to home.",
  description: "Serving Suneka and the greater Kisii community with compassionate, affordable, and reliable medical care.",
  socialLinks: { facebook: "", instagram: "", tiktok: "" },
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Patient information", href: "/patient-information" },
    { label: "Contact", href: "/contact" },
  ],
  about: {
    introduction: "Lizpak Hospital serves Suneka and the greater Kisii community with a compassionate, affordable, and community-centred approach to healthcare.",
    story: "Lizpak Hospital was established to bring accessible healthcare closer to people in Suneka and surrounding communities. Its stated approach combines modern medical practice with personal, community-centred care.",
    continuation: "This sample story is written for the client presentation. It expresses an intended welcome and is not a verified account of the hospital’s history, services, facilities, or operating standards. Lizpak can replace or approve it before publication.",
    mission: "To provide compassionate, affordable, and high-quality healthcare to the people of Suneka and the greater Kisii region.",
    vision: "To be a leading healthcare provider in Kisii South, recognised for clinical excellence, integrity, and community impact.",
    coreValues: [
      { name: "Compassion", description: "Treat every patient with dignity and empathy." },
      { name: "Respect", description: "Listen without judgement and honour every person’s dignity." },
      { name: "Integrity", description: "Provide honest, transparent care and billing." },
      { name: "Service", description: "Be attentive, helpful, and considerate of people’s time and needs." },
      { name: "Accessibility", description: "Work to make care accessible to the whole community." },
    ],
    leadership: [
      {
        name: "Dr. [Name]",
        role: "Medical Director · sample profile",
        image: "/images/DOCTOR2.jpg",
        imageAlt: "Illustrative portrait used for a sample leadership profile",
        introduction: "A thoughtful, patient-first leader who believes good care begins with listening and clear communication.",
        focus: "Clinical quality, respectful care, and helping people understand their options.",
      },
      {
        name: "[Name]",
        role: "Hospital Administrator · sample profile",
        image: "/images/DOCTOR1.jpg",
        imageAlt: "Illustrative portrait used for a sample leadership profile",
        introduction: "A community-minded administrator committed to making each visit feel welcoming, organised, and considerate.",
        focus: "Nursing leadership and patient care.",
      },
    ],
  },
  patientInformation: {
    beforeVisit: [
      "Confirm the service you need is available before travelling.",
      "Ask about opening hours, appointment requirements, and current fees before your visit.",
      "Check the address and directions with the hospital team until an exact map pin is published.",
      "Bring any questions you would like the hospital team to answer.",
    ],
    privacy: "Please do not send symptoms, medical history, identity numbers, test results, or other private health information through general website enquiries.",
  },
} as const;

// Draft service information supplied for the website. Availability and clinical details must be approved by hospital management before publication.
export const proposedServices: Service[] = [
  {
    slug: "emergency-and-casualty-care", name: "Emergency services",
    shortDescription: "Draft information about urgent and emergency care arrangements.",
    description: "The supplied draft describes a 24-hour emergency unit for trauma, accidents, and acute medical conditions, with ambulance support. Confirm current emergency capacity, hours, response arrangements, and the correct contact number directly with Lizpak before relying on this information.",
    visitQuestions: ["Are emergency services available now?", "What number should I call for urgent help?", "Is ambulance support available for my location?"],
    image: "/images/MINOR SUGERY.jpg", verificationStatus: "needs_confirmation",
  },
  {
    slug: "outpatient-consultations", name: "Outpatient department",
    shortDescription: "Draft information about consultations and follow-up visits.",
    description: "The supplied draft describes general consultations, follow-up visits, and treatment for common illnesses without an overnight stay. It states that walk-ins are welcome and appointments encouraged. Confirm current services, appointment arrangements, availability, and fees with the hospital.",
    visitQuestions: ["Is the outpatient department open today?", "Are walk-ins accepted, or should I book?", "What are the current consultation fees?"],
    image: "/images/DOCTOR1.jpg", verificationStatus: "needs_confirmation",
  },
  {
    slug: "inpatient-care", name: "Inpatient & admission services",
    shortDescription: "Draft information about admission and inpatient care.",
    description: "The supplied draft describes inpatient wards for people who need monitoring or ongoing treatment, with nursing care and doctor rounds. Confirm whether admission is currently available, the facilities offered, visiting guidance, costs, and current capacity.",
    visitQuestions: ["Is inpatient admission currently available?", "What should a patient bring for admission?", "What are the visiting hours and current charges?"],
    image: "/images/IM1.jpg", verificationStatus: "needs_confirmation",
  },
  {
    slug: "maternal-and-child-health", name: "Maternity & child health",
    shortDescription: "Draft information about maternal and child health services.",
    description: "The supplied draft lists antenatal care, delivery services, postnatal care, child immunisation and growth monitoring, and family planning. Confirm each service, clinic schedule, eligibility, and arrangements with Lizpak before visiting.",
    visitQuestions: ["Which maternal and child health services are currently offered?", "Are there specific clinic days or appointment requirements?", "Which records should I bring?"],
    image: "/images/MATERNITY.jpg", verificationStatus: "needs_confirmation",
  },
  {
    slug: "laboratory-services", name: "Laboratory services",
    shortDescription: "Draft information about onsite testing and diagnostics.",
    description: "The supplied draft lists full blood count, malaria testing, liver and kidney function tests, blood sugar screening, pregnancy tests, and HIV testing and counselling. The actual test menu, preparation, costs, availability, and result times must be confirmed with the hospital.",
    visitQuestions: ["Is the test I need available?", "Do I need to prepare or fast before the test?", "How and when will results be shared?"],
    image: "/images/LABARATORY2.jpg", verificationStatus: "needs_confirmation",
  },
  {
    slug: "imaging-and-diagnostics", name: "Radiology & imaging",
    shortDescription: "Draft information about X-ray and ultrasound imaging.",
    description: "The supplied draft lists X-ray and ultrasound, including obstetric scans. Confirm the available examinations, referral requirements, preparation instructions, operating hours, and result arrangements with Lizpak.",
    visitQuestions: ["Is the scan or X-ray I need available?", "Do I need a referral or appointment?", "Are there preparation instructions?"],
    verificationStatus: "needs_confirmation",
  },
  {
    slug: "pharmacy", name: "Pharmacy",
    shortDescription: "Draft information about pharmacy and medicine availability.",
    description: "The supplied draft describes a pharmacy dispensing branded and generic medicines during outpatient hours. Confirm whether the pharmacy is open, prescription requirements, stock, hours, and payment arrangements before visiting.",
    visitQuestions: ["Is the pharmacy open today?", "Is a particular medicine in stock?", "Do I need a prescription?"],
    image: "/images/PHARMACY1.jpg", verificationStatus: "needs_confirmation",
  },
  {
    slug: "surgical-services", name: "Minor & major surgery",
    shortDescription: "Draft information about theatre and surgical procedures.",
    description: "The supplied draft describes minor day-case procedures and selected major procedures in a theatre. Confirm which procedures are performed, clinician availability, referral and admission requirements, and costs with the hospital.",
    visitQuestions: ["Which procedures are currently performed?", "Is a consultation or referral required first?", "What preparation and admission arrangements apply?"],
    image: "/images/MINOR SUGERY.jpg", verificationStatus: "needs_confirmation",
  },
  {
    slug: "dental-care", name: "Dental services",
    shortDescription: "Draft information about dental visits and oral health.",
    description: "The supplied draft lists dental check-ups, extractions, fillings, and oral hygiene care. Confirm which dental services, clinicians, clinic days, appointment arrangements, and fees are available.",
    visitQuestions: ["Are dental services available?", "Which treatments can be provided?", "Should I book a visit in advance?"],
    verificationStatus: "needs_confirmation",
  },
  {
    slug: "additional-services", name: "Other services",
    shortDescription: "Draft information about additional support and health programmes.",
    description: "The supplied draft also mentions nutrition counselling, health education and community outreach, occupational or pre-employment medical checks, and insurance or SHA processing support. Confirm which of these are available and any eligibility or payment requirements.",
    visitQuestions: ["Which additional services or outreach programmes are active?", "Are occupational medical checks available?", "Can the billing team confirm insurance or SHA cover?"],
    verificationStatus: "needs_confirmation",
  },
];

export const presentationVideos = [
  {
    title: "A look inside Lizpak Hospital",
    description: "Video slot for an approved hospital welcome or tour. Add an approved MP4 clip to the path shown below to activate playback.",
    src: "/videos/lizpak-hospital-tour.mp4",
    poster: "/images/hallway.jpg",
    editPath: "public/videos/lizpak-hospital-tour.mp4",
  },
  {
    title: "Meet the people behind the care",
    description: "Video slot for an approved team introduction. Add a short filmed message from Lizpak staff.",
    src: "/videos/lizpak-team-welcome.mp4",
    poster: "/images/DOCTOR1.jpg",
    editPath: "public/videos/lizpak-team-welcome.mp4",
  },
];

export const presentationSettings = {
  // Change to false only after hospital management reviews the draft content and contact details.
  isDemo: true,
};

export const draftContact = {
  phone: "",
  email: "",
  address: "Suneka Town, Kisii South Sub-County, Kisii County, Kenya",
  hours: ["Emergency: 24 hours, 7 days a week", "Outpatient: Monday-Saturday, 8:00 am-6:00 pm", "Pharmacy: Monday-Saturday, 8:00 am-8:00 pm", "Laboratory: Monday-Saturday, 7:00 am-7:00 pm", "Inpatient visiting: Daily, 2:00-4:00 pm and 6:00-7:00 pm"],
};

export const launchChecklist = [
  "Confirm the hospital’s official public name and exact physical address.",
  "Confirm a verified map pin, main phone number, email address, and opening hours.",
  "Review and approve the proposed service list and descriptions.",
  "Confirm emergency arrangements and exact wording, if applicable.",
  "Approve the website photographs and confirm consent for identifiable people.",
  "Approve homepage copy, social account links, and website domain.",
  "Have management review the privacy notice and actual data practices.",
];
