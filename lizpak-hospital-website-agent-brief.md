# Lizpak Hospital Website — Product & Implementation Brief for the AI Coding Agent

> **Project:** Premium public-facing website for Lizpak Hospital  
> **Location supplied by client:** Suneka, Kisii County, Kenya  
> **Existing codebase:** Next.js project already available in the working folder  
> **Primary instruction:** Inspect the existing project and assets before changing anything. Build a distinctive, production-quality hospital website that the client can easily update as verified hospital information becomes available.

---

## 1. Your role and working approach

Act as a senior product designer, UX researcher, brand designer, SEO specialist, accessibility specialist, and experienced Next.js engineer.

Your task is not to create a generic hospital template. Create a distinctive, premium, trustworthy digital experience that feels intentionally designed for Lizpak Hospital and its community in Suneka, Kisii County.

The client does not yet have every hospital detail. Do not block progress waiting for every answer. Build the complete website structure using editable content configuration and clearly identified placeholders. Make reasonable design decisions, but **never present unverified medical, operational, regulatory, or contact information as fact**.

Work autonomously through implementation, responsive testing, accessibility checks, and build validation. Do not stop after producing a homepage mock-up. Finish the agreed website, test it, fix issues, and provide a concise handover report.

### Non-negotiable principles

1. Inspect the existing project before making changes.
2. Preserve useful existing functionality and dependencies where practical.
3. Use the actual brand palette extracted from the supplied images.
4. Reuse suitable hospital images and brand assets already in the project.
5. Build complete, visible **About Us** and **Services** pages from the start. Do not leave these pages out or hide the entire sections simply because some facts are still being confirmed. Do not invent specialist names, qualifications, claims, awards, statistics, accreditations, insurance partnerships, opening hours, or contact details.
6. Make all likely-to-change hospital information easy to edit in one place.
7. Design mobile-first. Many visitors will access the site on a phone.
8. Prioritise clear navigation, patient confidence, accessibility, speed, and useful calls to action.
9. Use original layouts and thoughtful visual storytelling. Avoid the ordinary hospital-template look.
10. Complete testing and resolve errors before declaring the work finished.

---

## 2. Research findings and factual boundaries

### What is currently known

- The hospital name supplied by the client is **Lizpak Hospital**.
- The location supplied by the client is **Suneka, Kisii County, Kenya**.
- The project is an existing **Next.js** project.
- The client confirms that hospital images are already inside the Next.js project in an `images` folder. The brand palette is also represented in the supplied images.
- The client expects to update many hospital details later.

### What public research did and did not establish

A search for Lizpak Hospital in Suneka did not establish a reliable official website or a verified public profile with confirmed services and contacts. Public directories do show a healthcare ecosystem in and around Suneka and Kisii County. For example, Kenya health-facility directory sources list facilities in the wider area, including Christamarianne Medical Clinic (Suneka), and the Kenya Master Health Facility Registry has entries for facilities in Suneka. These are contextual research only; they are **not evidence of Lizpak Hospital's services or registration**.

Useful research references for context and later verification:

- Kenya Master Health Facility Registry: https://kmhfr.health.go.ke/
- Kenya Digital Health Agency / facility registry: https://nshr-uat.sha.go.ke/
- Kenya facility directory context: https://ihpemory.org/kenya-overview/kenya-facilities/
- Kisii County facility overview: https://yca.co.ke/facility/county/kisii

### Strict content rule

Do not copy information from another hospital in Suneka or Kisii and place it on Lizpak Hospital's website. Do not claim that Lizpak offers a particular service unless it is confirmed. However, **the Services page and service section must still be built and populated with a complete editable draft structure**. Research common hospital service categories relevant to a hospital website, then place proposed categories and descriptions in the central content configuration with a clear internal `verificationStatus: "needs_confirmation"` (or an equivalent field). Treat them as draft content requiring management approval, not established facts. Do not publish unverified categories as confirmed offerings. The public page should remain designed and useful: it may label the section “Services to confirm with the hospital” during development, or display only approved services while retaining all proposed services in the editable configuration. Do not omit the page, navigation item, layout, cards, or detail-page template.

