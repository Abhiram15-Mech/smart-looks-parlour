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
  // Secondary contact number (call only; WhatsApp stays on the primary number above).
  secondaryPhoneDisplay: "+91 99851 31990",
  secondaryPhoneE164: "+919985131990",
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
  instagramFeed: {
    handle: "vanitha.kiran",
    profileName: "Smart Looks Beauty Clinic",
    bio: "Bridal makeup & hairstyling • Vizianagaram",
    profileImage: "./assets/icons/favicon.svg",
    followers: "1.2K+",
    postsCount: "150+",
    // Real-time feed options (plug in one):
    // 1) Behold.so JSON feed: { provider: "behold", url: "https://feeds.behold.so/YOUR_FEED_ID" }
    // 2) Instagram Graph API: { provider: "graph", accessToken: "YOUR_TOKEN", userId: "YOUR_IG_USER_ID", limit: 12 }
    // 3) Custom JSON endpoint returning [{id,caption,media_url,permalink,media_type,timestamp}]
    // Leave provider as "local" to use curated fallback posts below.
    provider: "local",
    url: "",
    accessToken: "",
    userId: "",
    limit: 9,
    posts: [],
  },
  // Services shown are based on verified public business information. No prices invented.
  services: [
    {
      id: "bridal-makeup",
      name: "Bridal Makeup",
      description: "Radiant bridal looks that last through every moment of your big day.",
      image: "./public/media/work/service-bridal-makeup.jpg",
      imageAlt: "Bridal Makeup — Smart Looks Beauty Clinic",
      imageObjectPosition: "50% 25%",
    },
    {
      id: "party-occasion-makeup",
      name: "Party & Occasion Makeup",
      description: "Elegant makeup for celebrations, functions, and special occasions.",
      image: "./public/media/work/service-party-makeup.jpg",
      imageAlt: "Party & Occasion Makeup — Smart Looks Beauty Clinic",
      imageObjectPosition: "50% 25%",
    },
    {
      id: "hairstyling",
      name: "Bridal Hair",
      description: "Beautiful hairstyles tailored to your look and occasion.",
      image: "./public/media/work/service-bridal-hair.jpg",
      imageAlt: "Hairstyling — Smart Looks Beauty Clinic",
      imageObjectPosition: "50% 25%",
    },
    {
      id: "saree-draping",
      name: "Saree Draping",
      description: "Neat, graceful draping for weddings, events, and traditions.",
      image: "./public/media/work/service-saree-draping.jpg",
      imageAlt: "Saree Draping — Smart Looks Beauty Clinic",
      imageObjectPosition: "50% 25%",
    },
    {
      id: "pre-wedding-makeup",
      name: "Pre-Wedding & Photoshoot",
      description: "Camera-ready makeup that looks flawless in every frame.",
      image: "./public/media/work/service-studio-glow.jpg",
      imageAlt: "Pre-Wedding & Photoshoot — Smart Looks Beauty Clinic",
      imageObjectPosition: "50% 25%",
    },
  ],

  serviceMenu: [
    { category: "Makeup", items: ["Bridal Makeup", "Party & Occasion Makeup", "Pre-Wedding & Photoshoot Makeup"] },
    { category: "Hair Styling", items: ["Hairstyling for Functions & Weddings", "Event Hairstyling"] },
    { category: "Bridal & Draping", items: ["Saree Draping", "Bridal Look Preparation"] },
    { category: "Beauty Care", items: ["Beauty care — message us on WhatsApp for details"] },
  ],
  galleryCategories: [
    { id: "all", label: "All" },
    { id: "bridal", label: "Bridal" },
    { id: "hairstyles", label: "Hairstyles" },
    { id: "draping", label: "Draping" },
    { id: "makeup", label: "Makeup" },
  ],
  gallery: [
    { src: "./public/media/work/work-floral-braid.jpg", thumb: "./public/media/work/work-floral-braid.jpg", alt: "Bridal Makeup — Smart Looks Beauty Clinic", caption: "Bridal Makeup", category: "bridal" },
    { src: "./public/media/work/work-jasmine-braid.jpg", thumb: "./public/media/work/work-jasmine-braid.jpg", alt: "Hairstyling — Smart Looks Beauty Clinic", caption: "Hairstyling", category: "hairstyling" },
    { src: "./public/media/work/work-rose-halfup.jpg", thumb: "./public/media/work/work-rose-halfup.jpg", alt: "Party Makeup — Smart Looks Beauty Clinic", caption: "Party & Occasion Makeup", category: "bridal" },
  ],
  seo: {
    siteUrl: "https://abhiram15-mech.github.io/smart-looks-parlour/",
    title: "Smart Looks Beauty Clinic | Bridal Makeup & Beauty Services in Vizianagaram",
    metaDescription:
      "Bridal makeup, hairstyling, and beauty care in Vizianagaram. Book your appointment at Smart Looks Beauty Clinic on WhatsApp.",
  },
};
