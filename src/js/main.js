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
      if (list) {
        list.innerHTML = BUSINESS.hours.display.map(h =>
          `<li><span class="hours-day">${escapeHtml(h.days)}</span><span class="hours-time">${escapeHtml(h.time)}</span></li>`
        ).join('');
      }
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
    const footerWa = $('#footer-whatsapp');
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

    if (grid) {
      grid.innerHTML = services.map((s, i) => {
        const index = String(i + 1).padStart(2, '0');
        const waUrl = buildWhatsAppUrl(`Hello Smart Looks Beauty Clinic, I would like to enquire about ${s.name}. Please share the details.`) || '#appointment';
        const waAttrs = WA_ENABLED
          ? `href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer"`
          : `href="#appointment" data-scroll-to-form="true" data-service-name="${escapeHtml(s.name)}"`;
        const imgSrc = escapeHtml(s.image || '');
        const fallback = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='900' height='1125'%3E%3Crect fill='%23e8d5c8' width='900' height='1125'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23704a56' font-family='Georgia,serif' font-size='28'%3ESmart Looks%3C/text%3E%3C/svg%3E";
        return `
        <article class="service-card reveal" id="service-${escapeHtml(s.id || i)}">
          <div class="service-media">
            <img
              class="service-image"
              src="${imgSrc}"
              alt="${escapeHtml(s.imageAlt || s.name)}"
              loading="${i < 3 ? 'eager' : 'lazy'}"
              ${i < 3 ? 'fetchpriority="high"' : ''}
              decoding="async"
              width="900"
              height="1125"
              style="${s.imageObjectPosition ? `object-position:${escapeHtml(s.imageObjectPosition)};` : ''}"
              onerror="this.onerror=null;this.src='${fallback}';this.classList.add('img-fallback');">
            <div class="service-media-overlay" aria-hidden="true"></div>
            ${s.imageIsStock ? '<span class="service-photo-note">Representative photo</span>' : ''}
          </div>
          <div class="service-body">
            <span class="service-index">${index}</span>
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

    // Render categorized service menu
    const menuGrid = $('#service-menu-grid');
    const menu = Array.isArray(BUSINESS.serviceMenu) ? BUSINESS.serviceMenu : [];
    if (menuGrid && menu.length) {
      menuGrid.innerHTML = menu.map(group => `
        <div class="menu-group">
          <h3 class="menu-group-title">${escapeHtml(group.category)}</h3>
          <ul class="menu-list">
            ${(group.items || []).map(item => `<li class="menu-item"><span class="menu-dot" aria-hidden="true"></span><span>${escapeHtml(item)}</span></li>`).join('')}
          </ul>
        </div>`).join('');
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
  // ---------- GALLERY & LIGHTBOX ----------
  let galleryItems = [];
  let currentIndex = 0;

  function initGallery() {
    const grid = $('#gallery-grid');
    const filterWrap = $('#gallery-filters');
    galleryItems = Array.isArray(BUSINESS.gallery) ? BUSINESS.gallery : [];
    if (!grid) return;

    const cats = Array.isArray(BUSINESS.galleryCategories) ? BUSINESS.galleryCategories : null;
    const activeCats = new Set(galleryItems.map(i => i.category || 'all'));
    if (filterWrap && cats) {
      filterWrap.innerHTML = cats
        .filter(c => c.id === 'all' || activeCats.has(c.id))
        .map((c, i) => `<button class="filter-btn${i === 0 ? ' active' : ''}" type="button" data-filter="${escapeHtml(c.id)}">${escapeHtml(c.label)}</button>`)
        .join('');
      filterWrap.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;
        const filter = btn.dataset.filter || 'all';
        $$('.filter-btn', filterWrap).forEach(b => b.classList.toggle('active', b === btn));
        $$('.gallery-item', grid).forEach(item => {
          const cat = item.dataset.category || 'all';
          const show = filter === 'all' || cat === filter;
          item.hidden = !show;
          item.style.display = show ? '' : 'none';
        });
      });
    }

    grid.innerHTML = galleryItems.map((item, i) => {
      const cat = escapeHtml(item.category || 'all');
      const badge = item.placeholder ? '<span class="gallery-badge">Placeholder</span>' : '';
      return `
      <button class="gallery-item reveal" type="button" data-index="${i}" data-category="${cat}" aria-label="Open image ${i + 1}: ${escapeHtml(item.alt || 'Gallery image')}">
        ${badge}
        <img
          class="gallery-image"
          src="${escapeHtml(item.thumb || item.src)}"
          alt="${escapeHtml(item.alt || 'Smart Looks gallery image')}"
          loading="lazy"
          decoding="async"
          width="800"
          height="1000">
        <div class="gallery-overlay" aria-hidden="true">
          <span class="gallery-overlay-label">View</span>
          <span class="gallery-overlay-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>
          </span>
        </div>
      </button>`;
    }).join('');

    const notice = $('#gallery-notice');
    if (notice) notice.style.display = 'flex';

    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('.gallery-item');
      if (!btn) return;
      const idx = Number(btn.dataset.index);
      if (Number.isNaN(idx)) return;
      // build visible index list for lightbox navigation
      const visible = $$('.gallery-item', grid).filter(el => !el.hidden && el.style.display !== 'none');
      const visibleIndices = visible.map(el => Number(el.dataset.index));
      openLightbox(idx, visibleIndices.length ? visibleIndices : null);
    });
  }

  function initLightbox() {
    const lb = $('#lightbox');
    if (!lb) return;
    $('#lightbox-close').addEventListener('click', closeLightbox);
    $('#lightbox-backdrop').addEventListener('click', closeLightbox);
    $('#lightbox-prev').addEventListener('click', () => stepLightbox(-1));
    $('#lightbox-next').addEventListener('click', () => stepLightbox(1));

    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
      trapFocus(e, lb);
    });

    // touch swipe
    let touchStartX = 0;
    let touchEndX = 0;
    lb.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].clientX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 45) stepLightbox(diff > 0 ? 1 : -1);
    }, { passive: true });
  }

  let lightboxIndices = null; // null = all

  function openLightbox(index, visibleIndices) {
    lightboxIndices = Array.isArray(visibleIndices) && visibleIndices.length ? visibleIndices : null;
    currentIndex = index;
    renderLightbox();
    const lb = $('#lightbox');
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lb-open');
    window.requestAnimationFrame(() => $('#lightbox-close').focus({ preventScroll: true }));
  }

  function closeLightbox() {
    const lb = $('#lightbox');
    if (!lb.classList.contains('open')) return;
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lb-open');
    const origin = $(`.gallery-item[data-index="${currentIndex}"]`);
    if (origin) origin.focus({ preventScroll: true });
  }

  function stepLightbox(dir) {
    if (!galleryItems.length) return;
    const list = lightboxIndices || galleryItems.map((_, i) => i);
    const pos = list.indexOf(currentIndex);
    const nextPos = ( (pos < 0 ? 0 : pos) + dir + list.length ) % list.length;
    currentIndex = list[nextPos];
    renderLightbox();
  }

  function renderLightbox() {
    const item = galleryItems[currentIndex];
    if (!item) return;
    const list = lightboxIndices || galleryItems.map((_, i) => i);
    const pos = list.indexOf(currentIndex);
    const img = $('#lightbox-image');
    const caption = $('#lightbox-caption');
    const counter = $('#lightbox-counter');
    img.onerror = null;
    img.src = item.src;
    img.alt = item.alt || 'Gallery image';
    caption.textContent = item.caption || 'Smart Looks Beauty Clinic';
    counter.textContent = `${(pos < 0 ? 0 : pos) + 1} / ${list.length}`;
  }

  function trapFocus(e, container) {
    if (e.key !== 'Tab') return;
    const focusable = $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', container)
      .filter(el => !el.disabled && el.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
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

  // ---------- INIT ----------
  function init() {
    hydrateConfig();
    initNav();
    initServices();
    initGallery();
    initLightbox();
    initBooking();
    initSmoothAnchors();
    initReveal();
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
