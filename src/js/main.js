/**
 * Smart Looks Beauty Clinic - Main JS
 * Handles: config hydration, nav, reveals, gallery/lightbox,
 * WhatsApp appointment booking + form validation.
 */
(function () {
  'use strict';

  // ---------- UTIL ----------
  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));

  const BUSINESS = window.BUSINESS || {};
  const WA_NUMBER = (BUSINESS.whatsappNumber || '').replace(/\D/g, '');
  const WA_ENABLED = Boolean(BUSINESS.whatsappEnabled && WA_NUMBER);

  function sanitizePhoneDisplay(num) {
    return num || '';
  }

  function buildWhatsAppUrl(message) {
    const text = encodeURIComponent(message);
    if (!WA_ENABLED) return null;
    return `https://wa.me/${WA_NUMBER}?text=${text}`;
  }

  function defaultMessage(serviceName) {
    const service = serviceName ? serviceName : '[Service]';
    return [
      'Hello Smart Looks Beauty Clinic!',
      '',
      'I would like to request an appointment.',
      '',
      'Name: [Your Name]',
      `Service: ${service}`,
      'Preferred Date: [Preferred Date]',
      'Preferred Time: [Preferred Time]',
      'Additional Details: ',
      '',
      'Please confirm availability.',
      '',
      'Thank you!'
    ].join('\n');
  }

  function setWhatsAppLink(el, serviceName) {
    if (!el) return;
    const msg = defaultMessage(serviceName || '');
    const url = buildWhatsAppUrl(msg);
    if (url) {
      el.setAttribute('href', url);
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
      el.classList.remove('is-disabled');
      el.removeAttribute('aria-disabled');
    } else {
      el.setAttribute('href', '#appointment');
      el.removeAttribute('target');
      el.removeAttribute('rel');
      el.dataset.disabledWa = 'true';
    }
  }

  function showFormFeedback(msg, type) {
    const el = $('#form-feedback');
    if (!el) return;
    el.textContent = msg;
    el.className = 'form-feedback' + (type ? ' ' + type : '');
  }
  function clearFormFeedback() { showFormFeedback('', ''); }

  function setError(id, msg) {
    const el = $(id);
    if (el) el.textContent = msg || '';
  }
  function clearErrors() {
    ['#err-name', '#err-service', '#err-date', '#err-time'].forEach(id => setError(id, ''));
    $$('.form-input').forEach(i => i.classList.remove('has-error'));
  }

  // ---------- MEDIA REGISTRY (zero-duplicate) ----------
  function getRegistry() {
    return window.PortfolioMedia || window.InstagramMediaRegistry || { items: [], getBySlot: function () { return null; }, getBySection: function () { return []; }, getWorkItems: function () { return []; }, validate: function () { return []; } };
  }

  function applyMediaRegistry() {
    const reg = getRegistry();
    if (reg.validate) reg.validate();

    const heroMap = {
      'hero-primary': '#hero-media-primary'
    };
    Object.keys(heroMap).forEach(slotId => {
      const item = reg.getBySlot ? reg.getBySlot(slotId) : null;
      const img = $(heroMap[slotId]);
      if (item && img) {
        img.src = item.src || item.mediaUrl || item.posterUrl || img.src;
        img.alt = item.alt || img.alt;
      }
    });

  }

  // ---------- HYDRATE FROM CONFIG ----------
  function hydrateConfig() {
    // phone
    const phoneDisplay = BUSINESS.phoneDisplay || '+91 83281 52044';
    const phoneE164 = (BUSINESS.phoneE164 || '+918328152044').replace(/\s/g, '');
    const telHref = `tel:${phoneE164}`;
    ['#appointment-phone', '#contact-phone', '#call-btn', '#footer-phone'].forEach(id => {
      const el = $(id);
      if (el) { el.textContent = phoneDisplay; el.setAttribute('href', telHref); }
    });
    const secondaryPhoneDisplay = BUSINESS.secondaryPhoneDisplay || '+91 99851 31990';
    const secondaryTelHref = `tel:${(BUSINESS.secondaryPhoneE164 || '+919985131990').replace(/\s/g, '')}`;
    ['#footer-phone-2', '#appointment-phone-2'].forEach(id => {
      const el = $(id);
      if (el) { el.textContent = secondaryPhoneDisplay; el.setAttribute('href', secondaryTelHref); }
    });

    // address
    const addr = BUSINESS.address;
    if (addr) {
      const contactAddr = $('#contact-address');
      if (contactAddr) {
        contactAddr.innerHTML = `${escapeHtml(addr.line1)}, ${escapeHtml(addr.line2)},<br>${escapeHtml(addr.area)}, ${escapeHtml(addr.city)},<br>${escapeHtml(addr.state)} ${escapeHtml(addr.pincode)}`;
      }
      const footerAddr = $('#footer-address');
      if (footerAddr) {
        footerAddr.innerHTML = `${escapeHtml(addr.line1)}, ${escapeHtml(addr.area)},<br>${escapeHtml(addr.city)}, ${escapeHtml(addr.state)} ${escapeHtml(addr.pincode)}`;
      }
    }

    // directions / map
    if (BUSINESS.mapDirectionsUrl) {
      const dir = $('#directions-link');
      if (dir) dir.setAttribute('href', BUSINESS.mapDirectionsUrl);
    }
    if (BUSINESS.mapEmbedUrl) {
      const map = $('#map-iframe');
      if (map) map.setAttribute('src', BUSINESS.mapEmbedUrl);
    }

    // hours
    if (Array.isArray(BUSINESS.hours && BUSINESS.hours.display)) {
      const list = $('#hours-list');
      const hoursHtml = BUSINESS.hours.display.map(h =>
          `<li><span>${escapeHtml(h.days)}</span><span>${escapeHtml(h.time)}</span></li>`
        ).join('');
      if (list) list.innerHTML = hoursHtml;
      const footerHours = $('#footer-hours');
      if (footerHours) footerHours.innerHTML = hoursHtml;
    }

    // whatsapp links (all WA buttons)
    $$('.js-whatsapp').forEach(el => {
      const service = el.dataset.service || '';
      setWhatsAppLink(el, service);
    });

    // instagram links
    const ig = (BUSINESS.social && BUSINESS.social.instagram) ? BUSINESS.social.instagram : 'https://www.instagram.com/vanitha.kiran/';
    $$('.js-instagram-link').forEach(el => { el.setAttribute('href', ig); el.setAttribute('target','_blank'); el.setAttribute('rel','noopener noreferrer'); });

    // footer whatsapp
    const footerWa = $('#footer-whatsapp') || $('#footer-book-btn');
    if (footerWa) setWhatsAppLink(footerWa, '');
    const floatWa = $('#whatsapp-float');
    if (floatWa) setWhatsAppLink(floatWa, '');
    const contactWa = $('#contact-whatsapp-btn');
    if (contactWa) setWhatsAppLink(contactWa, '');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
  // ---------- NAV ----------
  function initNav() {
    const header = $('#site-header');
    const toggle = $('#nav-toggle');
    const menu = $('#nav-menu');
    const navLinks = $$('.nav-link');
    if (!header) return;

    const onScroll = () => {
      const scrolled = window.scrollY > 20;
      header.classList.toggle('scrolled', scrolled);
      const pct = $('#scroll-pct');
      if (pct) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        pct.textContent = (max > 0 ? Math.round((window.scrollY / max) * 100) : 0) + '%';
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (toggle && menu) {
      toggle.addEventListener('click', () => {
        const isOpen = menu.classList.toggle('open');
        toggle.classList.toggle('open', isOpen);
        header.classList.toggle('menu-open', isOpen);
        toggle.setAttribute('aria-expanded', String(isOpen));
        toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
        toggle.textContent = isOpen ? 'Close' : 'Menu';
        document.body.classList.toggle('nav-open', isOpen);
      });

      // close on link click
      $$('#nav-menu a[href^="#"]').forEach(a => {
        a.addEventListener('click', () => {
          menu.classList.remove('open');
          toggle.classList.remove('open');
          header.classList.remove('menu-open');
          toggle.setAttribute('aria-expanded', 'false');
          toggle.setAttribute('aria-label', 'Open menu');
          toggle.textContent = 'Menu';
          document.body.classList.remove('nav-open');
        });
      });

      // close on outside click
      document.addEventListener('click', (e) => {
        if (!menu.classList.contains('open')) return;
        if (header.contains(e.target)) return;
        menu.classList.remove('open');
        toggle.classList.remove('open');
        header.classList.remove('menu-open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('nav-open');
      });

      // close on Escape
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && menu.classList.contains('open')) {
          menu.classList.remove('open');
          toggle.classList.remove('open');
          header.classList.remove('menu-open');
          toggle.setAttribute('aria-expanded', 'false');
          document.body.classList.remove('nav-open');
          toggle.focus();
        }
      });

      // reset on resize to desktop
      let resizeTimer;
      window.addEventListener('resize', () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
          if (window.innerWidth > 980) {
            menu.classList.remove('open');
            toggle.classList.remove('open');
            header.classList.remove('menu-open');
            toggle.setAttribute('aria-expanded', 'false');
            document.body.classList.remove('nav-open');
          }
        }, 100);
      });
    }

    // active link on scroll
    const sections = $$('section[id]');
    const setActive = () => {
      const offset = 140;
      let currentId = '';
      sections.forEach(sec => {
        const top = sec.offsetTop - offset;
        const bottom = top + sec.offsetHeight;
        if (window.scrollY >= top && window.scrollY < bottom) currentId = sec.id;
      });
      navLinks.forEach(link => {
        const href = link.getAttribute('href') || '';
        const match = href === `#${currentId}`;
        link.classList.toggle('active', match);
      });
    };
    window.addEventListener('scroll', setActive, { passive: true });
    setActive();
  }
  // ---------- REVEAL ON SCROLL ----------
  function initReveal() {
    const items = $$('.reveal');
    if (!items.length) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(el => io.observe(el));
  }

  // ---------- SMOOTH ANCHOR OFFSET ----------
  function initSmoothAnchors() {
    // CSS scroll-behavior handles most; this ensures offset for fixed header
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute('href');
      if (!id || id === '#') return;
      const target = $(id);
      if (!target) return;
      e.preventDefault();
      const headerH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h'), 10) || 84;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH + 2;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: Math.max(top, 0), behavior: reduce ? 'auto' : 'smooth' });
      // update hash without jump
      history.pushState(null, '', id);
    });
  }
  // ---------- SERVICES ----------
  function initServices() {
    const grid = $('#services-grid');
    const select = $('#service-select');
    const services = Array.isArray(BUSINESS.services) ? BUSINESS.services : [];
    const reg = getRegistry();
    const serviceMedia = (reg.getBySection ? reg.getBySection('services') : []).slice();

    if (grid) {
      const accents = [
        'linear-gradient(90deg,#D49B4B,#E07A8A,#B81D5C)',
        'linear-gradient(90deg,#F0A6A0,#D45C8A,#8A3A7A)',
        'linear-gradient(90deg,#E8C38A,#D48A9A,#8A3A7A)',
        'linear-gradient(90deg,#F0B8A0,#E07A8A,#B44A7A)',
        'linear-gradient(90deg,#E2B8D0,#C45C8A,#7A3A8A)'
      ];
      grid.innerHTML = services.map((s, i) => {
        const index = String(i + 1).padStart(2, '0');
        const waUrl = buildWhatsAppUrl(`Hello Smart Looks Beauty Clinic, I would like to enquire about ${s.name}. Please share the details.`) || '#appointment';
        const waAttrs = WA_ENABLED
          ? `href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer"`
          : `href="#appointment" data-scroll-to-form="true" data-service-name="${escapeHtml(s.name)}"`;
        const media = serviceMedia[i] || null;
        const imgSrc = escapeHtml((media && (media.src || media.mediaUrl || media.posterUrl)) || s.image || '');
        const imgAlt = escapeHtml((media && media.alt) || s.imageAlt || s.name);
        const fallback = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='900' height='1125'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%23f8ece8'/%3E%3Cstop offset='100%25' stop-color='%23ead2ca'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill='url(%23g)' width='900' height='1125'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%236a3b4a' font-family='Georgia,serif' font-size='34'%3ESmart Looks%3C/text%3E%3C/svg%3E";
        const accent = accents[i % accents.length];
        const slot = media ? ` data-media-slot="${escapeHtml(media.slot || media.slotId || media.id || '')}"` : '';
        return `
        <article class="service-card reveal" id="service-${escapeHtml(s.id || i)}"${slot}>
          <div class="service-card-image service-media">
            <img
              class="service-image"
              src="${imgSrc}"
              alt="${imgAlt}"
              loading="lazy"
              decoding="async"
              width="900"
              height="1125"
              style="object-position:${escapeHtml((media && media.objectPosition) || s.imageObjectPosition || '50% 25%')};"
              onerror="this.onerror=null;this.src='${fallback}';this.classList.add('img-fallback');">
            <div class="service-media-overlay" aria-hidden="true"></div><div class="service-caption-glass"><span>${escapeHtml(s.name)}</span><span aria-hidden="true">→</span></div>
          </div>
          <div class="service-body">
            <span class="service-accent" style="background:${accent}" aria-hidden="true"></span>
            <div class="service-topline">
              <span class="service-index">${index}</span>
              <span class="service-tag">Smart Looks</span>
            </div>
            <h3 class="service-name">${escapeHtml(s.name)}</h3>
            <p class="service-desc">${escapeHtml(s.description || '')}</p>
            <div class="service-actions">
              <a class="service-book-btn js-service-book" ${waAttrs} data-service="${escapeHtml(s.name)}" aria-label="Book ${escapeHtml(s.name)} on WhatsApp">
                <span>Book This Service</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </a>
            </div>
          </div>
        </article>`;
      }).join('');
    }

    if (select) {
      // keep first placeholder option
      const first = select.querySelector('option[value=""]');
      select.innerHTML = '';
      const placeholder = document.createElement('option');
      placeholder.value = '';
      placeholder.textContent = 'Choose a service';
      select.appendChild(placeholder);
      services.forEach(s => {
        const opt = document.createElement('option');
        opt.value = s.name;
        opt.textContent = s.name;
        select.appendChild(opt);
      });
    }

    // Render compact service tag strip (replaces bulky duplicate menu) - NO images, WA prefill only
    const menuGrid = $('#service-menu-grid');
    const menu = Array.isArray(BUSINESS.serviceMenu) ? BUSINESS.serviceMenu : [];
    if (menuGrid && menu.length) {
      const items = [];
      menu.forEach(group => (group.items || []).forEach(item => {
        if (!/message us on WhatsApp/i.test(item)) items.push({ item, cat: group.category });
      }));
      menuGrid.innerHTML = items.map(({item, cat}) => {
        const waUrl = buildWhatsAppUrl(`Hello Smart Looks Beauty Clinic, I would like to enquire about ${item}. Please share details and availability.`) || '#appointment';
        const attrs = WA_ENABLED ? `href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer"` : `href="#appointment" data-scroll-to-form="true" data-service-name="${escapeHtml(item)}"`;
        return `<a class="service-tag-pill js-service-book" ${attrs} data-service="${escapeHtml(item)}" aria-label="Enquire about ${escapeHtml(item)} on WhatsApp"><span class="service-tag-pill-dot" aria-hidden="true"></span><span class="service-tag-pill-text">${escapeHtml(item)}</span><span class="service-tag-pill-cat">${escapeHtml(cat)}</span></a>`;
      }).join('');
    }

    // ensure dynamically rendered reveal items are observed
    if (grid) {
      const items = $$('.reveal:not(.visible)', grid);
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce || !('IntersectionObserver' in window)) { items.forEach(el => el.classList.add('visible')); }
      else {
        const io = new IntersectionObserver((entries) => { entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); } }); }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        items.forEach((el, i) => { el.style.transitionDelay = `${Math.min(i * 70, 350)}ms`; io.observe(el); });
      }
    }

    // If WA disabled, service buttons scroll to form and preselect
    if (!WA_ENABLED) {
      document.addEventListener('click', (e) => {
        const btn = e.target.closest('.js-service-book[data-scroll-to-form="true"]');
        if (!btn) return;
        e.preventDefault();
        const name = btn.getAttribute('data-service-name') || btn.dataset.service || '';
        preselectService(name);
        scrollToAppointment();
        showFormFeedback('WhatsApp number is not configured. Please call the clinic to request an appointment.', '');
      });
    }
  }

  function preselectService(name) {
    if (!name) return;
    const select = $('#service-select');
    if (!select) return;
    const match = Array.from(select.options).find(o => o.value.toLowerCase() === name.toLowerCase());
    if (match) {
      select.value = match.value;
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }

  function scrollToAppointment() {
    const target = $('#appointment');
    if (!target) return;
    const headerH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h'), 10) || 84;
    const top = target.getBoundingClientRect().top + window.scrollY - headerH + 2;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: Math.max(top, 0), behavior: reduce ? 'auto' : 'smooth' });
    history.pushState(null, '', '#appointment');
  }
  // ---------- INSTAGRAM SHOWCASE (delegates to modular instagram-feed.js) ----------
  let galleryItems = []; // kept for compatibility

  function initInstagramShowcase() {
    if (window.InstagramFeed && typeof window.InstagramFeed.init === 'function') {
      window.InstagramFeed.init({
        prefillService: preselectService,
        scrollToAppointment: scrollToAppointment,
      });
      return;
    }
    // Fallback if module missing: render curated posts from config
    const grid = $('#gallery-grid');
    if (!grid) return;
    const ig = (BUSINESS.instagramFeed || {});
    const posts = (ig.posts || BUSINESS.gallery || []).map((p, i) => ({
      id: p.id || i, src: p.image || p.src, thumb: p.image || p.thumb || p.src,
      alt: p.caption || p.alt || 'Smart Looks', caption: p.caption || '', category: p.category || 'bridal',
      isReel: p.type === 'reel', permalink: p.permalink || (BUSINESS.social && BUSINESS.social.instagram) || '#',
      service: p.service || 'Bridal Makeup'
    }));
    grid.innerHTML = posts.map((item, i) => `<button class="gallery-item reveal" type="button" data-index="${i}" data-category="${escapeHtml(item.category)}" aria-label="Open image"><img class="gallery-image" src="${escapeHtml(item.thumb)}" alt="${escapeHtml(item.alt)}" loading="lazy" decoding="async" width="800" height="1000"><div class="gallery-overlay" aria-hidden="true"><span class="gallery-overlay-label">View</span></div></button>`).join('');
    galleryItems = posts;
  }

  // ---------- BOOKING FORM / WHATSAPP ----------
  function initBooking() {
    const form = $('#booking-form');
    const dateInput = $('#preferred-date');
    if (!form) return;

    // set min date to today (local)
    if (dateInput) {
      dateInput.min = getTodayLocal();
    }

    // Nav/hero/cinematic/footer-cta are WhatsApp buttons (href set by hydrateConfig).
    // We keep them as direct WhatsApp links. The appointment form below provides the detailed flow.
    // No click interception needed.

    // Floating / contact WhatsApp buttons: open WhatsApp directly when enabled.
    [$('#whatsapp-float'), $('#contact-whatsapp-btn'), $('#footer-whatsapp')].forEach(el => {
      if (!el) return;
      el.addEventListener('click', (e) => {
        if (WA_ENABLED) return; // let href work
        e.preventDefault();
        scrollToAppointment();
        showFormFeedback('WhatsApp number is not configured. Please call the clinic to request an appointment.', '');
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      clearFormFeedback();
      clearErrors();

      const name = ($('#customer-name').value || '').trim();
      const service = ($('#service-select').value || '').trim();
      const date = ($('#preferred-date').value || '').trim();
      const time = ($('#preferred-time').value || '').trim();
      const note = ($('#customer-note').value || '').trim();

      let ok = true;

      if (!name) {
        setError('#err-name', 'Please enter your name.');
        $('#customer-name').classList.add('has-error');
        ok = false;
      } else if (name.length < 2) {
        setError('#err-name', 'Please enter a full name.');
        $('#customer-name').classList.add('has-error');
        ok = false;
      }

      if (!service) {
        setError('#err-service', 'Please select a service.');
        $('#service-select').classList.add('has-error');
        ok = false;
      }

      if (!date) {
        setError('#err-date', 'Please choose a preferred date.');
        $('#preferred-date').classList.add('has-error');
        ok = false;
      } else {
        const today = getTodayLocal();
        if (date < today) {
          setError('#err-date', 'Please choose today or a future date.');
          $('#preferred-date').classList.add('has-error');
          ok = false;
        }
      }

      if (!time) {
        setError('#err-time', 'Please choose a preferred time.');
        $('#preferred-time').classList.add('has-error');
        ok = false;
      }

      if (!ok) {
        showFormFeedback('Please fix the highlighted fields before sending your request.', '');
        const firstErr = form.querySelector('.has-error');
        if (firstErr) firstErr.focus({ preventScroll: false });
        return;
      }

      if (!WA_ENABLED) {
        showFormFeedback('WhatsApp number is not configured. Please call the clinic directly to request your appointment.', '');
        return;
      }

      const formattedDate = formatDateForMessage(date);
      const message = [
        'Hello Smart Looks Beauty Clinic!',
        '',
        'I would like to request an appointment.',
        '',
        `Name: ${name}`,
        `Service: ${service}`,
        `Preferred Date: ${formattedDate}`,
        `Preferred Time: ${time}`,
        `Additional Details: ${note || 'N/A'}`,
        '',
        'Please confirm availability.',
        '',
        'Thank you!'
      ].join('\n');

      const url = buildWhatsAppUrl(message);
      if (!url) {
        showFormFeedback('Could not open WhatsApp. Please call the clinic directly.', '');
        return;
      }

      showFormFeedback('Opening WhatsApp with your appointment request...', 'success');
      // Use window.open for better compatibility
      const win = window.open(url, '_blank', 'noopener,noreferrer');
      if (!win) {
        // popup blocked fallback
        window.location.href = url;
      }
    });

    // clear field error on input
    form.addEventListener('input', (e) => {
      const t = e.target;
      if (t.classList && t.classList.contains('form-input')) {
        t.classList.remove('has-error');
        const idMap = {
          'customer-name': '#err-name',
          'service-select': '#err-service',
          'preferred-date': '#err-date',
          'preferred-time': '#err-time'
        };
        if (idMap[t.id]) setError(idMap[t.id], '');
      }
    });
    form.addEventListener('change', (e) => {
      const t = e.target;
      if (t.classList && t.classList.contains('form-input')) {
        t.classList.remove('has-error');
        const idMap = {
          'customer-name': '#err-name',
          'service-select': '#err-service',
          'preferred-date': '#err-date',
          'preferred-time': '#err-time'
        };
        if (idMap[t.id]) setError(idMap[t.id], '');
      }
    });
  }

  function getTodayLocal() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function formatDateForMessage(isoDate) {
    // isoDate is YYYY-MM-DD
    const parts = isoDate.split('-');
    if (parts.length !== 3) return isoDate;
    const [y, m, d] = parts.map(Number);
    const dt = new Date(y, m - 1, d);
    if (Number.isNaN(dt.getTime())) return isoDate;
    return dt.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }
  function initRealImages() {
    // For images with data-real-src: try loading the real JPG; if it loads, swap it in.
    const imgs = $$('img[data-real-src]');
    imgs.forEach(img => {
      const real = img.getAttribute('data-real-src');
      if (!real) return;
      const probe = new Image();
      probe.onload = function() {
        img.src = real;
        img.classList.remove('is-placeholder');
      };
      probe.src = real;
    });
  }

  // ---------- MISC ----------
  function initFooterYear() {
    const y = $('#footer-year');
    if (y) y.textContent = String(new Date().getFullYear());
  }

  function initServiceCardPrefillOnHash() {
    // if someone lands on #appointment?service=...
    const params = new URLSearchParams(window.location.search);
    const service = params.get('service');
    if (service) {
      preselectService(service);
      // delay to allow layout
      setTimeout(scrollToAppointment, 150);
    }
  }

  function initConfigWarning() {
    if (WA_ENABLED) return;
    // show a small dev warning banner
    const banner = document.createElement('div');
    banner.setAttribute('role', 'status');
    banner.style.cssText = 'position:fixed;left:16px;bottom:16px;z-index:900;max-width:340px;background:#6B3A2E;color:#fff;padding:14px 16px;font:13px/1.6 Outfit,Arial,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.2);';
    banner.innerHTML = '<strong style="display:block;margin-bottom:4px;font-size:11px;letter-spacing:.1em;text-transform:uppercase;">Configuration needed</strong>WhatsApp number is not configured in <code>src/config/business.js</code>. Booking links are disabled until a verified number is set.';
    document.body.appendChild(banner);
    // move float up
    const float = $('#whatsapp-float');
    if (float) float.style.bottom = '96px';
  }


  function initTheme() {
    const btn = $('#theme-toggle');
    if (!btn) return;
    const sync = () => {
      const night = document.documentElement.getAttribute('data-theme') === 'night';
      btn.textContent = night ? 'Light' : 'Night';
      btn.setAttribute('aria-pressed', String(night));
    };
    sync();
    btn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'night' ? 'light' : 'night';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('sl-theme', next); } catch (e) {}
      sync();
    });
  }

  function initPreloader() {
    const pre = $('#preloader');
    const pct = $('#preloader-pct');
    if (!pre) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let seen = false;
    try { seen = Boolean(sessionStorage.getItem('sl-seen')); sessionStorage.setItem('sl-seen','1'); } catch(e) {}
    if (reduce || seen) { pre.classList.add('done'); setTimeout(() => pre.remove(), 600); return; }
    let n = 0;
    const timer = setInterval(() => {
      n = Math.min(100, n + Math.ceil(Math.random() * 18));
      if (pct) pct.textContent = n + '%';
      if (n >= 100) { clearInterval(timer); pre.classList.add('done'); setTimeout(() => pre.remove(), 650); }
    }, 70);
    pre.addEventListener('click', () => { clearInterval(timer); pre.classList.add('done'); setTimeout(() => pre.remove(), 650); });
  }

  // ---------- INIT ----------
  function init() {
    hydrateConfig();
    applyMediaRegistry();
    initNav();
    initServices();
    initInstagramShowcase();
    // lightbox is wired by instagram-feed.js; keep fallback only if module absent
    if (!(window.InstagramFeed) && typeof initLightbox === 'function') initLightbox();
    initBooking();
    initSmoothAnchors();
    initReveal();
    initTheme();
    initPreloader();
    initFooterYear();
    initServiceCardPrefillOnHash();
    initConfigWarning();
    initRealImages();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
