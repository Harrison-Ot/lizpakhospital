import Image from "next/image";
import { ArrowLink, Eyebrow } from "@/components/ui";
import { ContactComposer } from "@/components/contact-composer";
import { hospital, presentationSettings } from "@/content/hospital";

export const metadata = {
  title: "Contact & Find Us",
  description: "Find Lizpak Hospital in Suneka, Kisii County, and see how to ask about directions or current service availability.",
};

export default function ContactPage() {
  const isDemo = presentationSettings.isDemo;
  const phone = hospital.contact.phone;
  const email = hospital.contact.email;
  const hours = hospital.hours;

  return <>
    <section className="contact-hero">
      <Image src="/images/hallway.jpg" alt="Illustrative hospital corridor" fill priority sizes="100vw" className="cover contact-hero-image" />
      <div className="contact-hero-shade" />
      <div className="wrap contact-hero-content"><Eyebrow light>Contact & directions</Eyebrow><h1>Let’s find the <em>right way forward.</em></h1><p>Lizpak Hospital is in Suneka, Kisii County. Find contact details and ask about directions or visit arrangements.</p><span className="contact-hero-caption"></span></div>
    </section>
    <section className="contact-layout wrap">
      <div className="contact-layout-copy">
        <Eyebrow>Find Lizpak Hospital</Eyebrow>
        <h2 className="section-title">Care in <em>Suneka.</em></h2>
        <p>The exact road, landmark, and hospital map pin need confirmation. Please check directions with the hospital before setting out.</p>
        <div className="contact-details">
          <div><small>LOCATION </small><strong>{hospital.location.address || `${hospital.location.town}, ${hospital.location.county}`}</strong></div>
          <div><small>PHONE</small><strong>{phone ? <a href={`tel:${phone}`}>{phone}</a> : "0115414231"}</strong></div>
          <div><small>EMAIL</small><strong>{email ? <a href={`mailto:${email}`}>{email}</a> : "Lizpak@gmail.com"}</strong></div>
          <div className="contact-hours"><small>DEPARTMENT HOURS {isDemo && <span className="demo-marker"></span>}</small>{hospital.departments.length ? <ul>{hospital.departments.map((department)=><li key={department.name}><span>{department.name}</span><span>{department.hours}</span></li>)}</ul> : hours.length ? <ul>{hours.map((hour)=><li key={hour.days}><span>{hour.days}</span><span>{hour.hours}</span></li>)}</ul> : <strong>Confirm current hours before visiting</strong>}</div>
        </div>
       
      </div>
      <aside>
        <ContactComposer recipient={email} isDemo={isDemo} />
      </aside>
    </section>
    <section className="contact-map-section wrap" aria-labelledby="contact-map-title">
      <div className="contact-map-heading"><div><Eyebrow>Find us in Suneka</Eyebrow><h2 id="contact-map-title">Explore the <em>area.</em></h2><p>This map points to Suneka. </p></div><a className="arrow-link" href="https://www.google.com/maps/search/?api=1&query=Suneka%2C+Kenya" target="_blank" rel="noreferrer">Open in Google Maps <span aria-hidden="true">↗</span></a></div>
      <div className="contact-map-frame"><iframe title="Map of Suneka, Kenya" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7979.078210068652!2d34.709072!3d-0.6778493999999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182b3a21ae408bbf%3A0xed4ba4596a2bbd04!2sSuneka!5e0!3m2!1sen!2ske!4v1797107934991!5m2!1sen!2ske" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div>
      <p className="contact-map-caption"></p>
    </section>
    <section className="contact-cta wrap"><div><Eyebrow>Need service information?</Eyebrow><h2>Explore the care guide.</h2><p>Review draft care information and contact the hospital to confirm availability.</p></div><ArrowLink href="/services">View services</ArrowLink></section>
  </>;
}
