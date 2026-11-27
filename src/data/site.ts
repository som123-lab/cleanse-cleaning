export const site = {
  name: "Cleanse Cleaning Company",
  city: "Westlake",
  region: "Ohio",
  country: "USA",
  phone: "[Business phone number]",
  email: "[Business email address]",
  address: "[Street address, Westlake, OH ZIP]",
  canonicalBase: "https://www.example.com",
  trust: [
    { value: "5.0", label: "Google profile rating*" },
    { value: "45", label: "Google reviews*" },
    { value: "Google Guaranteed", label: "Provided business credential*" },
    { value: "BBB Accredited", label: "Provided business credential*" }
  ]
};

export type Service = {
  slug: string;
  name: string;
  short: string;
  description: string;
  needs: string[];
  includes: string[];
  confirm: string;
  faqs: { q: string; a: string }[];
  image: string;
};

export const services: Service[] = [
  {
    slug: "recurring-cleaning",
    name: "Recurring Cleaning",
    short: "A more manageable rhythm for the spaces you use every day.",
    description: "A recurring cleaning visit can help keep everyday living and working spaces feeling orderly. Choose a routine that fits the space and discuss the areas that matter most with the Cleanse team.",
    needs: ["Keeping up with regular household tasks", "Maintaining a tidy home between busy weeks", "A consistent cleaning routine for a lived-in space"],
    includes: ["Kitchen and common-area attention", "Bathroom cleaning", "Dusting and surface care", "Floor care appropriate to the surfaces"],
    confirm: "Visit frequency, included rooms, supplies, access arrangements and any add-on tasks should be confirmed directly with the company.",
    faqs: [
      { q: "How often can recurring cleaning be scheduled?", a: "Ask Cleanse which visit frequencies are currently available and whether they suit your home or workplace." },
      { q: "Can I prioritize certain rooms?", a: "Share your priorities when requesting a quote so the company can confirm what can be accommodated." }
    ],
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=85"
  },
  {
    slug: "deep-cleaning",
    name: "Deep Cleaning",
    short: "A detailed clean for spaces that need extra attention.",
    description: "Deep cleaning is intended for customers looking for a more thorough reset than their regular upkeep. The scope should be tailored to the property's condition, surfaces and priorities.",
    needs: ["A seasonal or occasional home refresh", "Extra attention after a busy period", "Detail-focused cleaning before returning to a routine"],
    includes: ["Detailed attention to accessible surfaces", "Kitchen and bathroom focus", "Dust and buildup attention in agreed areas", "Floor care based on material and condition"],
    confirm: "Exact task lists, time estimates, exclusions, specialty-surface handling and pricing must be confirmed with Cleanse before booking.",
    faqs: [
      { q: "Is deep cleaning different from recurring cleaning?", a: "It generally involves a more detailed scope. Ask Cleanse to explain the difference between its available service options." },
      { q: "Does deep cleaning include inside appliances?", a: "The brief does not specify appliance-interior services. Confirm availability and any additional cost directly with the company." }
    ],
    image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=1200&q=85"
  },
  {
    slug: "move-in-move-out-cleaning",
    name: "Move-In / Move-Out Cleaning",
    short: "A fresh-start clean for the transition between homes.",
    description: "Moving creates a long checklist. A move-related cleaning visit can help prepare an empty or nearly empty property for its next chapter. Discuss the property's condition and timing before arranging service.",
    needs: ["Preparing a home before moving in", "Cleaning after furniture and belongings are removed", "Coordinating cleaning around a move date"],
    includes: ["Agreed room-by-room cleaning priorities", "Kitchen and bathroom attention", "Accessible surface and floor care", "A scope based on the property's condition"],
    confirm: "Confirm whether the property must be empty, the service area, key handoff logistics, requested date, and the exact move-clean checklist.",
    faqs: [
      { q: "Should the property be empty?", a: "Ask Cleanse what condition the property should be in for the requested service." },
      { q: "Can I book around a closing or move date?", a: "Share your target date early. Availability and scheduling are confirmed directly by the company." }
    ],
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85"
  },
  {
    slug: "commercial-cleaning",
    name: "Commercial Cleaning",
    short: "Cleaning support shaped around your business environment.",
    description: "Cleanse lists commercial cleaning among its services. The right scope depends on the type of facility, occupancy, operating hours and cleaning priorities.",
    needs: ["Maintaining shared business spaces", "Cleaning offices or customer-facing areas", "Discussing a planned cleaning schedule"],
    includes: ["A review of the spaces and priorities", "Common-area and surface cleaning discussion", "Restroom and break-area requirements", "A proposed scope based on the facility"],
    confirm: "Facility types served, insurance requirements, staffing, schedules, supplies, service frequency and contract terms require direct confirmation.",
    faqs: [
      { q: "What types of businesses can request a quote?", a: "Describe your facility and its needs so Cleanse can confirm whether it is a fit." },
      { q: "Can cleaning happen outside business hours?", a: "After-hours availability is not specified in the brief. Confirm scheduling options directly." }
    ],
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85"
  }
];