Where details are unknown, use neutral editable placeholders such as:

- `[Confirm hospital phone number]`
- `[Add verified service name]`
- `[Add approved clinician profile]`
- `[Confirm operating hours]`
- `[Insert verified map pin]`

In the public-facing design, avoid showing raw bracketed placeholders to visitors. Hide incomplete content sections or use neutral calls to action until the owner supplies the details. Put all missing items in a developer/client content checklist.

---

## 3. First task: inspect the existing project and brand assets

**Important: the hospital photographs are already in the project. Use them as the primary visual source; do not behave as though the project has no images and replace the supplied imagery with generic stock photography.**

Before designing or coding:

1. Inspect the project root and identify:
   - Next.js version and router approach (App Router or Pages Router).
   - Existing package manager and lockfile.
   - Current dependencies and component libraries.
   - Existing page structure, layouts, styles, fonts, and reusable components.
   - Existing SEO metadata and image handling.
   - Any existing form, analytics, CMS, or deployment configuration.
2. Do not replace the project setup or rewrite working components without a good reason.
3. Inspect every relevant folder, especially:
   - `public/`
   - `public/images/`
   - `images/`
   - `src/`
   - `app/`
   - `pages/`
   - `components/`
   - `assets/`
   - Any other folder containing images, logos, icons, or brand references.
4. Generate an asset inventory. Record filenames, dimensions, formats, and likely use.
5. Open and visually inspect the images that appear to contain the brand palette, logo, hospital building, staff, equipment, or patients.
6. Identify the exact brand colours from the supplied palette image(s). Record:
   - Primary colour
   - Secondary colour
   - Accent colour(s)
   - Background/surface colours
   - Main text colour
   - Muted text/border colours
7. Create a central design-token file using the extracted colours. Do not guess the palette or substitute a fashionable medical blue/green if the supplied brand palette says otherwise.
8. If a logo exists, use the correct logo and preserve its proportions. Do not recreate it inaccurately.
9. Use the best genuine hospital images available. Do not use unrelated stock imagery where a supplied image is suitable.
10. First use the supplied images for the homepage, About Us, Services, and gallery wherever they are relevant. If a particular section has no suitable supplied image, use a tasteful brand-colour visual treatment or a carefully selected, legally usable supplementary image. Keep any added external assets replaceable.

### Asset handling

- Use descriptive, accessible alt text for meaningful images.
- Use empty alt text for purely decorative images.
- Avoid stretching, awkward cropping, or low-resolution enlargement.
- Use `next/image` where appropriate and configure remote image hosts only if required.
- Keep image paths centralised where practical so the client can replace images later.
- Never display images that expose patient records, identifiable patient information, or private clinical documents.

---

## 4. Brand and creative direction

### Creative ambition

The site should communicate:

- Trust
- Professional healthcare
- Human warmth
- Calm confidence
- Modern standards
- Community connection
- Clarity and ease of access

The design should feel premium without being cold, overly corporate, or intimidating.

### Avoid the generic hospital look

Do not build the usual template with:
- A thin top bar, generic blue navbar, stock doctor hero, and a grid of identical service cards.
- Excessive rounded cards and shadows everywhere.
- Random medical icons used as decoration.
- Huge blocks of generic marketing copy.
- Fake counters such as “10,000+ happy patients”.
- Fake testimonials or fabricated doctor profiles.
- Unverified “24/7 emergency” banners.
- Unnecessary animation that makes the website slow or difficult to use.

### Recommended visual direction

Create a distinctive editorial healthcare experience:

- A strong, memorable hero composition using the best available hospital/people image.
- Confident typography with clear hierarchy.
- Intentional whitespace and a restrained grid.
- Brand-colour blocks and subtle texture/shape details drawn from the actual palette.
- A mix of full-bleed imagery, asymmetric sections, editorial text, and clean information panels.
- Carefully designed service layouts that can accommodate different numbers of services.
- Subtle motion and transitions that support the experience rather than compete with it.
- A consistent icon style, preferably a single icon library already installed in the project.
- A clear visual difference between primary, secondary, and tertiary calls to action.

