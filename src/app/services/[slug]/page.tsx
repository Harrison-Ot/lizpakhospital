import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactCta, Eyebrow } from "@/components/ui";
import { proposedServices } from "@/content/hospital";

export const instant = false;

export function generateStaticParams() { return proposedServices.map(({slug})=>({slug})); }

export async function generateMetadata({ params }: { params: Promise<{slug:string}> }) {
  const {slug}=await params;
  const service=proposedServices.find(item=>item.slug===slug);
  return service ? {title:service.name,description:`${service.shortDescription} Contact Lizpak Hospital to confirm current availability.`} : {title:"Service guide"};
}

export default async function ServiceDetailPage({ params }: { params: Promise<{slug:string}> }) {
  const {slug}=await params;
  const service=proposedServices.find(item=>item.slug===slug);
  if(!service) notFound();
  return <>
    <section className="page-intro wrap"><Eyebrow><Link href="/services">Services</Link> · Care guide</Eyebrow><div className="service-detail-hero"><div><h1 className="section-title">{service.name}</h1><span className="verification-chip detail-label">Proposed · availability needs confirmation</span></div><p>{service.shortDescription}</p></div></section>
    {service.image ? <div className="service-detail-image wrap"><Image src={service.image} alt="Illustrative image for this proposed care category" fill priority sizes="100vw" className="cover" /></div> : <div className="service-detail-image service-detail-placeholder wrap"><span>CARE GUIDE</span><small>{service.name}</small></div>}
    <section className="service-detail-copy wrap"><div className="notice-panel"><span className="notice-mark" aria-hidden="true">✳</span><p>This proposed care category is included for review. Its availability and specific details have not yet been confirmed by Lizpak Hospital. The overview below describes the category in general and may not reflect the hospital’s current services.</p></div><div className="service-explainer"><div><Eyebrow>About this care category</Eyebrow><h2>What this service can mean.</h2></div><div><p>{service.description}</p><p style={{ marginTop: 13 }}>Availability, scope, visit arrangements, fees, and required preparation can differ between facilities. Please confirm these details directly with the hospital before making plans.</p></div></div><div className="service-explainer service-questions"><div><Eyebrow>Before you travel</Eyebrow><h2>Questions to take with you.</h2><p>Use these as a starting point when you contact the hospital.</p></div><ul className="service-list">{service.visitQuestions.map((question)=><li key={question}>{question}</li>)}</ul></div><Link href="/services" className="arrow-link">Back to all care categories <span aria-hidden="true">↗</span></Link></section>
    <div className="section-pad"><ContactCta title="Ask the hospital about this service." /></div>
  </>;
}