export type Area = {
  slug: string;
  name: string;
  title: string;
  intro: string;
  context: string;
  questions: { q: string; a: string }[];
  research: string[];
};

export const areas: Area[] = [
  {
    slug: "westlake-oh",
    name: "Westlake",
    title: "Cleaning Services in Westlake, Ohio",
    intro: "Cleanse Cleaning Company is based in the Westlake, Ohio area and lists residential and commercial cleaning among its services. Tell us about your property, priorities and preferred timing to start a conversation about a cleaning plan.",
    context: "For Westlake customers, a useful quote starts with the kind of space, the rooms or work areas involved, and the level of cleaning needed. Share those details so the team can confirm scope and availability.",
    questions: [
      { q: "What cleaning services can I ask about in Westlake?", a: "The project brief lists residential, recurring, deep, move-in/move-out and commercial cleaning. Confirm the current service scope with Cleanse." },
      { q: "How do I request a Westlake cleaning quote?", a: "Use the quote form and include your ZIP code, property type and cleaning priorities. The prototype form does not transmit information." }
    ],
    research: ["Confirm exact Westlake ZIP codes served", "Verify business address and service-area boundaries", "Collect approved local project photos or service examples"]
  },
  {
    slug: "avon-oh",
    name: "Avon",
    title: "Cleaning Services in Avon, Ohio",
    intro: "Looking for cleaning services in Avon, Ohio? Cleanse Cleaning Company lists Avon among its target service areas. Start with the type of property, the cleaning tasks you have in mind and the timing you are working toward.",
    context: "A helpful Avon service inquiry should outline whether the request is for a home or business, whether it is a one-time or recurring need, and any areas that need special attention.",
    questions: [
      { q: "Does Cleanse offer residential and commercial cleaning in Avon?", a: "Both residential and commercial cleaning are listed in the project brief, and Avon is a target service area. Confirm current coverage and availability directly." },
      { q: "Can I request a one-time clean in Avon?", a: "Deep cleaning and move-related cleaning are listed services. Ask Cleanse which one-time options are currently available." }
    ],
    research: ["Verify Avon coverage and ZIP codes", "Confirm travel or minimum-service requirements, if any", "Add genuine Avon project imagery only with permission"]
  },
  {
    slug: "cleveland-oh",
    name: "Cleveland",
    title: "Cleaning Services in Cleveland, Ohio",
    intro: "Cleanse Cleaning Company identifies Cleveland as a target service area. If you are comparing cleaning options for a home or commercial space, describe the property's location, size and priorities to help the team assess your request.",
    context: "Cleveland includes a wide range of property and business settings. A useful service page should be expanded with the specific areas and property types Cleanse confirms it can serve.",
    questions: [
      { q: "Which parts of Cleveland does Cleanse serve?", a: "Specific neighborhoods and ZIP codes have not been verified in the project brief. Contact the company to confirm coverage." },
      { q: "Can businesses in Cleveland request cleaning?", a: "Commercial cleaning is listed as a service. Facility type, schedule and service availability should be confirmed." }
    ],
    research: ["Confirm Cleveland service boundaries and neighborhoods", "Verify whether downtown and surrounding areas are covered", "Gather approved commercial/residential project examples"]
  },
  {
    slug: "aurora-oh",
    name: "Aurora",
    title: "Cleaning Services in Aurora, Ohio",
    intro: "Aurora, Ohio is included in Cleanse Cleaning Company's target service-area list. Share a few details about your home or facility and the type of cleaning you are considering to check whether the request is a fit.",
    context: "Before publishing detailed local claims, confirm the specific Aurora locations served and whether any service types have different coverage.",
    questions: [
      { q: "Is Aurora within Cleanse's service area?", a: "Aurora is listed as a target service area in the project brief. Confirm current coverage and availability with the company." },
      { q: "What should I include in my quote request?", a: "Include your property type, ZIP code, preferred service and any special priorities." }
    ],
    research: ["Confirm Aurora ZIP codes and coverage", "Verify service availability by service type", "Add locally relevant content only after client approval"]
  },
  {
    slug: "akron-oh",
    name: "Akron",
    title: "Cleaning Services in Akron, Ohio",
    intro: "Cleanse Cleaning Company lists Akron as a target service area. For a useful first conversation, outline whether you need residential or commercial cleaning, what kind of visit you have in mind and the location of the property.",
    context: "Because service logistics can vary across a broad area, confirm the exact Akron coverage and any scheduling considerations before committing to location-specific claims.",
    questions: [
      { q: "Does Cleanse currently serve Akron?", a: "Akron appears in the target service-area list supplied for this project. Confirm active coverage directly with the company." },
      { q: "Can I ask about recurring cleaning in Akron?", a: "Recurring cleaning is listed as a service. Ask the team to confirm whether your address and preferred frequency can be accommodated." }
    ],
    research: ["Confirm Akron coverage and ZIP codes", "Check travel and scheduling feasibility", "Confirm which service types are available in this area"]
  },
  {
    slug: "barberton-oh",
    name: "Barberton",
    title: "Cleaning Services in Barberton, Ohio",
    intro: "Barberton is included in the target service areas provided for Cleanse Cleaning Company. Tell the team about your property and cleaning goals so they can confirm whether service is available at your address.",
    context: "The final Barberton page should reflect verified service boundaries and the types of properties the company can support, rather than assuming every service is available at every address.",
    questions: [
      { q: "Is my Barberton address covered?", a: "Barberton is listed as a target service area, but exact address coverage has not been verified. Contact Cleanse to confirm." },
      { q: "What cleaning options can I ask about?", a: "The brief lists residential, recurring, deep, move-in/move-out and commercial cleaning. Confirm the options available for your property." }
    ],
    research: ["Verify Barberton coverage and ZIP codes", "Confirm availability by service type", "Collect approved local proof points before adding them"]
  }
];

