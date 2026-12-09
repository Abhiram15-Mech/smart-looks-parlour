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
    // Add verified social links only.
    instagram: "",
    facebook: "",
  },
  // Services evidenced by public customer reviews/listing (makeup artist / beauty salon).
  // No prices invented. Descriptions are neutral and factual.
  services: [
    {
      id: "bridal-makeup",
      name: "Bridal Makeup",
      description:
        "Personalised bridal makeup crafted for a radiant, lasting look on your special day.",
      image:
        "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Bridal makeup artistry with elegant finishing touches",
    },
    {
      id: "party-occasion-makeup",
      name: "Party & Occasion Makeup",
      description:
        "Elegant makeup for celebrations, functions, and special occasions.",
      image:
        "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Occasion makeup look with soft glamorous styling",
    },
    {
      id: "hairstyling",
      name: "Hairstyling",
      description:
        "Beautiful hairstyles tailored to complement your look and occasion.",
      image:
        "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Professional hairstyling in a salon setting",
    },
    {
      id: "saree-draping",
      name: "Saree Draping",
      description:
        "Neat, graceful saree draping for weddings, events, and traditional occasions.",
      image:
        "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Elegantly draped traditional saree",
    },
    {
      id: "pre-wedding-makeup",
      name: "Pre-Wedding & Photoshoot Makeup",
      description:
        "Camera-ready makeup designed to look natural and flawless in photographs.",
      image:
        "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Pre-wedding photoshoot makeup with natural finish",
    },
  ],
  // Gallery uses placeholder demonstration images until owner supplies actual work photos.
  // DO NOT present these as actual Smart Looks customer work.
  gallery: [
    {
      src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80",
      thumb: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=700&q=75",
      alt: "Beauty makeup portrait (placeholder - replace with actual Smart Looks work)",
      caption: "Replace with actual Smart Looks work photo",
      placeholder: true,
    },
    {
      src: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1200&q=80",
      thumb: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=700&q=75",
      alt: "Hairstyling detail (placeholder - replace with actual Smart Looks work)",
      caption: "Replace with actual Smart Looks work photo",
      placeholder: true,
    },
    {
      src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1200&q=80",
      thumb: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=700&q=75",
      alt: "Makeup artistry (placeholder - replace with actual Smart Looks work)",
      caption: "Replace with actual Smart Looks work photo",
      placeholder: true,
    },
    {
      src: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=80",
      thumb: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=700&q=75",
      alt: "Traditional saree styling (placeholder - replace with actual Smart Looks work)",
      caption: "Replace with actual Smart Looks work photo",
      placeholder: true,
    },
    {
      src: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=1200&q=80",
      thumb: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=700&q=75",
      alt: "Beauty studio atmosphere (placeholder - replace with actual Smart Looks work)",
      caption: "Replace with actual Smart Looks work photo",
      placeholder: true,
    },
    {
      src: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=1200&q=80",
      thumb: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=700&q=75",
      alt: "Salon hair styling (placeholder - replace with actual Smart Looks work)",
      caption: "Replace with actual Smart Looks work photo",
      placeholder: true,
    },
  ],
  seo: {
    // Set to the real deployed URL when known.
    siteUrl: "https://abhiram15-mech.github.io/smart-looks-parlour/",
    title: "Smart Looks Beauty Clinic | Bridal Makeup & Beauty Services in Vizianagaram",
    metaDescription:
      "Smart Looks Beauty Clinic in Balaji Nagar, Vizianagaram. Bridal makeup, occasion makeup, hairstyling, saree draping and photoshoot makeup. Request an appointment on WhatsApp.",
  },
};
