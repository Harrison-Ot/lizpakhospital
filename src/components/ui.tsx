import Link from "next/link";
import type { ReactNode } from "react";

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`eyebrow${light ? " eyebrow-light" : ""}`}><span className="eyebrow-mark" />{children}</p>;
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="section-title">{children}</h2>;
}

export function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link className="arrow-link" href={href}>{children}<span aria-hidden="true"> ↗</span></Link>;
}

export function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children: ReactNode }) {
  return <section className="page-intro wrap"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1><div className="page-intro-bottom"><p>{children}</p><span className="page-intro-index">SUNEK A<br />KISII COUNTY</span></div></section>;
}

export function ContactCta({ title = "Need a little more information?" }: { title?: string }) {
  return <section className="contact-cta wrap"><div><Eyebrow>We’re happy to help</Eyebrow><h2>{title}</h2><p>Contact the hospital for directions, service availability, or general enquiries.</p></div><ArrowLink href="/contact">Get in touch</ArrowLink></section>;
}
