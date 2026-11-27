import { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu, X, Phone, ChevronDown, ArrowUpRight } from "lucide-react";
import { Logo } from "./Shared";
import { site, services, areas } from "../data/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [areasOpen, setAreasOpen] = useState(false);
  const location = useLocation();
  const close = () => { setOpen(false); setServicesOpen(false); setAreasOpen(false); };
  return <>
    <div className="topline"><div className="container topline-inner"><span>Thoughtful cleaning for homes and workplaces</span><span>Serving Westlake and listed Northeast Ohio communities</span></div></div>
    <header className="site-header">
      <div className="container header-inner">
        <Logo />
        <button className="mobile-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <nav className={`main-nav ${open ? "nav-open" : ""}`} aria-label="Main navigation">
          <NavLink to="/" onClick={close} end>Home</NavLink>
          <div className="nav-dropdown">
            <button className={location.pathname.startsWith("/services") ? "nav-active" : ""} onClick={() => { setServicesOpen(!servicesOpen); setAreasOpen(false); }} aria-expanded={servicesOpen}>Services <ChevronDown size={14} /></button>
            {servicesOpen && <div className="dropdown-panel">{services.map(s => <Link key={s.slug} to={`/services/${s.slug}`} onClick={close}>{s.name}<ArrowUpRight size={14} /></Link>)}<Link to="/services" onClick={close} className="dropdown-all">All services <ArrowUpRight size={14} /></Link></div>}
          </div>
          <div className="nav-dropdown">
            <button className={location.pathname.startsWith("/areas") ? "nav-active" : ""} onClick={() => { setAreasOpen(!areasOpen); setServicesOpen(false); }} aria-expanded={areasOpen}>Areas <ChevronDown size={14} /></button>
            {areasOpen && <div className="dropdown-panel">{areas.map(a => <Link key={a.slug} to={`/areas/${a.slug}`} onClick={close}>{a.name}, OH<ArrowUpRight size={14} /></Link>)}<Link to="/areas" onClick={close} className="dropdown-all">All areas <ArrowUpRight size={14} /></Link></div>}
          </div>
          <NavLink to="/about" onClick={close}>About</NavLink>
          <NavLink to="/reviews" onClick={close}>Reviews</NavLink>
          <NavLink to="/contact" onClick={close}>Contact</NavLink>
          <Link to="/get-a-quote" className="button button-primary nav-cta" onClick={close}>Get a free quote <ArrowUpRight size={16} /></Link>
        </nav>
      </div>
    </header>
  </>;
}

export function Footer() {
  return <footer className="site-footer">
    <div className="container footer-main">
      <div className="footer-brand"><Logo /><p>Professional residential and commercial cleaning services for homes and workplaces in Westlake and the listed Northeast Ohio service areas.</p><Link to="/get-a-quote" className="footer-cta">Start a quote <ArrowUpRight size={15} /></Link></div>
      <div><h4>Explore</h4><Link to="/about">About Cleanse</Link><Link to="/services">Cleaning services</Link><Link to="/reviews">Reviews</Link><Link to="/faq">FAQs</Link><Link to="/contact">Contact</Link></div>
      <div><h4>Services</h4>{services.map(s => <Link key={s.slug} to={`/services/${s.slug}`}>{s.name}</Link>)}</div>
      <div><h4>Service areas</h4>{areas.map(a => <Link key={a.slug} to={`/areas/${a.slug}`}>{a.name}, Ohio</Link>)}</div>
      <div className="footer-contact"><h4>Get in touch</h4><span>{site.phone}</span><span>{site.email}</span><span>{site.address}</span><p className="micro-note">Contact details are placeholders pending client confirmation.</p></div>
    </div>
    <div className="footer-bottom"><div className="container"><span>© {new Date().getFullYear()} Cleanse Cleaning Company. Demonstration prototype.</span><div><Link to="/privacy">Privacy placeholder</Link><Link to="/accessibility">Accessibility</Link><Link to="/dev/seo-audit" className="audit-link">SEO demo dashboard</Link></div></div></div>
  </footer>;
}

export function Layout() {
  return <><Header /><main><Outlet /></main><Footer /><Link to="/get-a-quote" className="mobile-sticky-cta">Request a free quote <ArrowUpRight size={17} /></Link></>;
}
