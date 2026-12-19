import Image from "next/image";
import { ContactCta, Eyebrow, PageIntro } from "@/components/ui";
import { hospital } from "@/content/hospital";

export const metadata = { title: "Patient Information", description: "Helpful visit information for patients and families planning to contact Lizpak Hospital in Suneka, Kisii County." };

const items = [
  { title: "Ask about your visit", body: "Contact the hospital before travelling to confirm current service availability, hours, directions, and any visit requirements." },
  { title: "Bring questions", body: "If you are enquiring about a particular service, write down your non-sensitive questions so you can ask the hospital team." },
  { title: "Check arrangements", body: "The supplied draft lists department hours and mentions SHA, private insurance, cash, and mobile money. Confirm current hours, payment and insurance arrangements, and visiting guidance with the hospital before relying on them." },
];

export default function PatientInformationPage() {
  return <><PageIntro eyebrow="Plan your visit" title={<>Helpful information, <em>all in one place.</em></>}>A few general pointers for getting in touch. Confirm current arrangements directly with the hospital before you travel.</PageIntro><section className="wrap section-pad patient-content" style={{paddingTop:0}}><div className="info-grid">{items.map((item,index)=><article className="info-item" key={item.title}><span className="section-number">0{index+1}</span><h2>{item.title}</h2><p>{item.body}</p></article>)}</div><div className="patient-visit-visual"><div className="patient-visit-photo"><Image src="/images/HOSPITAL ITEMS.jpg" alt="Illustrative hospital equipment" fill sizes="(max-width: 760px) 90vw, 38vw" className="cover" /></div><div><Eyebrow>Before you set out</Eyebrow><h2>A few details are worth checking first.</h2><p>Contact the hospital before travelling to confirm the arrangements that apply to your visit.</p><ul className="service-list">{hospital.patientInformation.beforeVisit.map((item)=><li key={item}>{item}</li>)}</ul></div></div><div className="notice-panel"><span className="notice-mark" aria-hidden="true">✳</span><p>{hospital.patientInformation.privacy}</p></div><div style={{marginTop:28}}><Eyebrow>Other details to confirm</Eyebrow><p style={{maxWidth:700,color:"var(--color-muted)",fontSize:12,lineHeight:1.9}}>Exact directions, current hours, appointment processes, payment options, insurance arrangements, and visiting guidance vary and should be checked with the hospital team before you travel.</p></div></section><div className="section-pad"><ContactCta title="Need to check something before you visit?" /></div></>;
}
