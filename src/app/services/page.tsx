import Image from "next/image";
import Link from "next/link";
import { ContactCta, Eyebrow, PageIntro } from "@/components/ui";
import { proposedServices } from "@/content/hospital";

export const metadata = { title: "Services", description: "Explore proposed care categories for Lizpak Hospital in Suneka. Contact the hospital to confirm which services are currently available." };

export default function ServicesPage() {
  return <>
    <PageIntro eyebrow="Services & care" title={<>Here for life’s <em>many moments.</em></>}>Explore common hospital service areas in our care guide. Contact the hospital to confirm which services are currently available and to ask about visit arrangements.</PageIntro>
    <section className="wrap services-listing"><div className="notice-panel"><span className="notice-mark" aria-hidden="true">✳</span><p><strong>A note on availability.</strong> This guide uses draft service information supplied for Lizpak Hospital. Hospital management should confirm each service, its scope, and current arrangements before this information is relied on. Please contact the hospital before planning your visit.</p></div>
      <div className="service-explainer"><div><Eyebrow>A useful place to start</Eyebrow><h2>Understand the words. Know what to ask.</h2></div><div><p>Hospital service names can cover different things from one facility to another. This guide explains what each category commonly refers to, then gives you practical questions to ask Lizpak. It does not confirm that a listed service is available at this hospital.</p><p style={{ marginTop: 13 }}>Choose a category below to read its longer guide. If you need urgent medical help, contact local emergency services or go to a facility you know can assist.</p></div></div>
      <div className="service-list-heading"><div><Eyebrow>Service guide · for review</Eyebrow><h2 className="section-title">Care categories</h2></div><p>Draft care categories, each with a plain-language overview and questions for your conversation with the hospital.</p></div>
      <div className="services-catalog">{proposedServices.map((service,index)=><Link className="service-card" href={`/services/${service.slug}`} key={service.slug}><div className="service-card-top"><span className="service-card-number">{String(index+1).padStart(2,"0")}</span><span className="verification-chip">Proposed · confirm availability</span></div>{service.image ? <div className="service-card-image"><Image src={service.image} alt="" fill sizes="(max-width: 760px) 44vw, 27vw" className="cover" /></div> : <div className="service-card-image service-image-placeholder"><span>CARE GUIDE</span><small>{String(index+1).padStart(2,"0")}</small></div>}<h2>{service.name}</h2><p>{service.shortDescription}</p><span className="arrow-link">View care guide <span aria-hidden="true">↗</span></span></Link>)}</div>
    </section>
    <div className="section-pad"><ContactCta title="Want to ask about a service?" /></div>
  </>;
}
