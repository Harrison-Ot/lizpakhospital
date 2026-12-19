import { PageIntro } from "@/components/ui";

export const metadata = { title: "Privacy Notice", description: "A draft privacy notice for the Lizpak Hospital website, pending review of actual data practices by hospital management." };

export default function PrivacyPage() {
  return <><PageIntro eyebrow="Privacy notice · draft for review" title={<>Your privacy <em>matters.</em></>}>This draft explains the current website’s limited data practices. Hospital management should review and update it before the site launches.</PageIntro><article className="privacy-copy wrap">
    <section><h2>Information collected on this website</h2><p>This website is an informational site. It does not currently provide patient accounts, appointment booking, a contact form, online payments, or patient record uploads. The website owner should confirm whether the hosting provider records technical information such as IP addresses and request logs.</p></section>
    <section><h2>How information may be used</h2><p>Any technical information processed by the hosting platform should be used only to operate, secure, and troubleshoot the website. No medical information should be submitted through this website.</p></section>
    <section><h2>Cookies and third-party services</h2><p>The current site does not intentionally add advertising or analytics tracking. The owner should review the hosting setup and any future third-party services or embedded maps before launch and update this notice if practices change.</p></section>
    <section><h2>Retention and sharing</h2><p>Retention periods, any data processors, and sharing practices must be confirmed by the website owner based on the final hosting configuration and the hospital’s actual data practices.</p></section>
    <section><h2>Privacy questions</h2><p>A privacy contact will be added after Lizpak Hospital confirms the appropriate email or phone contact for privacy requests.</p></section>
    <section><h2>Management review</h2><p>This is a website content draft, not a legal opinion or a claim of legal compliance. Lizpak Hospital should confirm the website’s actual data handling, identify a privacy contact, and approve this notice before publication.</p></section>
  </article></>;
}
