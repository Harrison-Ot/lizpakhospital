import Link from "next/link";
import { Eyebrow } from "@/components/ui";

export default function NotFound() {
  return <section className="not-found wrap"><Eyebrow>Page not found</Eyebrow><h1>Let’s find another way.</h1><p>The page you’re looking for may have moved. Head back to the Lizpak Hospital homepage or explore the service guide.</p><div className="hero-actions"><Link className="button button-dark" href="/">Back to home <span aria-hidden="true">↗</span></Link><Link className="text-link" href="/services">Explore services <span aria-hidden="true">→</span></Link></div></section>;
}