Use the brand palette as the foundation. If contrast is insufficient for text, create accessible tints/shades of the same brand colours rather than changing the brand identity.

### Motion and interaction

Use subtle, purposeful motion:
- Gentle entrance transitions for key sections.
- Small hover/focus transitions on links and buttons.
- A restrained mobile navigation transition.
- Optional subtle image reveal or parallax only if it performs well and respects reduced-motion preferences.

Respect `prefers-reduced-motion`. Avoid scroll-jacking, autoplay audio, aggressive parallax, and distracting looping animations.

---

## 5. Website goals and audiences

### Main goals

1. Help people understand what Lizpak Hospital is and where it is located.
2. Make it easy for patients and caregivers to contact or visit the hospital.
3. Present confirmed services clearly.
4. Build confidence through accurate information, real imagery, and transparent communication.
5. Make the website easy for hospital staff or the developer to update.
6. Help people find the hospital through local search.
7. Provide a foundation for future features without overengineering the first release.

### Likely audiences

- Residents of Suneka and nearby communities.
- Families and caregivers.
- People looking for a healthcare provider in the wider Kisii area.
- Patients seeking information before visiting.
- People using mobile phones and slower internet connections.

Use clear, plain English. Keep wording approachable and professional. Do not use complicated medical language when simple wording is possible.

---

## 6. Recommended site map

Build a complete but focused website. The following structure is the recommended starting point; make pages conditional where the hospital has not confirmed the relevant information.

### A. Home

Purpose: establish trust quickly and direct visitors to the information they need.

Recommended sections:

1. **Header/navigation**
   - Hospital logo.
   - Home.
   - About.
   - Services (only confirmed services).
   - Patient Information (if useful).
   - Contact.
   - Prominent call/contact action once a verified number is supplied.
   - Responsive mobile menu with keyboard support.

2. **Hero**
   - Strong headline about accessible, compassionate healthcare.
   - Supporting copy that does not claim unverified capabilities.
   - Primary action: “Contact the Hospital” or “Get in Touch”.
   - Secondary action: “Find Us”.
   - Real supplied hospital image where possible.
   - Avoid unverified emergency or 24-hour claims.

   Suggested editable draft:
   - Headline: “Healthcare with care at the heart of it.”
   - Supporting text: “A welcoming place for individuals and families seeking healthcare in Suneka, Kisii County.”

   This is proposed marketing copy, not a clinical or accreditation claim. The client should approve it.

3. **Quick information strip**
   - Location: Suneka, Kisii County.
   - Phone: show only when confirmed.
   - Opening hours: show only when confirmed.
   - Directions: link to a verified map pin only after confirmation.

4. **Welcome/about introduction**
   - Short, warm introduction to Lizpak Hospital.
   - Keep the text editable.
   - Do not invent the hospital's history, mission, ownership, or founding date.

5. **Services preview**
   - Display only services confirmed by the hospital.
   - Each service should have a short explanation and optional detail page.
   - If no services are confirmed, use a discreet “Contact us to enquire about available services” section instead of fabricated service cards.

6. **Why choose Lizpak**
   - Use only approved, evidence-based differentiators.
   - Do not invent awards, patient numbers, specialist credentials, equipment, or quality certifications.
   - Until confirmed, use broad values such as respectful care, clear communication, and community focus only if approved by the client.

7. **Facility/gallery preview**
   - Use available real images.
   - Avoid identifiable patients unless the hospital has documented consent for website use.

8. **Patient guidance / helpful information**
   - A simple section explaining how to contact the hospital and what information to confirm before visiting.
   - Do not publish medical advice as a substitute for clinical assessment.

9. **Location section**
   - Show Suneka, Kisii County.
   - Embed a map only after confirming the exact location/pin.
   - Provide a directions link once verified.

10. **Final contact call to action**
    - Clear contact prompt.
    - Use verified phone/email details only.

11. **Footer**
    - Logo.
    - Short description.
    - Navigation.
    - Verified contact information.
    - Location.
    - Social links only if official accounts are confirmed.
    - Privacy notice.
    - Copyright year generated dynamically.

### B. About Us

