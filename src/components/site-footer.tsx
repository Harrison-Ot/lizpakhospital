import Link from "next/link";
import { hospital } from "@/content/hospital";

async function CurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

export function SiteFooter() {
  return <footer className="site-footer"><div className="wrap footer-main"><div className="footer-brand"><Link href="/" className="brand brand-light"><span className="brand-symbol">LP</span><span className="brand-wordmark"><strong>LIZPAK</strong><small>HOSPITAL · SUNEKA</small></span></Link><p>{hospital.description}</p><span className="footer-place">{hospital.location.town}, {hospital.location.county} · {hospital.location.country}</span></div><div className="footer-nav-group"><span className="footer-heading">EXPLORE</span>{hospital.navigation.slice(1).map(item => <Link href={item.href} key={item.href}>{item.label}</Link>)}<Link href="/privacy">Privacy notice</Link></div><div className="footer-contact"><span className="footer-heading">GET IN TOUCH</span><p>For current service availability, directions, or general questions, contact the hospital team.</p><Link className="footer-contact-link" href="/contact">Contact Lizpak <span aria-hidden="true">↗</span></Link></div></div><div className="wrap footer-bottom"><span>© <CurrentYear /> Lizpak Hospital</span><span>Suneka · Kisii County · Kenya</span><span>Designed for care, close to home.</span></div></footer>;
}
