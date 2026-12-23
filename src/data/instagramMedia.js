/**
 * Central media registry for Smart Looks Beauty Clinic.
 * ZERO-DUPLICATE POLICY: no mediaUrl or non-empty instagramUrl may be assigned to more than one slot.
 * Every real @vanitha.kiran reference is mapped once.
 */
(function () {
  'use strict';

  var PROFILE_URL = 'https://www.instagram.com/vanitha.kiran/';

  var REGISTRY = [
    // --- HERO (3 unique slots) ---
    { id: 'hero-bridal', slotId: 'hero-bridal', assignedSlot: 'hero-1', section: 'hero', type: 'image', category: 'bridal',
      mediaUrl: './assets/images/instagram/ig-1.jpg', posterUrl: '', instagramUrl: '',
      alt: 'Bridal makeup transformation by Smart Looks Beauty Clinic', caption: 'Bridal Makeup', service: 'Bridal Makeup' },
    { id: 'hero-occasion', slotId: 'hero-occasion', assignedSlot: 'hero-2', section: 'hero', type: 'image', category: 'party',
      mediaUrl: './assets/images/instagram/ig-2.jpg', posterUrl: '', instagramUrl: '',
      alt: 'Occasion makeup by Smart Looks Beauty Clinic', caption: 'Occasion Glow', service: 'Party & Occasion Makeup' },
    { id: 'hero-hair', slotId: 'hero-hair', assignedSlot: 'hero-3', section: 'hero', type: 'image', category: 'hairstyling',
      mediaUrl: './assets/images/placeholders/hero-hair.svg', posterUrl: '', instagramUrl: '',
      alt: 'Hairstyling look by Smart Looks Beauty Clinic', caption: 'Hair Styling', service: 'Hairstyling' },

    // --- EXPERIENCE / ABOUT (1 unique slot) ---
    { id: 'experience-highlight', slotId: 'experience-highlight', assignedSlot: 'about-1', section: 'about', type: 'image', category: 'bridal',
      mediaUrl: './assets/images/placeholders/exp-bridal-glow.svg', posterUrl: '', instagramUrl: '',
      alt: 'Smart Looks bridal beauty experience in Vizianagaram', caption: 'The Smart Looks experience', service: 'Bridal Makeup' },

    // --- BRIDAL EXPERIENCE / TESTIMONIAL (1 unique slot) ---
    { id: 'bridal-experience-photo', slotId: 'bridal-experience-photo', assignedSlot: 'testimonial-photo-1', section: 'testimonials', type: 'image', category: 'bridal',
      mediaUrl: './assets/images/bridal-experience.jpg', posterUrl: '', instagramUrl: '',
      alt: 'Beautiful bride after makeup at Smart Looks Beauty Clinic, Vizianagaram', caption: 'Client bridal experience', service: 'Bridal Makeup' },

    // --- SERVICES 01-05 (5 unique slots) ---
    { id: 'service-bridal', slotId: 'service-bridal', assignedSlot: 'service-01', section: 'services', type: 'image', category: 'bridal',
      mediaUrl: './assets/images/bridal-makeup.jpg', posterUrl: '', instagramUrl: '',
      alt: 'Indian bride with glowing bridal makeup and soft lasting finish at Smart Looks Beauty Clinic', caption: 'Bridal Makeup', service: 'Bridal Makeup' },
    { id: 'service-party', slotId: 'service-party', assignedSlot: 'service-02', section: 'services', type: 'image', category: 'party',
      mediaUrl: './assets/images/party-makeup.jpg', posterUrl: '', instagramUrl: '',
      alt: 'Young woman in ethnic wear with balanced party makeup and jewelry at Smart Looks Beauty Clinic', caption: 'Party & Occasion Makeup', service: 'Party & Occasion Makeup' },
    { id: 'service-hair', slotId: 'service-hair', assignedSlot: 'service-03', section: 'services', type: 'image', category: 'hairstyling',
      mediaUrl: './assets/images/hairstyling.jpg', posterUrl: '', instagramUrl: '',
      alt: 'Traditional Indian bridal bun hairstyling with gajra flowers at Smart Looks Beauty Clinic', caption: 'Hairstyling', service: 'Hairstyling' },
    { id: 'service-draping', slotId: 'service-draping', assignedSlot: 'service-04', section: 'services', type: 'image', category: 'draping',
      mediaUrl: './assets/images/saree-draping.jpg', posterUrl: '', instagramUrl: '',
      alt: 'Ornate Kanchipuram silk saree with crisp pleats draped at Smart Looks Beauty Clinic', caption: 'Saree Draping', service: 'Saree Draping' },
    { id: 'service-prewedding', slotId: 'service-prewedding', assignedSlot: 'service-05', section: 'services', type: 'image', category: 'photoshoot',
      mediaUrl: './assets/images/pre-wedding-photoshoot.jpg', posterUrl: '', instagramUrl: '',
      alt: 'Bride getting ready for a pre-wedding photoshoot with warm editorial lighting at Smart Looks Beauty Clinic', caption: 'Pre-Wedding & Photoshoot', service: 'Pre-Wedding & Photoshoot' },

    // --- OUR WORK / REAL INSTAGRAM REFERENCES (each owns a unique URL + unique local reference image) ---
    { id: 'post-DhCEF6BPH5m', slotId: 'work-1', assignedSlot: 'work-reel-1', section: 'reels', type: 'reel', category: 'bridal',
      mediaUrl: '', posterUrl: './assets/images/instagram/ref-DhCEF6BPH5m.jpg', instagramUrl: 'https://www.instagram.com/p/DhCEF6BPH5m/',
      alt: 'Bridal makeover reel by Smart Looks Beauty Clinic', caption: 'A radiant bridal makeover with a timeless finish.', service: 'Bridal Makeup', duration: 'Reel' },
    { id: 'post-DdAqEZuzLP-', slotId: 'work-2', assignedSlot: 'work-post-1', section: 'posts', type: 'image', category: 'party',
      mediaUrl: './assets/images/instagram/ref-DdAqEZuzLP-.jpg', posterUrl: '', instagramUrl: 'https://www.instagram.com/p/DdAqEZuzLP-/',
      alt: 'Occasion makeup look by Smart Looks Beauty Clinic', caption: 'Elegant occasion makeup with a soft, glowing finish.', service: 'Party & Occasion Makeup' },
    { id: 'post-DW_28EaDwQ-', slotId: 'work-3', assignedSlot: 'work-post-2', section: 'posts', type: 'image', category: 'hairstyling',
      mediaUrl: './assets/images/instagram/ref-DW_28EaDwQ-.jpg', posterUrl: '', instagramUrl: 'https://www.instagram.com/p/DW_28EaDwQ-/',
      alt: 'Hairstyling and makeup look by Smart Looks Beauty Clinic', caption: 'Beautiful hairstyling paired with a graceful makeup look.', service: 'Hairstyling' },
    { id: 'post-DU4sAAvD0wB', slotId: 'work-4', assignedSlot: 'work-post-3', section: 'posts', type: 'image', category: 'bridal',
      mediaUrl: './assets/images/instagram/ref-DU4sAAvD0wB.jpg', posterUrl: '', instagramUrl: 'https://www.instagram.com/p/DU4sAAvD0wB/',
      alt: 'Bridal beauty look by Smart Looks Beauty Clinic', caption: 'Bridal beauty crafted for your special day.', service: 'Bridal Makeup' },
    { id: 'post-DRMSiZWjygz', slotId: 'work-5', assignedSlot: 'work-reel-2', section: 'reels', type: 'reel', category: 'hairstyling',
      mediaUrl: '', posterUrl: './assets/images/instagram/ref-DRMSiZWjygz.jpg', instagramUrl: 'https://www.instagram.com/p/DRMSiZWjygz/',
      alt: 'Real client transformation reel by Smart Looks Beauty Clinic', caption: 'A graceful real-client transformation by Smart Looks.', service: 'Hairstyling', duration: 'Reel' }
  ];

  function getBySlot(slotId) {
    for (var i = 0; i < REGISTRY.length; i++) if (REGISTRY[i].slotId === slotId || REGISTRY[i].id === slotId) return REGISTRY[i];
    return null;
  }
  function getBySection(section) {
    return REGISTRY.filter(function (item) { return item.section === section; });
  }
  function getWorkItems() {
    return REGISTRY.filter(function (item) { return item.section === 'reels' || item.section === 'posts'; });
  }

  function assertNoDuplicates(registry) {
    var seenMedia = {};
    var seenIg = {};
    var errors = [];
    registry.forEach(function (item) {
      var m = (item.mediaUrl || '').trim();
      var p = (item.posterUrl || '').trim();
      var ig = (item.instagramUrl || '').trim();
      function check(map, val, kind) {
        if (!val) return;
        if (map[val]) errors.push(kind + ' "' + val + '" duplicated in slots: ' + map[val] + ' AND ' + (item.slotId || item.id));
        else map[val] = (item.slotId || item.id);
      }
      check(seenMedia, m, 'mediaUrl');
      check(seenMedia, p, 'posterUrl/mediaUrl');
      check(seenIg, ig, 'instagramUrl');
    });
    if (errors.length) {
      errors.forEach(function (e) { console.error('[MediaRegistry] ZERO-DUPLICATE VIOLATION: ' + e); });
    } else {
      console.info('[MediaRegistry] OK: no duplicate mediaUrl/instagramUrl across ' + registry.length + ' slots.');
    }
    return errors;
  }

  var errors = assertNoDuplicates(REGISTRY);

  window.InstagramMediaRegistry = {
    items: REGISTRY,
    getBySlot: getBySlot,
    getBySection: getBySection,
    getWorkItems: getWorkItems,
    validate: function () { return assertNoDuplicates(REGISTRY); },
    errors: errors,
    profileUrl: PROFILE_URL
  };
})();