**This page is required in the first release. Do not omit it, defer it, or leave it as an empty placeholder.** Build a polished, complete About Us page using the existing hospital imagery. It should have a designed hero, introduction, visual storytelling, values/approach section, facility imagery, and a clear contact call to action. Use editable draft copy that can be refined when the hospital supplies its official story. Do not invent its founding date, ownership, history, leadership, registrations, or achievements.

Recommended content blocks:
- Introduction to Lizpak Hospital.
- Hospital story/history (editable; hidden until supplied).
- Mission and vision (editable; hidden until approved).
- Values (editable; approved by management).
- Facility photographs.
- Leadership/team (only with approved names, roles, and photographs).

Do not invent the hospital's founding story, leadership, ownership, or staff.

### C. Services

**This page is required in the first release. Do not omit it, defer it, or leave it empty because details are incomplete.** Create a fully designed Services landing page, service cards, and reusable service detail-page template. Populate the editable data file with researched, proposed hospital service categories and draft descriptions. Mark each proposed service as unverified until Lizpak management confirms it. On the public site, show only approved services as confirmed offerings; if none are approved yet, use a transparent introductory message and enquiry CTA while keeping the full page design and draft service catalogue ready for approval.

Create a flexible services index and optional detail-page template.

Each service record should support:
- Service name.
- Short description.
- Longer description.
- Image or icon.
- What patients can expect.
- Availability/clinic days (only if confirmed).
- Whether appointments are required (only if confirmed).
- Related contact action.

Do not publish unconfirmed services. A service should be easy to add, edit, reorder, or hide through a central content file or CMS-ready structure.

Potential categories to research and include as **draft entries marked “needs confirmation”**—not claims about what Lizpak currently offers:
- General outpatient consultation
- Maternal and child health
- Maternity care
- Laboratory services
- Pharmacy
- Imaging/diagnostics
- Dental care
- Paediatric care
- Inpatient care
- Emergency/casualty care
- Specialist clinics
- Preventive health and wellness

Only include a category after management confirms that the hospital actually provides it and approves the wording.

### D. Patient Information

A useful page that can grow over time. Potential sections:
- How to contact the hospital.
- What to bring when visiting (only general, non-sensitive guidance approved by management).
- Appointment enquiry process (only if appointments are supported).
- Payment methods and accepted insurance/SHA arrangements (only after confirmation).
- Visiting hours (only after confirmation).
- Frequently asked questions.

Do not claim SHA or insurer accreditation based on another facility's listing. Confirm the exact facility identity and current status with management and the relevant official registry.

### E. Contact and Find Us

Include:
- Verified phone number(s).
- Verified email address.
- Physical location description.
- Exact map pin.
- Contact/enquiry form.
- Official social media links, if supplied.
- Opening hours, if confirmed.

Form requirements:
- Name.
- Phone or email (at least one contact method).
- Enquiry category (optional).
- Message.
- Consent/privacy acknowledgement.
- Clear success and error states.
- Server-side validation and spam protection.
- Do not request symptoms, diagnosis, medical history, ID numbers, or other sensitive health data through a general contact form.

If no backend/email service is configured, do not create a fake “message sent” success. Either implement a real configured delivery path or make the form clearly unavailable until configuration is complete. A click-to-call link and a verified email link are useful alternatives.

### F. Privacy

Create a basic privacy page template for management/legal review. It should explain what information the website collects, why, how it is used, who it may be shared with, retention, and how a person can make a privacy request.

Do not claim legal compliance merely because a privacy page exists. The hospital must review the final policy and actual data practices.

---

## 7. Information architecture and editable content

The client expects to change many details later. Do not hardcode hospital facts throughout page components.

Create a central content configuration, for example:

```ts
// Example structure only. Adapt to the project's existing conventions.
export const hospital = {
  name: "Lizpak Hospital",
  location: {
    town: "Suneka",
    county: "Kisii County",
    country: "Kenya",
    address: "",          // Add after confirmation
    mapUrl: "",            // Add verified map pin
    latitude: null,
    longitude: null,
  },
  contact: {
    phone: "",
    alternativePhone: "",
    email: "",
    whatsapp: "",
  },
  hours: [],
  tagline: "Healthcare with care at the heart of it.",
  description: "",
  socialLinks: {
    facebook: "",
    instagram: "",
    tiktok: "",
  },
};
```

