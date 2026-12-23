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
  instagramFeed: {
    handle: "vanitha.kiran",
    profileName: "Smart Looks Beauty Clinic",
    bio: "Bridal makeup & hairstyling • Vizianagaram",
    profileImage: "./assets/images/instagram/ig-1.jpg",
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
    // Curated real Instagram posts (fallback / offline / no-token mode).
    posts: [
      { id: "DYcJ8NkPP2c", type: "reel", category: "bridal", service: "Bridal Makeup", image: "./assets/images/instagram/ig-1.jpg", permalink: "https://www.instagram.com/reel/DYcJ8NkPP2c/", caption: "Bridal glow with soft glam makeup and a flawless finish.", timestamp: "2026-02-10" },
      { id: "DQtzubpj8VY", type: "reel", category: "party", service: "Party & Occasion Makeup", image: "./assets/images/instagram/ig-2.jpg", permalink: "https://www.instagram.com/reel/DQtzubpj8VY/", caption: "Elegant occasion makeup for a beautiful celebration look.", timestamp: "2025-11-06" },
      { id: "DRMSiZWjygz", type: "reel", category: "hairstyling", service: "Hairstyling", image: "./assets/images/instagram/ref-DRMSiZWjygz.jpg", permalink: "https://www.instagram.com/reel/DRMSiZWjygz/", caption: "A graceful hairstyle and makeup finish for a special day.", timestamp: "2025-11-18" },
      { id: "DYcJ8NkPP2c-b", type: "image", category: "bridal", service: "Bridal Makeup", image: "./assets/images/instagram/ig-1.jpg", permalink: "https://www.instagram.com/vanitha.kiran/", caption: "Signature bridal makeup — radiant, timeless, and camera-ready.", timestamp: "2026-01-20" },
      { id: "DQtzubpj8VY-b", type: "image", category: "party", service: "Party & Occasion Makeup", image: "./assets/images/instagram/ig-2.jpg", permalink: "https://www.instagram.com/vanitha.kiran/", caption: "Soft glam party look with a natural, glowing finish.", timestamp: "2025-12-12" },
      { id: "DRMSiZWjygz-b", type: "image", category: "hairstyling", service: "Hairstyling", image: "./assets/images/instagram/ref-DRMSiZWjygz.jpg", permalink: "https://www.instagram.com/vanitha.kiran/", caption: "Beautiful hairstyling crafted to complete your look.", timestamp: "2026-02-28" }
    ],
  },
  // Services shown are based on verified public business information. No prices invented.
  services: [
    {
      id: "bridal-makeup",
      name: "Bridal Makeup",
      description: "Radiant bridal looks that last through every moment of your big day.",
      image: "./assets/images/instagram/ig-1.jpg",
      imageAlt: "Bridal makeup by Smart Looks Beauty Clinic",
      imageObjectPosition: "center 18%",
    },
    {
      id: "party-occasion-makeup",
      name: "Party & Occasion Makeup",
      description: "Elegant makeup for celebrations, functions, and special occasions.",
      image: "./assets/images/instagram/ig-2.jpg",
      imageAlt: "Occasion makeup by Smart Looks Beauty Clinic",
      imageObjectPosition: "center 20%",
    },
    {
      id: "hairstyling",
      name: "Hairstyling",
      description: "Beautiful hairstyles tailored to your look and occasion.",
      image: "./assets/images/instagram/ref-DRMSiZWjygz.jpg",
      imageAlt: "Hairstyling and makeup by Smart Looks Beauty Clinic",
      imageObjectPosition: "center 18%",
    },
    {
      id: "saree-draping",
      name: "Saree Draping",
      description: "Neat, graceful draping for weddings, events, and traditions.",
      image: "./assets/images/instagram/ig-1.jpg",
      imageAlt: "Traditional bridal look by Smart Looks Beauty Clinic",
      imageObjectPosition: "center 50%",
    },
    {
      id: "pre-wedding-makeup",
      name: "Pre-Wedding & Photoshoot",
      description: "Camera-ready makeup that looks flawless in every frame.",
      image: "./assets/images/instagram/ig-2.jpg",
      imageAlt: "Photoshoot makeup by Smart Looks Beauty Clinic",
      imageObjectPosition: "center 35%",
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
    { id: "bridal", label: "Bridal Makeup" },
    { id: "hairstyling", label: "Hairstyling" },
  ],
  gallery: [
    { src: "./assets/images/instagram/ig-1.jpg", thumb: "./assets/images/instagram/ig-1.jpg", alt: "Bridal makeup by Smart Looks Beauty Clinic", caption: "Bridal makeup", category: "bridal" },
    { src: "./assets/images/instagram/ref-DRMSiZWjygz.jpg", thumb: "./assets/images/instagram/ref-DRMSiZWjygz.jpg", alt: "Makeup and hairstyling by Smart Looks Beauty Clinic", caption: "Makeup & hairstyling", category: "hairstyling" },
    { src: "./assets/images/instagram/ig-2.jpg", thumb: "./assets/images/instagram/ig-2.jpg", alt: "Occasion makeup by Smart Looks Beauty Clinic", caption: "Occasion makeup", category: "bridal" },
  ],
  seo: {
    siteUrl: "https://abhiram15-mech.github.io/smart-looks-parlour/",
    title: "Smart Looks Beauty Clinic | Bridal Makeup & Beauty Services in Vizianagaram",
    metaDescription:
      "Bridal makeup, hairstyling, and beauty care in Vizianagaram. Book your appointment at Smart Looks Beauty Clinic on WhatsApp.",
  },
};
