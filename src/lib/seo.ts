import { site, services, areas, faqs } from "../data/site";

export type Seo = { title: string; description: string; path: string; noindex?: boolean };

const home: Seo = {
  title: "Cleaning Services in Westlake, OH | Cleanse Cleaning Company",
  description: "Explore residential and commercial cleaning services from Cleanse Cleaning Company in Westlake, Ohio and its listed Northeast Ohio service areas.",
  path: "/"
};

export function getSeo(path: string): Seo {
  if (path === "/") return home;
  if (path === "/privacy") return { title: "Privacy Placeholder | Cleanse Cleaning Company", description: "Privacy information placeholder pending client review and approval.", path, noindex: true };
  if (path === "/accessibility") return { title: "Accessibility Placeholder | Cleanse Cleaning Company", description: "Accessibility information placeholder pending client review and approval.", path, noindex: true };
  if (path === "/about") return { title: "About Cleanse Cleaning Company | Westlake, OH", description: "Learn about Cleanse Cleaning Company and its residential and commercial cleaning services in the Westlake, Ohio area.", path };
  if (path === "/services") return { title: "Residential & Commercial Cleaning Services | Cleanse", description: "Explore recurring, deep, move-in/move-out, residential and commercial cleaning services from Cleanse Cleaning Company.", path };
  const service = services.find(s => path === `/services/${s.slug}`);
  if (service) return { title: `${service.name} in Westlake, OH | Cleanse Cleaning`, description: `${service.description.slice(0, 130).trim()} Learn more and request a quote from Cleanse Cleaning Company.`, path };
  if (path === "/areas") return { title: "Cleaning Service Areas in Northeast Ohio | Cleanse", description: "See the Ohio communities listed in Cleanse Cleaning Company's target service area and confirm coverage for your address.", path };
  const area = areas.find(a => path === `/areas/${a.slug}`);
  if (area) return { title: `${area.title} | Cleanse Cleaning Company`, description: `${area.intro.slice(0, 135).trim()} Request a cleaning quote from Cleanse.`, path };
  const pages: Record<string, Seo> = {
    "/reviews": { title: "Customer Reviews | Cleanse Cleaning Company", description: "Review information supplied for Cleanse Cleaning Company. Genuine customer review content is pending client approval.", path },
    "/faq": { title: "Cleaning Service FAQs | Cleanse Cleaning Company", description: "Find answers to common questions about cleaning services, quote requests and service-area coverage.", path },
    "/get-a-quote": { title: "Request a Cleaning Quote | Cleanse Cleaning Company", description: "Tell Cleanse about your home or business cleaning needs in Westlake and its listed Ohio service areas.", path },
    "/contact": { title: "Contact Cleanse Cleaning Company | Westlake, OH", description: "Find contact placeholders and request information from Cleanse Cleaning Company in Westlake, Ohio.", path },
    "/about": { title: "About Cleanse Cleaning Company | Westlake, OH", description: "Learn about Cleanse Cleaning Company and its residential and commercial cleaning services in the Westlake, Ohio area.", path }
  };
  if (pages[path]) return pages[path];
  return { title: "Page Not Found | Cleanse Cleaning Company", description: "The page you requested could not be found.", path, noindex: true };
}

export function schemaFor(path: string) {
  const base = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.canonicalBase,
    description: "Residential and commercial cleaning company in Westlake, Ohio."
  };
  const area = areas.find(a => path === `/areas/${a.slug}`);
  const service = services.find(s => path === `/services/${s.slug}`);
  const graph: object[] = [base];
  if (path === "/" || path === "/contact" || path === "/areas" || !!area) {
    graph.push({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": `${site.canonicalBase}/#business`,
      name: site.name,
      url: site.canonicalBase,
      description: "Residential and commercial cleaning company in Westlake, Ohio.",
      areaServed: ["Westlake, Ohio", "Avon, Ohio", "Cleveland, Ohio", "Aurora, Ohio", "Akron, Ohio", "Barberton, Ohio"].map(name => ({ "@type": "City", name })),
      address: {
        "@type": "PostalAddress",
        streetAddress: "[VERIFY: street address]",
        addressLocality: "Westlake",
        addressRegion: "OH",
        postalCode: "[VERIFY: ZIP]",
        addressCountry: "US"
      },
      telephone: "[VERIFY: business phone]",
      email: "[VERIFY: business email]"
    });
  }
  if (service) {
    graph.push({
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.name,
      serviceType: service.name,
      provider: { "@type": "Organization", name: site.name, url: site.canonicalBase },
      areaServed: ["Westlake, Ohio", "Avon, Ohio", "Cleveland, Ohio", "Aurora, Ohio", "Akron, Ohio", "Barberton, Ohio"]
    });
  }
  const breadcrumbItems = [{ name: "Home", url: "/" }];
  if (path.startsWith("/services/")) breadcrumbItems.push({ name: "Services", url: "/services" }, { name: service?.name || "Service", url: path });
  else if (area) breadcrumbItems.push({ name: "Areas We Serve", url: "/areas" }, { name: area.name, url: path });
  else if (path !== "/") breadcrumbItems.push({ name: path.split("/").filter(Boolean).pop()?.replaceAll("-", " ") || "", url: path });
  if (path !== "/") graph.push({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: `${site.canonicalBase}${item.url}` }))
  });
  return graph;
}
