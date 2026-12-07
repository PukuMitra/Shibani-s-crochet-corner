import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, MessageCircle, MapPin, Instagram } from "lucide-react";
import { waLink, PHONE_DISPLAY, INSTAGRAM_URL } from "../utils/whatsapp";
import { categories } from "../data/categories";

const links = [["/", "Home"], ["/shop", "Shop"], ["/about", "About"], ["/gallery", "Gallery"], ["/custom-orders", "Custom Orders"], ["/contact", "Contact"]];

export function Navbar() {
  const [open, setOpen] = useState(false); const [scrolled, setScrolled] = useState(false); const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => { const f = () => setScrolled(window.scrollY > 8); f(); window.addEventListener("scroll", f); return () => window.removeEventListener("scroll", f); }, []);
  return (<header className={`nav ${scrolled ? "scrolled" : ""}`}>
    <div className="wrap nav-in">
      <Link to="/" className="brand" aria-label="Shibani's Crochet Corner home"><img src="/logo/shibanis-logo.png" alt="" width="44" height="44" /><span>Shibani's Crochet Corner</span></Link>
      <nav className={`links ${open ? "open" : ""}`} aria-label="Main">
        {links.map(([to, label]) => <NavLink key={to} to={to} end={to === "/"}>{label}</NavLink>)}
        <a className="btn small wa" href={waLink("Hello Shibani's Crochet Corner! I'd like to know more about your handmade crochet creations.")} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} /> Order on WhatsApp</a>
      </nav>
      <button className="burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
  </header>);
}
export function FloatingWhatsApp() {
  return (<a className="float-wa" href={waLink("Hello Shibani's Crochet Corner!")} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><MessageCircle /></a>);
}
export function Footer() {
  return (<footer className="footer"><div className="wrap fgrid">
    <div><img src="/logo/shibanis-logo.png" alt="Shibani's Crochet Corner logo" width="80" height="80" loading="lazy" />
      <p>Handmade crochet creations, made with care, creativity and a personal touch.</p></div>
    <div><h4>Quick Links</h4>{links.map(([to, l]) => <Link key={to} to={to}>{l}</Link>)}</div>
    <div><h4>Categories</h4>{categories.map((c) => <Link key={c.name} to={`/shop?cat=${encodeURIComponent(c.name)}`}>{c.name}</Link>)}</div>
    <div><h4>Get in Touch</h4>
      <a href={waLink("Hello Shibani's Crochet Corner!")} target="_blank" rel="noopener noreferrer"><MessageCircle size={15} /> {PHONE_DISPLAY}</a>
      <span className="loc"><MapPin size={15} /> Jhargram, West Bengal, India</span>
      {INSTAGRAM_URL && <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"><Instagram size={15} /> Instagram</a>}</div>
  </div>
  <div className="yarn" aria-hidden="true" />
  <p className="copy">© 2026 Shibani's Crochet Corner. Handmade with love.</p></footer>);
}
