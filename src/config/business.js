/**
 * Smart Looks Beauty Clinic - central business configuration.
 * Update this file when verified business details change.
 * Do not publish invented information.
 */
window.BUSINESS = {
  name: "Smart Looks Beauty Clinic",
  shortName: "Smart Looks",
  tagline: "Beauty, Elegance & Confidence.",
  description:
    "Discover beauty services and personalised care at Smart Looks Beauty Clinic in Vizianagaram.",
  // Official WhatsApp number provided by owner (confirmed in project instructions).
  phoneDisplay: "+91 83281 52044",
  phoneE164: "+918328152044",
  // WhatsApp uses the official business number. Set to "" to disable WhatsApp links.
  whatsappNumber: "918328152044",
  whatsappEnabled: true,
  address: {
    line1: "100 Feet Ring Road",
    line2: "Near Sun School, near Metro Supply Market",
    area: "Balaji Nagar",
    city: "Vizianagaram",
    state: "Andhra Pradesh",
    pincode: "535002",
    country: "IN",
    full:
      "100 Feet Ring Road, Near Sun School, near Metro Supply Market, Balaji Nagar, Vizianagaram, Andhra Pradesh 535002",
  },
  // Opening hours as shown on public listing. Verify with owner.
  hours: {
    display: [
      { days: "Monday – Friday", time: "10:00 AM – 7:30 PM" },
      { days: "Saturday", time: "10:30 AM – 8:00 PM" },
      { days: "Sunday", time: "11:00 AM – 6:00 PM" },
    ],
    // For structured data (Schema.org) - confirm accuracy with owner.
    schema: [
      "Mo-Fr 10:00-19:30",
      "Sa 10:30-20:00",
      "Su 11:00-18:00",
    ],
  },
  geo: {
    // From public map listing; verify before relying on for navigation.
    lat: 18.1022307,
    lng: 83.4151664,
  },
  mapDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=18.1022307,83.4151664&destination_place_id=ChIJ9wPj5knlOzoRrJmVAgW6gFw",
  mapEmbedUrl:
    "https://www.google.com/maps?q=18.1022307,83.4151664&z=17&output=embed",
  social: {
    instagram: "https://www.instagram.com/vanitha.kiran/",
    instagramHandle: "@vanitha.kiran",
    facebook: "https://www.facebook.com/vanitharoyale.rayudu/",
  },
  // Services evidenced by public customer reviews/listing (makeup artist / beauty salon).
  // No prices invented. Descriptions are neutral and factual.
  // Services evidenced by public customer reviews / listing (makeup artist, beauty salon).
  // Reference: Smart Looks Beauty Clinic Justdial/Google listing (Vizianagaram).
  // No prices invented. Add/remove only with owner confirmation.
  // Service-card image mapping (one image per service, no interiors/signboards as service images).
  // REAL Smart Looks photos from official Justdial listing used where available (same business ID).
  // Temporary licensed stock (Unsplash License, free to use) used ONLY where no genuine service-specific
  // Smart Looks photo was available locally; marked imageIsStock:true and NOT presented as Smart Looks work.
  // Replace any stock image by swapping `image` to an owner-provided Smart Looks photo and setting imageIsStock:false.
  services: [
    {
      id: "bridal-makeup",
      name: "Bridal Makeup",
      description:
        "Personalised bridal makeup crafted for a radiant, lasting look on your special day.",
      image: "./assets/images/gallery/work-2.jpg",
      imageAlt: "Bridal makeup work at Smart Looks Beauty Clinic (real Justdial listing photo)",
      imageSource: "Smart Looks — Justdial listing (real business photo)",
      imageIsStock: false,
      imageObjectPosition: "center 20%",
    },
    {
      id: "party-occasion-makeup",
      name: "Party & Occasion Makeup",
      description:
        "Elegant makeup for celebrations, functions, and special occasions.",
      image: "./assets/images/gallery/work-1.jpg",
      imageAlt: "Makeup work at Smart Looks Beauty Clinic (real Justdial listing photo)",
      imageSource: "Smart Looks — Justdial listing (real business photo)",
      imageIsStock: false,
      imageObjectPosition: "center 30%",
      imageObjectPosition: "center 25%",
    },
    {
      id: "hairstyling",
      name: "Hairstyling",
      description:
        "Beautiful hairstyles tailored to complement your look and occasion.",
      image: "./assets/images/gallery/work-3.jpg",
      imageAlt: "Beauty work at Smart Looks Beauty Clinic (real Justdial listing photo)",
      imageSource: "Smart Looks — Justdial listing (real business photo)",
      imageIsStock: false,
      imageObjectPosition: "center 25%",
    },
    {
      id: "saree-draping",
      name: "Saree Draping",
      description:
        "Neat, graceful saree draping for weddings, events, and traditional occasions.",
      image: "./assets/images/services/stock-saree-draping.jpg",
      imageAlt: "Saree draping representative photo (temporary licensed stock — replace with Smart Looks photo)",
      imageSource: "Temporary licensed stock (Unsplash License) — NOT Smart Looks work",
      imageIsStock: true,
      imageObjectPosition: "center 35%",
    },
    {
      id: "pre-wedding-makeup",
      name: "Pre-Wedding & Photoshoot Makeup",
      description:
        "Camera-ready makeup designed to look natural and flawless in photographs.",
      image: "./assets/images/services/stock-prewedding-makeup.jpg",
      imageAlt: "Pre-wedding makeup representative photo (temporary licensed stock — replace with Smart Looks photo)",
      imageSource: "Temporary licensed stock (Unsplash License) — NOT Smart Looks work",
      imageIsStock: true,
      imageObjectPosition: "center 25%",
    },
  ],

  // Categorized service menu (only services evidenced for this business / safe to offer; no prices invented).
  serviceMenu: [
    {
      category: "Makeup",
      items: ["Bridal Makeup", "Party & Occasion Makeup", "Pre-Wedding & Photoshoot Makeup"],
    },
    {
      category: "Hair Styling",
      items: ["Hairstyling for Functions & Weddings", "Event Hairstyling"],
    },
    {
      category: "Bridal & Draping",
      items: ["Saree Draping", "Bridal Look Preparation"],
    },
    {
      category: "Beauty Care",
      items: ["Beauty care services — please enquire on WhatsApp for availability"],
    },
  ],
  // REAL WORK PHOTOS sourced from the Smart Looks Beauty Clinic Justdial listing (same business ID).
  // Source: https://www.justdial.com/Vizianagaram/Smart-Looks-Beauty-Clinic-Near-Puvvada-School-Balaji-Nagar/9999P8922-8922-180303101349-W6W9_BZDET
  // Gallery URL (owner reference): /gallery?tab=all... (JS-rendered; automated bulk download blocked)
  // Only verified Smart Looks listing photos are included. No stock/AI/other-business images.
  // To add the remaining Justdial originals, drop files into assets/images/gallery/<category>/ and add entries here.
  galleryCategories: [
    { id: "all", label: "All Work" },
    { id: "bridal", label: "Bridal & Makeup" },
    { id: "hairstyling", label: "Hair Styling" },
    { id: "skin-care", label: "Skin & Beauty Care" },
    { id: "salon", label: "Salon" },
  ],
  gallery: [
    { src: "./assets/images/gallery/work-1.jpg",  thumb: "./assets/images/gallery/work-1.jpg",  alt: "Smart Looks Beauty Clinic real client work (Justdial listing photo)", caption: "Bridal / makeup work — Smart Looks", category: "bridal" },
    { src: "./assets/images/gallery/work-2.jpg",  thumb: "./assets/images/gallery/work-2.jpg",  alt: "Smart Looks Beauty Clinic real client work (Justdial listing photo)", caption: "Bridal / makeup work — Smart Looks", category: "bridal" },
    { src: "./assets/images/gallery/work-3.jpg",  thumb: "./assets/images/gallery/work-3.jpg",  alt: "Smart Looks Beauty Clinic real work (Justdial listing photo)", caption: "Hair styling — Smart Looks", category: "hairstyling" },
    { src: "./assets/images/gallery/work-7.jpg",  thumb: "./assets/images/gallery/work-7.jpg",  alt: "Smart Looks Beauty Clinic real work (Justdial listing photo)", caption: "Hair styling / beauty work — Smart Looks", category: "hairstyling" },
    { src: "./assets/images/gallery/work-12.jpg", thumb: "./assets/images/gallery/work-12.jpg", alt: "Smart Looks Beauty Clinic real work (Justdial listing photo)", caption: "Beauty work — Smart Looks", category: "bridal" },
    { src: "./assets/images/gallery/work-4.jpg",  thumb: "./assets/images/gallery/work-4.jpg",  alt: "Smart Looks Beauty Clinic real work (Justdial listing photo)", caption: "Beauty service — Smart Looks", category: "skin-care" },
    { src: "./assets/images/gallery/work-8.jpg",  thumb: "./assets/images/gallery/work-8.jpg",  alt: "Smart Looks Beauty Clinic real work (Justdial listing photo)", caption: "Beauty service — Smart Looks", category: "skin-care" },
    { src: "./assets/images/gallery/work-9.jpg",  thumb: "./assets/images/gallery/work-9.jpg",  alt: "Smart Looks Beauty Clinic real work (Justdial listing photo)", caption: "Beauty service — Smart Looks", category: "skin-care" },
    { src: "./assets/images/gallery/work-10.jpg", thumb: "./assets/images/gallery/work-10.jpg", alt: "Smart Looks Beauty Clinic listing photo", caption: "Smart Looks Beauty Clinic", category: "skin-care" },
    { src: "./assets/images/gallery/work-13.jpg", thumb: "./assets/images/gallery/work-13.jpg", alt: "Smart Looks Beauty Clinic listing photo", caption: "Smart Looks Beauty Clinic", category: "skin-care" },
    { src: "./assets/images/gallery/work-5.jpg",  thumb: "./assets/images/gallery/work-5.jpg",  alt: "Smart Looks Beauty Clinic salon (Justdial listing photo)", caption: "Smart Looks Beauty Clinic", category: "salon" },
    { src: "./assets/images/gallery/work-6.jpg",  thumb: "./assets/images/gallery/work-6.jpg",  alt: "Smart Looks Beauty Clinic salon (Justdial listing photo)", caption: "Smart Looks Beauty Clinic", category: "salon" },
    { src: "./assets/images/gallery/work-11.jpg", thumb: "./assets/images/gallery/work-11.jpg", alt: "Smart Looks Beauty Clinic salon (Justdial listing photo)", caption: "Smart Looks Beauty Clinic", category: "salon" },
  ],
  seo: {
    // Set to the real deployed URL when known.
    siteUrl: "https://abhiram15-mech.github.io/smart-looks-parlour/",
    title: "Smart Looks Beauty Clinic | Bridal Makeup & Beauty Services in Vizianagaram",
    metaDescription:
      "Smart Looks Beauty Clinic in Balaji Nagar, Vizianagaram. Bridal makeup, occasion makeup, hairstyling, saree draping and photoshoot makeup. Request an appointment on WhatsApp.",
  },
};
