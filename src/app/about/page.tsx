import Image from "next/image";
import { ContactCta, Eyebrow, PageIntro, SectionTitle } from "@/components/ui";
import { hospital, presentationSettings } from "@/content/hospital";

export const metadata = { title: "About Lizpak Hospital", description: "A welcome and sample story for Lizpak Hospital in Suneka, Kisii County." };

export default function AboutPage() {
  return <>
    <PageIntro eyebrow="About Lizpak Hospital" title={<>A place for care, <em>close to home.</em></>}>{hospital.about.introduction}</PageIntro>
    <div className="page-banner wrap"><Image src="/images/hallway.jpg" alt="Illustrative hospital corridor used for the client presentation" fill priority sizes="100vw" className="cover" /><span className="page-banner-label">Presentation image · Suneka, Kisii County</span></div>
    <section className="about-story wrap section-pad"><div><Eyebrow>{presentationSettings.isDemo ? "Sample story · client presentation" : "Our introduction"}</Eyebrow><SectionTitle>Care begins with a <em>conversation.</em></SectionTitle></div><div className="about-story-copy"><p>{hospital.about.story}</p><p>{hospital.about.continuation}</p><span className="about-signature">With care, Lizpak</span></div></section>
    <section className="about-purpose wrap section-pad">
      <div className="about-purpose-heading"><Eyebrow>{presentationSettings.isDemo ? "Our purpose · sample draft" : "Our purpose"}</Eyebrow><SectionTitle>A shared sense of <em>purpose.</em></SectionTitle><p>Mission, vision, and values shape the kind of welcome and care we hope to offer.</p>{presentationSettings.isDemo && <span className="sample-copy-note">Draft for Lizpak review · edit in src/content/hospital.ts</span>}</div>
      <div className="purpose-statements"><article className="purpose-statement"><span className="purpose-index">01 / MISSION</span><h3>Our mission</h3><p>{hospital.about.mission}</p></article><article className="purpose-statement"><span className="purpose-index">02 / VISION</span><h3>Our vision</h3><p>{hospital.about.vision}</p></article></div>
      <div className="core-values-heading"><Eyebrow>What guides us</Eyebrow><h3>Our core values</h3><p>Principles for how we listen, communicate, and care.</p></div>
      <div className="core-values-grid">{hospital.about.coreValues.map((value,index)=><article className="core-value-card" key={value.name}><span>{String(index+1).padStart(2,"0")}</span><h4>{value.name}</h4><p>{value.description}</p></article>)}</div>
    </section>
    <section className="leadership-section wrap section-pad">
      <div className="leadership-heading"><div><Eyebrow>{presentationSettings.isDemo ? "Leadership · sample profiles" : "Our leadership"}</Eyebrow><SectionTitle>People behind <em>the purpose.</em></SectionTitle></div><p>Meet the people guiding the hospital’s work and the experience of care.</p></div>
      {presentationSettings.isDemo && <p className="leadership-sample-note">Names, roles, biographies, and portraits are placeholders based on the supplied draft structure. Replace them with Lizpak-approved leadership details before publishing.</p>}
      <div className="leadership-grid">{hospital.about.leadership.map((person,index)=><article className="leader-card" key={person.name}><div className="leader-photo"><Image src={person.image} alt={person.imageAlt} fill sizes="(max-width: 760px) 90vw, 42vw" className="cover" /><span className="leader-index">0{index+1}</span></div><div className="leader-copy"><span className="leader-role">{person.role}</span><h3>{person.name}</h3><p>{person.introduction}</p><div className="leader-focus"><span>AREAS OF FOCUS</span><p>{person.focus}</p></div></div></article>)}</div>
    </section>
    <section className="wrap"><Eyebrow>Spaces & surroundings</Eyebrow><SectionTitle>A sense of <em>place.</em></SectionTitle><div className="story-photo-row"><figure><Image src="/images/IM1.jpg" alt="Illustrative hospital ward with beds and blue curtains" fill sizes="(max-width: 760px) 45vw, 40vw" className="cover" /><figcaption>Illustrative care space</figcaption></figure><figure><Image src="/images/LABARATORY2.jpg" alt="Illustrative laboratory workspace" fill sizes="(max-width: 760px) 45vw, 40vw" className="cover" /><figcaption>Illustrative presentation image</figcaption></figure></div></section>
    <div className="section-pad"><ContactCta title="A question about the hospital?" /></div>
  </>;
}