Create similarly structured content for:
- Navigation.
- Services.
- About content.
- Staff profiles.
- Gallery.
- FAQs.
- Contact details.
- Opening hours.
- Insurance/payment information.
- Announcements.

Use TypeScript types/interfaces and sensible defaults. Empty or unapproved data should not accidentally render as public-facing content.

### Content management approach

For the first version, a well-organised typed configuration file is acceptable if it matches the current project. Keep the architecture CMS-ready so a CMS can be introduced later without rebuilding every page.

Do not add a database, authentication system, or complex CMS unless the existing project already uses one or the client specifically needs it.

---

## 8. Design system and component expectations

Create a consistent design system based on the extracted brand palette.

Suggested tokens:
- `--color-primary`
- `--color-primary-foreground`
- `--color-secondary`
- `--color-accent`
- `--color-background`
- `--color-surface`
- `--color-text`
- `--color-muted`
- `--color-border`
- `--radius-*`
- `--shadow-*`
- `--container-width`
- `--section-spacing`

Build reusable components where appropriate:
- Site header
- Mobile navigation
- Footer
- Primary and secondary buttons
- Section heading
- Breadcrumbs
- Service item/card
- Contact CTA
- Image gallery
- FAQ accordion
- Contact form
- Location panel
- Staff profile (only if real staff data is provided)

Avoid component over-fragmentation. Reuse components where it improves consistency and maintainability.

### Typography

- Inspect existing fonts and brand references first.
- Prefer a strong, readable heading font paired with a highly legible body font.
- Use no more than two font families unless the brand assets clearly call for more.
- Maintain readable body text and line lengths.
- Use responsive typography with sensible minimum and maximum sizes.

### Responsive behaviour

Test at minimum:
- Small mobile: 320–375 px.
- Typical mobile: 390–430 px.
- Tablet: 768 px.
- Laptop: 1366 px.
- Large desktop: 1600 px and above.

No horizontal overflow. Navigation, buttons, forms, images, and content grids must work at all breakpoints.

---

## 9. Technical implementation requirements

