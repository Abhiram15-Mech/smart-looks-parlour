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
  // Services evidenced by public customer reviews / listing (makeup artist, beauty salon).
  // Reference: Smart Looks Beauty Clinic Justdial/Google listing (Vizianagaram).
  // No prices invented. Add/remove only with owner confirmation.
  services: [
    {
      id: "bridal-makeup",
      name: "Bridal Makeup",
      description:
        "Personalised bridal makeup crafted for a radiant, lasting look on your special day.",
      image: "./assets/images/gallery/work-1.jpg",
      imageAlt: "Bridal makeup by Smart Looks Beauty Clinic",
    },
    {
      id: "party-occasion-makeup",
      name: "Party & Occasion Makeup",
      description:
        "Elegant makeup for celebrations, functions, and special occasions.",
      image: "./assets/images/gallery/work-2.jpg",
      imageAlt: "Occasion makeup by Smart Looks Beauty Clinic",
    },
    {
      id: "hairstyling",
      name: "Hairstyling",
      description:
        "Beautiful hairstyles tailored to complement your look and occasion.",
      image: "./assets/images/gallery/work-3.jpg",
      imageAlt: "Hairstyling by Smart Looks Beauty Clinic",
    },
    {
      id: "saree-draping",
      name: "Saree Draping",
      description:
        "Neat, graceful saree draping for weddings, events, and traditional occasions.",
      image: "./assets/images/gallery/work-4.jpg",
      imageAlt: "Saree draping by Smart Looks Beauty Clinic",
    },
    {
      id: "pre-wedding-makeup",
      name: "Pre-Wedding & Photoshoot Makeup",
      description:
        "Camera-ready makeup designed to look natural and flawless in photographs.",
      image: "./assets/images/gallery/work-5.jpg",
      imageAlt: "Pre-wedding and photoshoot makeup by Smart Looks Beauty Clinic",
    },
  ],
  // REAL WORK PHOTOS (owner/Justdial listing photos).
  // To use real Justdial photos: download the Smart Looks listing images and save them as
  // assets/images/gallery/work-1.jpg ... work-6.jpg (or update paths below).
  // These local paths are used first; missing files show a safe "add photo" placeholder.
  gallery: [
    {
      src: "./assets/images/gallery/work-1.jpg",
      thumb: "./assets/images/gallery/work-1.jpg",
      alt: "Smart Looks Beauty Clinic real work photo 1",
      caption: "Smart Looks Beauty Clinic",
      placeholder: false,
    },
    {
      src: "./assets/images/gallery/work-2.jpg",
      thumb: "./assets/images/gallery/work-2.jpg",
      alt: "Smart Looks Beauty Clinic real work photo 2",
      caption: "Smart Looks Beauty Clinic",
      placeholder: false,
    },
    {
      src: "./assets/images/gallery/work-3.jpg",
      thumb: "./assets/images/gallery/work-3.jpg",
      alt: "Smart Looks Beauty Clinic real work photo 3",
      caption: "Smart Looks Beauty Clinic",
      placeholder: false,
    },
    {
      src: "./assets/images/gallery/work-4.jpg",
      thumb: "./assets/images/gallery/work-4.jpg",
      alt: "Smart Looks Beauty Clinic real work photo 4",
      caption: "Smart Looks Beauty Clinic",
      placeholder: false,
    },
    {
      src: "./assets/images/gallery/work-5.jpg",
      thumb: "./assets/images/gallery/work-5.jpg",
      alt: "Smart Looks Beauty Clinic real work photo 5",
      caption: "Smart Looks Beauty Clinic",
      placeholder: false,
    },
    {
      src: "./assets/images/gallery/work-6.jpg",
      thumb: "./assets/images/gallery/work-6.jpg",
      alt: "Smart Looks Beauty Clinic real work photo 6",
      caption: "Smart Looks Beauty Clinic",
      placeholder: false,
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
