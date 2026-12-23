import Image from "next/image";
import Link from "next/link";
import { ArrowLink, Eyebrow, SectionTitle } from "@/components/ui";
import { VideoStories } from "@/components/video-stories";
import { presentationVideos, proposedServices } from "@/content/hospital";

export default function Home() {
  return <>
    <section className="hero wrap">
      <div className="hero-copy">
        <span className="script-note">a warm welcome</span>
        <h1>Care, close to <em>home.</em></h1>
        <p className="hero-intro">Compassionate, affordable, and reliable medical care for Suneka and the greater Kisii community.</p>
        <div className="hero-actions"><Link className="button button-dark" href="/contact">Get in touch <span aria-hidden="true">↗</span></Link><Link className="text-link" href="/services">Explore services <span aria-hidden="true">→</span></Link></div>
      </div>
      <div className="hero-visual">
        <div className="hero-image-frame"><Image src="/images/DOCTOR2.jpg" alt="Illustrative healthcare professional in a white coat" fill priority sizes="(max-width: 760px) 90vw, 43vw" className="cover hero-doctor" /></div>
        <div className="hero-image-secondary"><Image src="/images/IM1.jpg" alt="Illustrative hospital ward with beds and blue curtains" fill sizes="(max-width: 760px) 45vw, 20vw" className="cover" /></div>
        <div className="hero-seal" aria-label="Lizpak Hospital, Suneka"><span>LP</span><small>CARE, CLOSE<br />TO HOME</small></div>
      </div>
    </section>

    <section className="location-band" aria-label="Hospital location"><div className="wrap location-inner"><span className="location-label">FIND US</span><span className="location-name">Suneka, Kisii County</span><span className="location-note">Ask the hospital to confirm directions and current service availability.</span><Link href="/contact" className="location-link">Get in touch <span aria-hidden="true">↗</span></Link></div></section>

    <section className="wrap promise-strip" aria-label="What you can find on this website"><div className="promise-item"><span className="promise-number">01</span><span className="promise-copy"><strong>Get to know Lizpak</strong><small>A clear introduction to the hospital and its location.</small></span></div><div className="promise-item"><span className="promise-number">02</span><span className="promise-copy"><strong>Explore the care guide</strong><small>Browse service and categories and questions to ask.</small></span></div><div className="promise-item"><span className="promise-number">03</span><span className="promise-copy"><strong>Prepare your visit</strong><small>Find practical pointers before you contact the hospital.</small></span></div></section>

    <section className="intro-section wrap section-pad"><div className="intro-aside"><Eyebrow>A little about Lizpak</Eyebrow><span className="vertical-note">01 — A WELCOME</span></div><div className="intro-main"><SectionTitle>Good care starts with <em>feeling welcome.</em></SectionTitle><p className="intro-body">Lizpak Hospital serves Suneka and the greater Kisii community with a compassionate, affordable, and community-centred approach to healthcare.</p><ArrowLink href="/about">Read the Lizpak story</ArrowLink></div><div className="intro-image"><Image src="/images/DOCTOR1.jpg" alt="Illustrative portrait of a healthcare professional" fill sizes="(max-width: 760px) 90vw, 32vw" className="cover" /><span className="image-index">Presentation image</span></div></section>

    <section className="hospital-story wrap"><div className="hospital-story-photo"><Image src="/images/hallway.jpg" alt="A bright hospital corridor, shown as presentation imagery" fill sizes="(max-width: 760px) 90vw, 54vw" className="cover" /><span className="story-photo-caption">A welcoming environment, imagined for Lizpak</span></div><div className="hospital-story-copy"><Eyebrow>A thoughtful welcome</Eyebrow><h2>Care, close to home.</h2><p>Lizpak Hospital was established to bring accessible healthcare closer to people in Suneka and surrounding communities. The hospital?s draft introduction describes a community-centred approach that combines modern medical practice with personal care. Details about its history and facilities should be confirmed by management.</p><ArrowLink href="/about">Read the full story</ArrowLink><div className="hospital-story-detail"><Image src="/images/HOSPITAL ITEMS.jpg" alt="Illustrative healthcare equipment" fill sizes="(max-width: 760px) 35vw, 14vw" className="cover" /><span>Illustrative presentation image</span></div></div></section>

    <section className="services-preview section-pad"><div className="wrap"><div className="services-head"><div><Eyebrow>Explore the possibilities</Eyebrow><SectionTitle>Care for life’s <em>many moments.</em></SectionTitle></div><p>Explore draft information about care categories listed for Lizpak Hospital. Confirm services and current availability with the hospital before planning a visit.</p></div><div className="service-preview-grid">{proposedServices.slice(0,4).map((service,index)=><Link className="service-preview-item" href={`/services/${service.slug}`} key={service.slug}><div className="service-preview-photo">{service.image && <Image src={service.image} alt="" fill sizes="(max-width: 760px) 80px, 100px" className="cover" />}</div><span className="service-number">0{index+1}</span><span className="service-preview-text"><strong>{service.name}</strong><small>{service.shortDescription}</small></span><span className="service-arrow" aria-hidden="true">↗</span></Link>)}</div><div className="services-foot"><span>Service details are based on draft content and need hospital confirmation.</span><ArrowLink href="/services">Explore all services</ArrowLink></div></div></section>

    <section className="video-library"><div className="wrap"><div className="video-section-heading"><div><Eyebrow>Video stories</Eyebrow><h2 className="section-title">Let the hospital <em>tell its story.</em></h2></div><p>Sample spaces for an approved welcome and a short hospital tour. Add Lizpak videos at the paths shown below.</p></div><VideoStories videos={presentationVideos} /><p className="video-consent-note">Use footage approved by Lizpak Hospital. Obtain consent before including identifiable patients or staff.</p></div></section>

    <section className="visit-section wrap"><div className="visit-card"><div className="visit-stamp">SUNEKA<br /><span>·</span> KISII</div><Eyebrow light>We’re here to help you find your way</Eyebrow><h2>Have a question before your visit?</h2><p>Ask about directions, available services, opening hours, or visit arrangements.</p><Link className="button button-light" href="/patient-information">Plan your visit <span aria-hidden="true">↗</span></Link></div><div className="visit-photo"><Image src="/images/IM2.jpg" alt="Hospital ward and patient beds" fill sizes="(max-width: 760px) 90vw, 36vw" className="cover" /></div></section>
  </>;
}
