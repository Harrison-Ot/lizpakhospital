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
    address: "",
    mapUrl: "",
    latitude: null as number | null,
    longitude: null as number | null,
  },
  contact: { phone: "", alternativePhone: "", email: "", whatsapp: "" },
  hours: [] as { days: string; hours: string }[],
  tagline: "Care, close to home.",
  description: "A warm welcome, clear conversations, and care that begins close to home. Lizpak Hospital is in Suneka, Kisii County.",
  socialLinks: { facebook: "", instagram: "", tiktok: "" },
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Patient information", href: "/patient-information" },
    { label: "Contact", href: "/contact" },
  ],
  about: {
    introduction: "In Suneka, Kisii County, Lizpak Hospital is a place to begin a conversation about care. Every visit begins somewhere: with a question, a concern, or the hope of finding a clear next step.",
    story: "Imagine arriving with more questions than answers. Someone takes the time to listen, explain what may happen next, and help you understand which details to confirm. A family member feels included in the conversation. A first visit feels a little less unfamiliar. This is the kind of welcome we hope every person can find at Lizpak.",
    continuation: "This sample story is written for the client presentation. It expresses an intended welcome and is not a verified account of the hospital’s history, services, facilities, or operating standards. Lizpak can replace or approve it before publication.",
    mission: "To offer considerate, accessible healthcare, listen carefully to each person, and help individuals and families understand the next steps in their care.",
    vision: "A healthier community where every person feels welcomed, respected, and supported in finding the care they need.",
    coreValues: [
      { name: "Compassion", description: "Meet each person with kindness, patience, and understanding." },
      { name: "Respect", description: "Listen without judgement and honour every person’s dignity." },
      { name: "Integrity", description: "Communicate honestly and treat trust as part of care." },
      { name: "Service", description: "Be attentive, helpful, and considerate of people’s time and needs." },
      { name: "Community", description: "Recognise the families and community that make up the heart of care." },
      { name: "Clarity", description: "Explain information plainly so people can make informed decisions." },
    ],
    leadership: [
      {
        name: "Dr. Amina Mwangi",
        role: "Medical Director · sample profile",
        image: "/images/DOCTOR2.jpg",
        imageAlt: "Illustrative portrait used for a sample leadership profile",
        introduction: "A thoughtful, patient-first leader who believes good care begins with listening and clear communication.",
        focus: "Clinical quality, respectful care, and helping people understand their options.",
      },
      {
        name: "Grace Atieno",
        role: "Hospital Administrator · sample profile",
        image: "/images/DOCTOR1.jpg",
        imageAlt: "Illustrative portrait used for a sample leadership profile",
        introduction: "A community-minded administrator committed to making each visit feel welcoming, organised, and considerate.",
        focus: "Patient experience, approachable service, and a supportive team environment.",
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

// Proposed service guide. These descriptions explain common meanings of each category;
// they are not confirmation that Lizpak Hospital provides the service.
export const proposedServices: Service[] = [
  {
    slug: "outpatient-consultations", name: "Outpatient consultations",
    shortDescription: "A place to ask about a health concern without an overnight admission.",
    description: "At hospitals, outpatient consultations are visits where a person discusses a health concern with a clinician and may receive assessment, advice, or a referral. What is included varies between facilities. Ask Lizpak whether general consultations are available, what concerns can be discussed, and whether a visit should be arranged in advance.",
    visitQuestions: ["Are general outpatient consultations available today?", "Do I need an appointment or referral?", "What are the current consultation fees and payment options?"],
    image: "/images/DOCTOR1.jpg", verificationStatus: "needs_confirmation",
  },
  {
    slug: "maternal-and-child-health", name: "Maternal & child health",
    shortDescription: "A broad care category for mothers, infants, children, and families.",
    description: "Maternal and child health is a broad term used for health services and guidance for women, infants, and children. The specific visits, age groups, assessments, and schedules differ from one facility to another. Ask Lizpak which maternal and child health services are available and how families can access them.",
    visitQuestions: ["Which maternal or child health visits are available?", "Are there specific clinic days or age groups?", "Should I bring any records or documents?"],
    image: "/images/MATERNITY.jpg", verificationStatus: "needs_confirmation",
  },
  {
    slug: "maternity-care", name: "Maternity care",
    shortDescription: "Information about care before, during, and after childbirth.",
    description: "Maternity care can refer to different kinds of support during pregnancy, childbirth, and the period after birth. Facilities differ in their services, staffing, and arrangements. Confirm directly with Lizpak which maternity services are available, how to access them, and what to do if you need urgent medical help.",
    visitQuestions: ["Which maternity services are available at the hospital?", "How can I find out about maternity visit arrangements?", "What number should be used for urgent maternity questions?"],
    image: "/images/MATERNITY.jpg", verificationStatus: "needs_confirmation",
  },
  {
    slug: "laboratory-services", name: "Laboratory services",
    shortDescription: "Ask about tests, sample collection, and how results are shared.",
    description: "Laboratory services generally involve tests requested as part of a person's care. The tests offered, preparation instructions, sample collection arrangements, costs, and result times depend on the individual facility and the test. Ask Lizpak which tests, if any, are available and whether any preparation is needed.",
    visitQuestions: ["Is the specific test I need available?", "Do I need to fast or prepare before a test?", "When and how are results provided?"],
    image: "/images/LABARATORY2.jpg", verificationStatus: "needs_confirmation",
  },
  {
    slug: "pharmacy", name: "Pharmacy",
    shortDescription: "Check whether a medicine is available and how it can be obtained.",
    description: "A hospital pharmacy may dispense medicines prescribed by an authorised clinician and provide instructions for their use. Stock, operating hours, prescription requirements, and payment arrangements vary. Contact Lizpak to confirm whether pharmacy services are available and whether a particular medicine is in stock.",
    visitQuestions: ["Is a hospital pharmacy currently available?", "Do I need a prescription to obtain a medicine?", "Can I check whether a particular medicine is in stock?"],
    image: "/images/PHARMACY1.jpg", verificationStatus: "needs_confirmation",
  },
  {
    slug: "imaging-and-diagnostics", name: "Imaging & diagnostics",
    shortDescription: "Find out which diagnostic examinations may be available.",
    description: "Imaging and diagnostic examinations can help a clinical team gather information during an assessment. The types of imaging, equipment, referral requirements, preparation, and result arrangements vary by facility. Ask Lizpak whether the examination you need is available or whether an external referral is required.",
    visitQuestions: ["Is the scan or examination I need available?", "Do I need a clinician's referral?", "Are there instructions I should follow beforehand?"],
    verificationStatus: "needs_confirmation",
  },
  {
    slug: "dental-care", name: "Dental care",
    shortDescription: "Enquire about oral health assessments and dental visits.",
    description: "Dental care commonly refers to assessment and treatment relating to teeth and oral health. The procedures, clinicians, visit schedules, and costs offered vary between providers. Ask Lizpak whether dental care is available and which types of visits the hospital can accommodate.",
    visitQuestions: ["Are dental services available at the hospital?", "Which types of dental visits can be accommodated?", "Do I need to arrange a visit in advance?"],
    verificationStatus: "needs_confirmation",
  },
  {
    slug: "paediatric-care", name: "Paediatric care",
    shortDescription: "Healthcare information and visits for children and caregivers.",
    description: "Paediatric care describes healthcare for infants, children, and young people. The ages seen, services offered, clinician availability, and visit arrangements depend on each facility. Ask Lizpak which child health services are available and whether a caregiver should bring existing health records.",
    visitQuestions: ["What ages does the hospital see for child health visits?", "Which paediatric services are available?", "Should I bring a child’s health records?"],
    image: "/images/DOCTOR1.jpg", verificationStatus: "needs_confirmation",
  },
  {
    slug: "inpatient-care", name: "Inpatient care",
    shortDescription: "Ask about admission, ward availability, and visiting arrangements.",
    description: "Inpatient care means staying in a hospital while receiving care. Admission decisions, ward types, available beds, visiting guidance, costs, and length of stay are specific to the facility and a person's situation. Ask Lizpak whether inpatient care is offered and how admission questions are handled.",
    visitQuestions: ["Does Lizpak currently admit inpatients?", "How are admission decisions made?", "What are the current visiting and payment arrangements?"],
    image: "/images/IM1.jpg", verificationStatus: "needs_confirmation",
  },
  {
    slug: "emergency-and-casualty-care", name: "Emergency & casualty care",
    shortDescription: "Confirm the hospital’s current emergency arrangements directly.",
    description: "Emergency and casualty services refer to assessment and treatment when urgent medical attention may be needed. Availability, hours, capacity, and how to reach the service vary by hospital. This website does not confirm that Lizpak provides emergency services. If someone may be in immediate danger, contact local emergency services or go to the nearest facility you know can assist.",
    visitQuestions: ["Does the hospital currently receive emergency cases?", "At what times is this service available?", "What is the correct number or entrance for urgent cases?"],
    image: "/images/MINOR SUGERY.jpg", verificationStatus: "needs_confirmation",
  },
  {
    slug: "specialist-clinics", name: "Specialist clinics",
    shortDescription: "Enquire about clinic types, visiting schedules, and referrals.",
    description: "Specialist clinics provide focused consultations in particular areas of healthcare. Which specialties are available, clinician credentials, schedules, referral needs, and appointment arrangements must be confirmed with each facility. Ask Lizpak whether specialist visits are offered and how a clinic appointment is arranged.",
    visitQuestions: ["Which specialist clinics are currently available?", "Are appointments or referrals needed?", "When is the next clinic and who should I contact?"],
    image: "/images/DOCTOR2.jpg", verificationStatus: "needs_confirmation",
  },
  {
    slug: "preventive-health", name: "Preventive health & wellness",
    shortDescription: "Ask about screening, prevention, and health education options.",
    description: "Preventive health may include screenings, vaccinations, health education, and other activities intended to support health before a problem becomes more serious. The specific programmes and eligibility depend on the provider. Ask Lizpak which preventive services are currently available and whether any visit or preparation is required.",
    visitQuestions: ["Which screening or preventive visits are available?", "Are any programmes limited to certain ages or groups?", "Do I need to book or prepare before coming?"],
    verificationStatus: "needs_confirmation",
  },
];

export const presentationVideos = [
  {
    title: "A look inside Lizpak Hospital",
    description: "Sample video slot for a short welcome or hospital tour. Add an approved MP4 clip to the path shown below to activate playback.",
    src: "/videos/lizpak-hospital-tour.mp4",
    poster: "/images/hallway.jpg",
    editPath: "public/videos/lizpak-hospital-tour.mp4",
  },
  {
    title: "Meet the people behind the care",
    description: "Sample video slot for an approved team introduction. Replace this with a short filmed message from Lizpak staff.",
    src: "/videos/lizpak-team-welcome.mp4",
    poster: "/images/DOCTOR1.jpg",
    editPath: "public/videos/lizpak-team-welcome.mp4",
  },
];

export const presentationSettings = {
  // Change to false when all sample copy and contact details have been reviewed and replaced.
  isDemo: true,
};

export const presentationContact = {
  phone: "+254 7XX XXX XXX",
  email: "hello@lizpak.example",
  address: "Sample landmark, Suneka, Kisii County",
  hours: ["Monday – Friday: 8:00 am – 5:00 pm", "Saturday: 9:00 am – 1:00 pm", "Sunday & public holidays: Confirm before visiting"],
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