1. Follow the existing Next.js architecture.
2. Use TypeScript if the project already uses it; do not downgrade.
3. Use the existing styling solution where possible (Tailwind, CSS Modules, or the project's current setup).
4. Keep components readable and maintainable.
5. Use semantic HTML.
6. Use `next/image` for local and remote images where appropriate.
7. Avoid unnecessary client components. Prefer server components for static content when using the App Router.
8. Keep secrets and private keys out of client-side code.
9. Use environment variables for service configuration.
10. Do not introduce unnecessary packages.
11. Avoid console errors, hydration warnings, broken routes, and missing assets.
12. Add a custom not-found page and useful error handling where appropriate.
13. Ensure all navigation links work.
14. Ensure external links are safe and clearly identified when they open a new tab.
15. Use a consistent naming convention and project structure.

### Performance

- Optimise image sizes and formats.
- Lazy-load below-the-fold imagery where appropriate.
- Avoid large animation libraries if CSS can achieve the effect.
- Avoid unnecessary JavaScript and client-side state.
- Keep layout shifts low by defining image dimensions/aspect ratios.
- Use appropriate caching and metadata practices.
- Test with Lighthouse or equivalent tooling if available.

### Accessibility

Aim for WCAG 2.2 AA practices:
- Sufficient colour contrast.
- Keyboard-accessible navigation and forms.
- Visible focus states.
- Correct heading hierarchy.
- Labels for all form fields.
- Helpful validation messages.
- Descriptive link text.
- Alt text for meaningful images.
- Reduced-motion support.
- No information communicated by colour alone.
- Accessible accordions and mobile navigation.

### SEO and local discoverability

Implement:
- Unique page titles and meta descriptions.
- Canonical URLs once the domain is known.
- Open Graph and social sharing metadata.
- XML sitemap.
- `robots.txt`.
- Descriptive URLs.
- Structured data only for facts that are verified.

Potential structured data: `Hospital` or an appropriate `MedicalOrganization`/`LocalBusiness` schema. Include only confirmed name, address, phone, URL, opening hours, and geo-coordinates. Never fabricate structured data.

Suggested local search language, used naturally:
- Lizpak Hospital
- Hospital in Suneka
- Healthcare in Suneka, Kisii County
- Hospital in Kisii County

Do not keyword-stuff. The hospital's exact location, official name, and contact details should be confirmed before publishing local business schema.

---

## 10. Privacy, security, and healthcare-specific safeguards

Healthcare websites can involve sensitive personal information. Keep the first release simple and privacy-conscious.

- Do not build patient records, patient login, appointment booking, telemedicine, online payments, or medical-record uploads unless explicitly requested and properly scoped.
- Do not collect health information through a generic contact form.
- Do not expose form submissions, environment variables, API keys, or private configuration.
- Validate and sanitise all submitted data on the server.
- Add spam protection and sensible rate limiting if a backend form is implemented.
- Use HTTPS in production.
- Keep dependencies updated and avoid known vulnerable packages.
- Do not put personal patient data in analytics events, URLs, logs, or error messages.
- Use consent and privacy notices for any analytics or third-party embeds as required.
- Ensure image permissions and patient consent are obtained before publishing identifiable patient photographs.
- Ensure all claims about clinical staff, qualifications, licences, facility registration, and insurance arrangements are verified by hospital management.

The hospital owner should review the privacy policy, data collection, image permissions, and any healthcare-related claims before launch. The site must not imply that it provides emergency response or clinical advice beyond what the hospital confirms.

---

## 11. Suggested homepage copy direction

The following is draft marketing language for the design. Keep it editable and submit it for client approval.

### Hero option

**Healthcare with care at the heart of it.**

A welcoming place for individuals and families seeking healthcare in Suneka, Kisii County.

Buttons:
- Contact the Hospital
- Find Us

### Welcome section

**Welcome to Lizpak Hospital**

Your health matters. We are building a welcoming digital space where patients and families can find essential hospital information, learn about available services, and get in touch with the team.

> This copy is intentionally general. Replace it with the hospital's approved introduction when supplied.

### Services heading

**Care and services**

Explore the services available at Lizpak Hospital. Contact the hospital team to confirm service availability and any specific requirements before visiting.

Only show individual services once verified.

### Contact prompt

**Need to speak with the hospital?**

Reach out to the team for directions, service information, or general enquiries.

Do not publish an unverified phone number or email.

---

## 12. Optional future features — do not build unless requested

Design the architecture so these can be added later, but do not implement them in this first release without client approval:

- Online appointment requests.
- Doctor/clinician profiles.
- Patient portal.
- Secure patient records.
- Online payment integration.
- WhatsApp integration.
- News, health education, and announcements.
- Careers page.
- Downloadable patient forms.
- Multiple language support (for example, English and Kiswahili).
- CMS for hospital staff.
- Analytics and conversion tracking.

If the client later requests online appointment booking or patient data handling, treat it as a separate feature with proper privacy, security, operational, and clinical workflow requirements.

---

## 13. Client information checklist

Build the site first with safe placeholders, then provide this checklist for the client to complete.

### Essential before launch

- [ ] Confirm the hospital's official registered/public name and preferred display name.
- [ ] Confirm exact physical address and directions/landmark.
- [ ] Confirm exact Google Maps pin or coordinates.
- [ ] Confirm main phone number.
- [ ] Confirm alternative phone/WhatsApp number, if any.
- [ ] Confirm official email address.
- [ ] Confirm opening days and hours.
- [ ] Confirm whether emergency services are offered and the exact wording that may be used.
- [ ] Confirm the services actually offered.
- [ ] Confirm whether appointments are available and how patients request them.
- [ ] Confirm official website domain.
- [ ] Confirm official social media pages.
- [ ] Approve homepage headline and introduction.
- [ ] Approve all photographs and confirm consent for identifiable people.
- [ ] Confirm who will maintain the website and update information.

### Helpful additional information

- [ ] Hospital history and year established.
- [ ] Mission, vision, and values.
- [ ] Hospital ownership/management details to publish.
- [ ] Staff names, titles, qualifications, and approved profile photos.
- [ ] Service descriptions and clinic schedules.
- [ ] Facility features and equipment that may be mentioned.
- [ ] Accepted insurance providers and current SHA arrangements.
- [ ] Payment methods.
- [ ] Visiting hours and patient guidance.
- [ ] Frequently asked questions.
- [ ] Privacy contact and data-protection contact details.

### Verification

The hospital should confirm all public claims against its own current records and relevant Kenyan regulatory/health-facility records. Do not assume that a directory listing for a similarly named facility belongs to Lizpak Hospital.

---

## 14. Quality assurance and completion checklist

Do not declare the task complete until the following are checked.

### Project and implementation
- [ ] Existing project inspected and preserved where practical.
- [ ] Existing assets inventoried and appropriate images reused.
- [ ] Brand palette extracted from supplied images and documented.
- [ ] Design tokens created.
- [ ] Home, About Us, Services, Contact/Find Us, and Privacy pages/routes implemented.
- [ ] About Us page contains a complete designed layout and editable draft copy.
- [ ] Services page contains a complete designed layout, reusable service templates, and proposed editable service entries marked for verification.
- [ ] Shared components are consistent.
- [ ] Editable hospital information centralised.
- [ ] Unverified content hidden or clearly treated as a placeholder.
- [ ] No fabricated services, contacts, credentials, or statistics.

### Visual and responsive QA
- [ ] Homepage has a distinctive, premium visual identity.
- [ ] Layout works on small mobile, large mobile, tablet, laptop, and desktop.
- [ ] No horizontal overflow.
- [ ] Images are crisp, correctly cropped, and optimised.
- [ ] Mobile menu works.
- [ ] Buttons and links have hover, focus, and active states.
- [ ] Forms are usable on mobile.
- [ ] Motion is subtle and reduced-motion is respected.

### Functional QA
- [ ] All internal links work.
- [ ] All external links are correct.
- [ ] Phone links use `tel:` when a number is configured.
- [ ] Email links use `mailto:` when an email is configured.
- [ ] Map/directions link works only when a verified pin is configured.
- [ ] Contact form submits to a real configured destination, or is clearly disabled until configured.
- [ ] Empty content does not create broken or awkward sections.
- [ ] Not-found route works.
- [ ] No broken images or missing assets.

### Technical QA
- [ ] Install/build succeeds using the project's package manager.
- [ ] Lint passes, if configured.
- [ ] Type checking passes, if configured.
- [ ] No browser console errors.
- [ ] No hydration warnings.
- [ ] No exposed secrets.
- [ ] Metadata is present and page-specific.
- [ ] Sitemap and robots configuration are valid.
- [ ] Accessibility basics have been checked.
- [ ] Performance has been reviewed.

### Final handover
Provide:
1. A summary of what was built.
2. The routes/pages created.
3. The key design decisions and extracted colour values.
4. Where the owner/developer can edit hospital information.
5. Which details remain unconfirmed.
6. Any environment variables or integrations required.
7. Tests run and their results.
8. Any remaining launch blockers.

---

## 15. Final instruction to the AI agent

Start by inspecting the current working directory and the existing Next.js project. Do not assume the folder structure or asset paths.

Then inspect the image assets and extract the exact brand palette. Present the design direction internally through your implementation choices and build the complete website using the strongest available assets.

Make the website feel custom-designed for Lizpak Hospital—not like a copied healthcare theme. Prioritise a memorable homepage, clear patient journeys, elegant typography, excellent mobile experience, and trustworthy content.

Where hospital information is missing, do not remove or skip the page. Build the complete About Us and Services experiences now, use the existing images, and provide editable draft copy/service entries in the central content configuration. Clearly mark unverified facts and proposed services for management approval. Never present guesses as confirmed hospital facts.

Continue until implementation, responsive checks, accessibility checks, build validation, and the final handover are complete. If a test fails, investigate and fix it rather than merely reporting the failure.
