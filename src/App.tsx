import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Layout } from "./components/Layout";
import { HomePage, ServicesPage, ServicePage, AreasPage, AreaPage, AboutPage, ReviewsPage, FAQPage, QuotePage, ContactPage, SeoDashboard, LegalPlaceholderPage } from "./pages/Pages";
import { areas, services } from "./data/site";
import { NotFoundPage } from "./pages/NotFound";
import { getSeo, schemaFor } from "./lib/seo";

function SeoHead() {
  const location = useLocation();
  const path = location.pathname.replace(/\/$/, "") || "/";
  const seo = getSeo(path);
  useEffect(() => {
    document.title = seo.title;
    const set = (name:string, content:string, attr="name") => {
      let el = document.head.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
      if(!el){el=document.createElement("meta");el.setAttribute(attr,name);document.head.appendChild(el);}
      el.content=content;
    };
    set("description",seo.description);
    set("robots",seo.noindex?"noindex,follow":"index,follow");
    set("og:title",seo.title,"property"); set("og:description",seo.description,"property"); set("og:type","website","property");
    let canonical=document.querySelector('link[rel="canonical"]') as HTMLLinkElement|null;
    if(!canonical){canonical=document.createElement("link");canonical.rel="canonical";document.head.appendChild(canonical);}
    canonical.href=`https://www.example.com${path}`;
    const oldScript=document.getElementById("page-schema");
    if(oldScript)oldScript.remove();
    const schemaScript=document.createElement("script") as HTMLScriptElement;schemaScript.id="page-schema";schemaScript.type="application/ld+json";schemaScript.text=JSON.stringify(schemaFor(path));document.head.appendChild(schemaScript);
  },[path,seo.title,seo.description,seo.noindex]);
  return null;
}

export default function App() {
  return <><SeoHead/><Routes><Route element={<Layout/>}>
    <Route path="/" element={<HomePage/>}/>
    <Route path="/about" element={<AboutPage/>}/>
    <Route path="/services" element={<ServicesPage/>}/>
    {services.map(s=><Route key={s.slug} path={`/services/${s.slug}`} element={<ServicePage slug={s.slug}/>}/>)}
    <Route path="/areas" element={<AreasPage/>}/>
    {areas.map(a=><Route key={a.slug} path={`/areas/${a.slug}`} element={<AreaPage slug={a.slug}/>}/>)}
    <Route path="/reviews" element={<ReviewsPage/>}/>
    <Route path="/faq" element={<FAQPage/>}/>
    <Route path="/get-a-quote" element={<QuotePage/>}/>
    <Route path="/contact" element={<ContactPage/>}/>
    <Route path="/privacy" element={<LegalPlaceholderPage kind="privacy"/>}/>
    <Route path="/accessibility" element={<LegalPlaceholderPage kind="accessibility"/>}/>
    <Route path="/dev/seo-audit" element={<SeoDashboard/>}/>
    <Route path="*" element={<NotFoundPage/>}/>
  </Route></Routes></>;
}
