(function () {
  'use strict';

  var PROFILE_URL = 'https://www.instagram.com/vanitha.kiran/';

  var MEDIA = [
    {
      id: 'hero-blue-garland',
      slot: 'hero-primary',
      section: 'hero',
      category: 'bridal',
      tags: ['bridal', 'hairstyles'],
      src: './public/media/work/hero-blue-garland.jpg',
      alt: 'Bridal look in blue silk saree behind a floral garland by Smart Looks Beauty Clinic in Vizianagaram',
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
      id: 'work-40', slot: 'work-40', section: 'work', category: 'bridal', tags: ['bridal', 'draping'],
      src: './public/media/work/work-40.jpg',
      alt: 'Bridal portrait in maroon silk saree with jasmine flowers by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Post'
    },
    {
      id: 'work-13', slot: 'work-13', section: 'work', category: 'bridal', tags: ['bridal'],
      src: './public/media/work/work-13.jpg',
      alt: 'Bridal portrait in yellow silk saree with gold jewellery outdoors by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Post'
    },
    {
      id: 'work-14', slot: 'work-14', section: 'work', category: 'bridal', tags: ['bridal'],
      src: './public/media/work/work-14.jpg',
      alt: 'Bridal look in yellow silk saree adjusting earrings by a mirror by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Post'
    },
    {
      id: 'work-38', slot: 'work-38', section: 'work', category: 'bridal', tags: ['bridal', 'makeup'],
      src: './public/media/work/work-38.jpg',
      alt: 'Bridal look in blue silk saree with gold jewellery and henna by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Post'
    },
    {
      id: 'work-39', slot: 'work-39', section: 'work', category: 'makeup', tags: ['makeup', 'bridal'],
      src: './public/media/work/work-39.jpg',
      alt: 'Close-up bridal eye makeup in green saree by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Post'
    },
    {
      id: 'work-17', slot: 'work-17', section: 'work', category: 'draping', tags: ['draping', 'bridal'],
      src: './public/media/work/work-17.jpg',
      alt: 'Soft blush saree draping with delicate jewellery by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Post'
    },
    {
      id: 'work-15', slot: 'work-15', section: 'work', category: 'bridal', tags: ['bridal'],
      src: './public/media/work/work-15.jpg',
      alt: 'Bridal makeup and saree draping in red and gold by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Reel'
    },
    {
      id: 'work-12', slot: 'work-12', section: 'work', category: 'bridal', tags: ['bridal'],
      src: './public/media/work/work-12.jpg',
      alt: 'Bridal transformation in traditional silk saree by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Reel'
    },
    {
      id: 'work-08', slot: 'work-08', section: 'work', category: 'hairstyles', tags: ['hairstyles', 'bridal'],
      src: './public/media/work/work-08.jpg',
      alt: 'Traditional braid with floral detailing by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Post'
    },
    {
      id: 'work-07', slot: 'work-07', section: 'work', category: 'hairstyles', tags: ['hairstyles', 'bridal'],
      src: './public/media/work/work-07.jpg',
      alt: 'Long braid decorated with fresh jasmine flowers by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Post'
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
      id: 'work-24', slot: 'work-24', section: 'work', category: 'hairstyles', tags: ['hairstyles'],
      src: './public/media/work/work-24.jpg',
      alt: 'Long cascading curls hairstyle by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Reel'
    },
    {
      id: 'work-11', slot: 'work-11', section: 'work', category: 'hairstyles', tags: ['hairstyles', 'bridal'],
      src: './public/media/work/work-11.jpg',
      alt: 'Floral braid hairstyle with red silk saree by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Post'
    },
    {
      id: 'work-21', slot: 'work-21', section: 'work', category: 'hairstyles', tags: ['hairstyles', 'bridal'],
      src: './public/media/work/work-21.jpg',
      alt: 'Half-up curls with scattered hair accessories by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Reel'
    },
    {
      id: 'work-06', slot: 'work-06', section: 'work', category: 'hairstyles', tags: ['hairstyles', 'bridal'],
      src: './public/media/work/work-06.jpg',
      alt: 'Jasmine bun hairstyle with traditional saree by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Reel'
    },
    {
      id: 'work-05', slot: 'work-05', section: 'work', category: 'hairstyles', tags: ['hairstyles', 'bridal'],
      src: './public/media/work/work-05.jpg',
      alt: 'Flowing curls with delicate hair accessories by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Post'
    },
    {
      id: 'work-29', slot: 'work-29', section: 'work', category: 'hairstyles', tags: ['hairstyles'],
      src: './public/media/work/work-29.jpg',
      alt: 'Floral half-up curls hairstyle by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Post'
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
    },
    {
      id: 'work-25', slot: 'work-25', section: 'work', category: 'hairstyles', tags: ['hairstyles', 'bridal'],
      src: './public/media/work/work-25.jpg',
      alt: 'Extra-long floral braid with traditional ornaments by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Post'
    },
    {
      id: 'work-22', slot: 'work-22', section: 'work', category: 'bridal', tags: ['bridal'],
      src: './public/media/work/work-22.jpg',
      alt: 'Classic beige bridal look with gold jewellery by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Post'
    },
    {
      id: 'work-37', slot: 'work-37', section: 'work', category: 'draping', tags: ['draping'],
      src: './public/media/work/work-37.jpg',
      alt: 'Purple and gold silk saree draping look by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Post'
    },
    {
      id: 'work-23', slot: 'work-23', section: 'work', category: 'makeup', tags: ['makeup', 'bridal'],
      src: './public/media/work/work-23.jpg',
      alt: 'Glamorous reception makeup look by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Post'
    },
    {
      id: 'work-36', slot: 'work-36', section: 'work', category: 'bridal', tags: ['bridal'],
      src: './public/media/work/work-36.jpg',
      alt: 'Traditional green bridal look with family by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Reel'
    },
    {
      id: 'work-34', slot: 'work-34', section: 'work', category: 'bridal', tags: ['bridal'],
      src: './public/media/work/work-34.jpg',
      alt: 'Bridal look with family at the decorated venue by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Post'
    },
    {
      id: 'work-33', slot: 'work-33', section: 'work', category: 'draping', tags: ['draping'],
      src: './public/media/work/work-33.jpg',
      alt: 'Two festive saree looks styled at the studio by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Reel'
    },
    {
      id: 'work-35', slot: 'work-35', section: 'work', category: 'draping', tags: ['draping'],
      src: './public/media/work/work-35.jpg',
      alt: 'Rich red silk saree draping with gold border by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Post'
    },
    {
      id: 'work-16', slot: 'work-16', section: 'work', category: 'bridal', tags: ['bridal', 'draping'],
      src: './public/media/work/work-16.jpg',
      alt: 'Bridal styling with family at the studio by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Post'
    },
    {
      id: 'work-41', slot: 'work-41', section: 'work', category: 'bridal', tags: ['bridal', 'makeup', 'hairstyles'],
      src: './public/media/work/work-41.jpg',
      alt: 'Collage of bridal looks in pink and gold silk saree with floral braid by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Post'
    },
    {
      id: 'work-42', slot: 'work-42', section: 'work', category: 'draping', tags: ['draping', 'bridal'],
      src: './public/media/work/work-42.jpg',
      alt: 'Bridal look in teal silk saree with traditional draping by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Post'
    },
    {
      id: 'work-43', slot: 'work-43', section: 'work', category: 'bridal', tags: ['bridal'],
      src: './public/media/work/work-43.jpg',
      alt: 'Elegant bridal portrait in golden silk saree outdoors by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Post'
    },
    {
      id: 'work-44', slot: 'work-44', section: 'work', category: 'bridal', tags: ['bridal'],
      src: './public/media/work/work-44.jpg',
      alt: 'Golden silk saree bridal look in natural light by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Post'
    },
    {
      id: 'work-45', slot: 'work-45', section: 'work', category: 'makeup', tags: ['makeup', 'bridal'],
      src: './public/media/work/work-45.jpg',
      alt: 'Close-up bridal makeup look in golden saree by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Post'
    },
    {
      id: 'work-46', slot: 'work-46', section: 'work', category: 'draping', tags: ['draping', 'bridal'],
      src: './public/media/work/work-46.jpg',
      alt: 'Yellow and green silk saree draping with pink border by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Post'
    },
    {
      id: 'work-47', slot: 'work-47', section: 'work', category: 'makeup', tags: ['makeup'],
      src: './public/media/work/work-47.jpg',
      alt: 'Close-up party makeup look with nose ring jewellery by Smart Looks Beauty Clinic',
      instagramUrl: PROFILE_URL, aspect: '4 / 5', objectPosition: '50% 25%', kind: 'Post'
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