export const faqs = [
  { q: "What types of cleaning does Cleanse offer?", a: "The project brief lists residential cleaning, commercial cleaning, recurring cleaning, deep cleaning and move-in/move-out cleaning. Confirm the current scope directly with the company." },
  { q: "How do I get a cleaning quote?", a: "Use the quote request page to outline your property type, requested service, ZIP code and priorities. The demonstration form validates entries locally but does not send them." },
  { q: "Does Cleanse provide cleaning supplies?", a: "Supply arrangements are not specified in the project information. Ask the company what is provided and whether you should prepare anything." },
  { q: "Can I request recurring cleaning?", a: "Recurring cleaning is listed as a service. Ask about available frequencies, scope and scheduling." },
  { q: "What areas does Cleanse target?", a: "The supplied target service areas are Westlake, Avon, Cleveland, Aurora, Akron and Barberton, Ohio. Exact address coverage should be confirmed." },
  { q: "Are prices listed online?", a: "No prices were supplied for this prototype. Request a quote based on your property's details and the work requested." }
];

export const allRoutes = [
  "/", "/about", "/services", ...services.map(s => `/services/${s.slug}`),
  "/reviews", "/faq", "/get-a-quote", "/contact", "/areas",
  ...areas.map(a => `/areas/${a.slug}`)
];
