import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, CheckCircle2, ChevronDown } from "lucide-react";
import { areas, services, site } from "../data/site";

export function Logo() {
  return <Link to="/" className="brand" aria-label="Cleanse Cleaning Company home">
    <span className="brand-mark"><Sparkles size={21} strokeWidth={1.8} /></span>
    <span className="brand-copy"><strong>cleanse</strong><small>CLEANING COMPANY</small></span>
  </Link>;
}

export function ButtonLink({ to, children, variant = "primary" }: { to: string; children: React.ReactNode; variant?: "primary" | "secondary" | "light" }) {
  return <Link className={`button button-${variant}`} to={to}>{children}<ArrowRight size={17} /></Link>;
}

export function SectionHeading({ eyebrow, title, copy, center = false }: { eyebrow: string; title: string; copy?: string; center?: boolean }) {
  return <div className={`section-heading ${center ? "center" : ""}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div>;
}

export function TrustStrip() {
  return <section className="trust-strip" aria-label="Business information supplied for this prototype">
    <div className="trust-inner">
      <div className="trust-intro"><span className="eyebrow">A confident first step</span><strong>Cleaning support, made simpler.</strong></div>
      {site.trust.map((item) => <div className="trust-item" key={item.label + item.value}><strong>{item.value}</strong><span>{item.label}</span></div>)}
    </div>
    <p className="micro-note">*Business-provided claims in the project brief; not independently verified. Confirm current profile details and credential status before publication.</p>
  </section>;
}

export function ServiceCard({ service }: { service: typeof services[number] }) {
  return <Link to={`/services/${service.slug}`} className="service-card">
    <img src={service.image} alt={`${service.name} cleaning service`} loading="lazy" />
    <div className="service-card-body"><span className="card-kicker">CLEANING SERVICE</span><h3>{service.name}</h3><p>{service.short}</p><span className="text-link">Explore service <ArrowRight size={15} /></span></div>
  </Link>;
}

export function AreaGrid() {
  return <div className="area-grid">{areas.map((area, i) => <Link className="area-link" to={`/areas/${area.slug}`} key={area.slug}><span className="area-number">0{i + 1}</span><span><strong>{area.name}</strong><small>Ohio</small></span><ArrowRight size={18} /></Link>)}</div>;
}

export function CTA({ title = "Ready for a cleaner space?", copy = "Tell us a little about your home or business and the cleaning support you have in mind." }: { title?: string; copy?: string }) {
  return <section className="cta-band"><div><span className="eyebrow eyebrow-light">LET'S GET STARTED</span><h2>{title}</h2><p>{copy}</p></div><ButtonLink to="/get-a-quote" variant="light">Request a free quote</ButtonLink></section>;
}

export function Breadcrumbs({ items }: { items: { name: string; to?: string }[] }) {
  return <nav className="breadcrumbs" aria-label="Breadcrumb"><Link to="/">Home</Link>{items.map((item, i) => <span key={item.name}><ChevronDown size={13} className="crumb-chevron" />{item.to ? <Link to={item.to}>{item.name}</Link> : <span aria-current="page">{item.name}</span>}</span>)}</nav>;
}

export function BulletList({ items }: { items: string[] }) {
  return <ul className="check-list">{items.map(item => <li key={item}><CheckCircle2 size={18} />{item}</li>)}</ul>;
}
