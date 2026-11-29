"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { label: "MOTORCYCLE TOURS", href: "/motorcycle-tours" },
  { label: "CAR & JEEP SAFARIS", href: "/car-jeep-safaris" },
  { label: "OFF-ROAD TRAINING", href: "/off-road-training" },
  { label: "PRIVATE EXPERIENCES", href: "/private-experiences" },
  { label: "OEM BRANDS", href: "/oem-brands" },
  { label: "ABOUT", href: "/about" },
  { label: "CONTACT US", href: "/contact-us" },
];

const whatsapp = "https://wa.me/919356378178?text=Hello%20Crossborder%20Adventures!";

function InstagramIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.7"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.7"/><circle cx="17.5" cy="6.7" r="1" fill="currentColor"/></svg>;
}
function WhatsAppIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.3 11.7a8.2 8.2 0 0 1-12.1 7.2L3 20l1.2-4.8a8.2 8.2 0 1 1 16.1-3.5Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/><path d="M8.4 7.8c.2-.4.4-.4.7-.4h.4c.2 0 .3.1.4.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.2.2-.2.4 0 .6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.7-.7c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.2.3.4 0 .3-.2 1.1-.7 1.5-.5.4-1.1.6-1.8.5-.7-.1-1.6-.4-2.8-1.2-1.4-.9-2.4-2.1-2.9-3-.5-.9-.7-1.7-.6-2.3.1-.6.5-1.1.8-1.3Z" fill="currentColor"/></svg>;
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <>
      <header className="topbar">
        <a className="wordmark wordmark-header" href="/" aria-label="Crossborder Adventures home">
          <img className="wordmark-logo" src="/MASTER%20LOGO%201.png" alt="Crossborder Adventures" />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => <a key={link.href} className={pathname === link.href ? "active" : ""} href={link.href}>{link.label}</a>)}
        </nav>
        <div className="nav-social" aria-label="Social and messaging links">
          <a href="https://www.instagram.com/crossborderadventures/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><InstagramIcon /></a>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WhatsAppIcon /></a>
        </div>
        <button className="menu" onClick={() => setOpen(!open)} aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open}>{open ? "×" : "☰"}</button>
      </header>
      {open && <nav className="mobile-nav" aria-label="Mobile navigation">
        {links.map((link) => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}
        <div className="mobile-nav-social">
          <a href="https://www.instagram.com/crossborderadventures/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><InstagramIcon /> INSTAGRAM</a>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WhatsAppIcon /> WHATSAPP</a>
        </div>
      </nav>}
    </>
  );
}
