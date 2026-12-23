(function () {
  'use strict';

  var PROFILE_URL = 'https://www.instagram.com/vanitha.kiran/';

  var MEDIA = [
    {
      id: 'hero-bridal-floral',
      slot: 'hero-primary',
      section: 'hero',
      category: 'bridal',
      tags: ['bridal', 'hairstyles'],
      src: './public/media/work/hero-bridal-floral.jpg',
      alt: 'Bridal floral hair and makeup look crafted by Smart Looks Beauty Clinic in Vizianagaram',
      instagramUrl: PROFILE_URL,
      aspect: '9 / 16',
      objectPosition: '50% 25%'
    },
    {
      id: 'service-bridal-makeup',
      slot: 'service-01',
      section: 'services',
      category: 'bridal',
      tags: ['bridal', 'makeup'],
      src: './public/media/work/service-bridal-makeup.jpg',
      alt: 'Bridal makeup look with soft luminous finish at Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL,
      aspect: '4 / 5',
      objectPosition: '50% 25%'
    },
    {
      id: 'service-party-makeup',
      slot: 'service-02',
      section: 'services',
      category: 'makeup',
      tags: ['makeup'],
      src: './public/media/work/service-party-makeup.jpg',
      alt: 'Party and occasion makeup look at Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL,
      aspect: '4 / 5',
      objectPosition: '50% 25%'
    },
    {
      id: 'service-bridal-hair',
      slot: 'service-03',
      section: 'services',
      category: 'hairstyles',
      tags: ['bridal', 'hairstyles'],
      src: './public/media/work/service-bridal-hair.jpg',
      alt: 'Bridal hairstyling with floral detailing at Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL,
      aspect: '4 / 5',
      objectPosition: '50% 25%'
    },
    {
      id: 'service-saree-draping',
      slot: 'service-04',
      section: 'services',
      category: 'draping',
      tags: ['draping', 'bridal'],
      src: './public/media/work/service-saree-draping.jpg',
      alt: 'Saree draping and bridal styling at Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL,
      aspect: '4 / 5',
      objectPosition: '50% 25%'
    },
    {
      id: 'service-studio-glow',
      slot: 'service-05',
      section: 'services',
      category: 'makeup',
      tags: ['makeup', 'bridal'],
      src: './public/media/work/service-studio-glow.jpg',
      alt: 'Studio glow makeup look for pre-wedding and photoshoots at Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL,
      aspect: '4 / 5',
      objectPosition: '50% 25%'
    },
    {
      id: 'work-floral-braid',
      slot: 'work-01',
      section: 'work',
      category: 'hairstyles',
      tags: ['bridal', 'hairstyles'],
      src: './public/media/work/work-floral-braid.jpg',
      alt: 'Floral braid hairstyle by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL,
      aspect: '4 / 5',
      objectPosition: '50% 25%',
      kind: 'Post'
    },
    {
      id: 'work-jasmine-braid',
      slot: 'work-02',
      section: 'work',
      category: 'hairstyles',
      tags: ['hairstyles', 'bridal'],
      src: './public/media/work/work-jasmine-braid.jpg',
      alt: 'Jasmine braid hairstyle by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL,
      aspect: '4 / 5',
      objectPosition: '50% 25%',
      kind: 'Reel'
    },
    {
      id: 'work-lotus-braid',
      slot: 'work-03',
      section: 'work',
      category: 'hairstyles',
      tags: ['hairstyles', 'bridal'],
      src: './public/media/work/work-lotus-braid.jpg',
      alt: 'Lotus braid hairstyle by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL,
      aspect: '4 / 5',
      objectPosition: '50% 25%',
      kind: 'Post'
    },
    {
      id: 'work-rose-halfup',
      slot: 'work-04',
      section: 'work',
      category: 'makeup',
      tags: ['makeup', 'bridal', 'hairstyles'],
      src: './public/media/work/work-rose-halfup.jpg',
      alt: 'Rose half-up bridal hairstyle and makeup by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL,
      aspect: '4 / 5',
      objectPosition: '50% 25%',
      kind: 'Reel'
    }
  ];

  function validate(registry) {
    var list = registry || MEDIA;
    var seenSrc = {};
    var seenId = {};
    var seenSlot = {};
    var errors = [];
    list.forEach(function (item) {
      if (seenSrc[item.src]) errors.push('Duplicate image path "' + item.src + '" in slots ' + seenSrc[item.src] + ' and ' + item.slot);
      else seenSrc[item.src] = item.slot;
      if (seenId[item.id]) errors.push('Duplicate id "' + item.id + '"');
      else seenId[item.id] = true;
      if (seenSlot[item.slot]) errors.push('Duplicate slot "' + item.slot + '"');
      else seenSlot[item.slot] = true;
    });
    if (errors.length) {
      errors.forEach(function (e) { console.error('[PortfolioMedia] ZERO-DUPLICATE VIOLATION: ' + e); });
    } else {
      console.info('[PortfolioMedia] OK: ' + list.length + ' unique photos across Hero, Services and Previous Work.');
    }
    return errors;
  }

  var errors = validate(MEDIA);

  window.PortfolioMedia = {
    items: MEDIA,
    profileUrl: PROFILE_URL,
    getBySlot: function (slot) {
      for (var i = 0; i < MEDIA.length; i++) if (MEDIA[i].slot === slot || MEDIA[i].id === slot) return MEDIA[i];
      return null;
    },
    getBySection: function (section) {
      return MEDIA.filter(function (m) { return m.section === section; });
    },
    validate: function () { return validate(MEDIA); },
    errors: errors
  };
})();
