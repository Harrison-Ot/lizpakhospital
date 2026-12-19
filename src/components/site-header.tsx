"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { hospital } from "@/content/hospital";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return <header className="site-header"><div className="wrap nav-wrap">
    <Link href="/" className="brand" aria-label="Lizpak Hospital home" onClick={() => setMenuOpen(false)}><span className="brand-symbol">LP</span><span className="brand-wordmark"><strong>LIZPAK</strong><small>HOSPITAL · SUNEKA</small></span></Link>
    <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="site-navigation" onClick={() => setMenuOpen(!menuOpen)}><span className="sr-only">{menuOpen ? "Close navigation menu" : "Open navigation menu"}</span><span className={`menu-icon${menuOpen ? " is-open" : ""}`}><i /><i /></span></button>
    <nav className={`main-nav${menuOpen ? " nav-open" : ""}`} id="site-navigation" aria-label="Main navigation">{hospital.navigation.map((item) => { const isActive = item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`); return <Link key={item.href} href={item.href} aria-current={isActive ? "page" : undefined} className={isActive ? "is-active" : undefined} onClick={() => setMenuOpen(false)}>{item.label}</Link>; })}<Link className={`nav-contact${pathname === "/contact" ? " is-active" : ""}`} href="/contact" aria-current={pathname === "/contact" ? "page" : undefined} onClick={() => setMenuOpen(false)}>Get in touch <span aria-hidden="true">↗</span></Link></nav>
  </div></header>;
}
