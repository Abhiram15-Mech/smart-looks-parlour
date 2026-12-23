/**
 * Smart Looks - Instagram showcase (registry-driven).
 * Zero-duplicate policy: renders unique items from window.InstagramMediaRegistry.
 * Supports image posts and reel/video previews (local video mediaUrl) with Instagram deep links.
 */
(function () {
  'use strict';

  var CATEGORIES = [
    { id: 'all', label: 'All' },
    { id: 'bridal', label: 'Bridal' },
    { id: 'party', label: 'Party Makeup' },
    { id: 'hairstyling', label: 'Hairstyling' },
    { id: 'reel', label: 'Reels' }
  ];

  function $(s, ctx) { return (ctx || document).querySelector(s); }
  function $$(s, ctx) { return Array.from((ctx || document).querySelectorAll(s)); }
  function esc(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function getConfig() {
    var B = window.BUSINESS || {};
    var social = B.social || {};
    var handle = ((social.instagramHandle || '@vanitha.kiran')).replace(/^@/, '');
    return {
      handle: handle,
      profileName: B.name || 'Smart Looks Beauty Clinic',
      bio: 'Bridal makeup & hairstyling • Vizianagaram',
      profileImage: './assets/images/instagram/ig-1.jpg',
      profileUrl: social.instagram || 'https://www.instagram.com/' + handle + '/',
      whatsappNumber: (B.whatsappNumber || '').replace(/\D/g, ''),
      whatsappEnabled: Boolean(B.whatsappEnabled && (B.whatsappNumber || '').replace(/\D/g, ''))
    };
  }

  function getRegistry() {
    return window.InstagramMediaRegistry || null;
  }

  function serviceForCategory(cat) {
    var map = { bridal: 'Bridal Makeup', party: 'Party & Occasion Makeup', hairstyling: 'Hairstyling', draping: 'Saree Draping', photoshoot: 'Pre-Wedding & Photoshoot', reel: 'Bridal Makeup' };
    return map[cat] || 'Bridal Makeup';
  }

  function normalize(item, cfg) {
    var type = String(item.type || 'image').toLowerCase();
    var isReel = type === 'reel' || type === 'video';
    var poster = item.posterUrl || item.mediaUrl || cfg.profileImage;
    var mediaUrl = item.mediaUrl || '';
    // For reels, only treat as playable video if we have a real local/video file URL
    var isPlayableVideo = isReel && /\.(mp4|webm|ogg)(\?|#|$)/i.test(mediaUrl);
    return {
      id: item.id || item.slotId,
      slotId: item.slotId || item.id,
      type: isReel ? 'reel' : 'image',
      isReel: isReel,
      isPlayableVideo: isPlayableVideo,
      category: item.category || 'bridal',
      src: poster,
      poster: poster,
      videoUrl: isPlayableVideo ? mediaUrl : '',
      alt: item.alt || item.caption || 'Smart Looks Beauty Clinic',
      caption: item.caption || item.alt || 'Smart Looks Beauty Clinic',
      permalink: item.instagramUrl || cfg.profileUrl,
      service: item.service || serviceForCategory(item.category),
      duration: item.duration || (isReel ? 'Reel' : '')
    };
  }

  function buildWaUrl(cfg, message) {
    if (!cfg.whatsappEnabled) return null;
    return 'https://wa.me/' + cfg.whatsappNumber + '?text=' + encodeURIComponent(message);
  }

  function setStatus(text, isLive) {
    var el = $('#insta-feed-status');
    if (el) el.textContent = text;
    var dot = document.querySelector('.insta-live-dot');
    if (dot) dot.classList.toggle('is-fallback', !isLive);
  }

  function renderFallback(message, profileUrl, handle) {
    var wrap = $('#insta-feed-fallback');
    if (!wrap) return;
    wrap.innerHTML = '<div class="insta-fallback-note"><span class="insta-fallback-icon" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" stroke-width="1.4"/><circle cx="12" cy="12" r="4.2" stroke="currentColor" stroke-width="1.4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor"/></svg></span><p class="insta-fallback-text">' + esc(message) + '</p><a class="text-link" href="' + esc(profileUrl) + '" target="_blank" rel="noopener noreferrer"><span>Open @' + esc(handle) + '</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></a></div>';
  }

  function observeReveals(scope) {
    var items = $$('.reveal:not(.visible)', scope || document);
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) { items.forEach(function (el) { el.classList.add('visible'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  function trapFocus(e, container) {
    if (e.key !== 'Tab') return;
    var focusable = $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', container)
      .filter(function (el) { return !el.disabled && el.offsetParent !== null; });
    if (!focusable.length) return;
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function init(opts) {
    var cfg = getConfig();
    var grid = $('#gallery-grid');
    var filterWrap = $('#gallery-filters');
    if (!grid) return;

    // hydrate profile
    var set = function (id, val) { var el = $(id); if (el) el.textContent = val; };
    set('#insta-handle', '@' + cfg.handle);
    set('#insta-profile-name', cfg.profileName);
    set('#insta-profile-bio', cfg.bio);
    var avatar = document.querySelector('.insta-avatar-img');
    if (avatar && cfg.profileImage) { avatar.src = cfg.profileImage; avatar.alt = cfg.profileName + ' on Instagram'; }

    var reg = getRegistry();
    var rawItems = reg && reg.getWorkItems ? reg.getWorkItems() : [];
    var items = rawItems.map(function (it) { return normalize(it, cfg); });

    // Deduplicate by slotId defensively (should already be unique)
    var seen = {};
    items = items.filter(function (it) {
      var k = it.slotId || it.id;
      if (seen[k]) { console.error('[InstagramFeed] Duplicate slot rendered:', k); return false; }
      seen[k] = true; return true;
    });

    var state = { items: items, index: 0, visible: null };

    function render(list) {
      state.items = list;
      if (filterWrap) {
        var hasReels = list.some(function (i) { return i.isReel; });
        var cats = CATEGORIES.filter(function (c) {
          if (c.id === 'all') return true;
          if (c.id === 'reel') return hasReels;
          return list.some(function (i) { return i.category === c.id; });
        });
        if (cats.length < 2) cats = CATEGORIES.filter(function (c) { return c.id === 'all'; });
        filterWrap.innerHTML = cats.map(function (c, i) {
          return '<button class="filter-btn' + (i === 0 ? ' active' : '') + '" type="button" data-filter="' + esc(c.id) + '">' + esc(c.label) + '</button>';
        }).join('');
        filterWrap.onclick = function (e) {
          var btn = e.target.closest('.filter-btn');
          if (!btn) return;
          var filter = btn.dataset.filter || 'all';
          $$('.filter-btn', filterWrap).forEach(function (b) { b.classList.toggle('active', b === btn); });
          $$('.insta-card[data-category]', grid).forEach(function (card) {
            var cat = card.dataset.category || 'all';
            var isReel = card.dataset.reel === 'true';
            var show = filter === 'all' || (filter === 'reel' ? isReel : cat === filter);
            card.hidden = !show;
            card.style.display = show ? '' : 'none';
          });
          $$('.insta-work-block', grid).forEach(function (block) {
            var any = $$('.insta-card', block).some(function (c) { return !c.hidden && c.style.display !== 'none'; });
            block.style.display = any ? '' : 'none';
          });
        };
      }

      if (!list.length) {
        grid.innerHTML = '<div class="insta-empty">Add unique reference photos/reels to <code>src/data/instagramMedia.js</code> (each with a unique <code>mediaUrl</code>/<code>instagramUrl</code> and <code>assignedSlot</code>).</div>';
        return;
      }

      function cardHtml(item, i) {
        var cap = item.caption || 'Smart Looks Beauty Clinic';
        var shortCap = cap.length > 72 ? cap.slice(0, 72) + '…' : cap;
        var badge = item.isReel ? (item.duration || 'Reel') : 'Post';
        var play = item.isReel ? '<span class="insta-play-badge" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" fill="rgba(0,0,0,0.28)" stroke="rgba(255,255,255,0.9)" stroke-width="1.2"/><polygon points="10,8 16,12 10,16" fill="#fff"/></svg></span>' : '';
        var cta = item.isReel ? 'Watch Reel' : 'View Post';
        return '' +
      '<article class="insta-card reveal" data-index="' + i + '" data-slot="' + esc(item.slotId) + '" data-category="' + esc(item.category) + '" data-reel="' + (item.isReel ? 'true' : 'false') + '">' +
        '<button class="insta-card-media" type="button" data-index="' + i + '" aria-label="Open: ' + esc(cap) + '">' +
          '<img class="insta-card-image" src="' + esc(item.poster || item.src) + '" alt="' + esc(item.alt) + '" loading="lazy" decoding="async" width="800" height="1000">' +
          play +
          '<div class="insta-card-overlay">' +
            '<span class="insta-card-overlay-top">' +
              '<span class="insta-card-type">' + esc(badge) + '</span>' +
              '<span class="insta-card-ig" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" stroke-width="1.4"/><circle cx="12" cy="12" r="4.2" stroke="currentColor" stroke-width="1.4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor"/></svg></span>' +
            '</span>' +
            '<span class="insta-card-overlay-bottom">' +
              '<span class="insta-card-caption">' + esc(shortCap) + '</span>' +
              '<span class="insta-card-view">' + cta + ' <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
            '</span>' +
          '</div>' +
        '</button>' +
        '<div class="insta-card-foot">' +
          '<span class="insta-card-foot-label">' + esc(item.service || serviceForCategory(item.category)) + '</span>' +
          '<a class="insta-card-foot-link" href="' + esc(item.permalink) + '" target="_blank" rel="noopener noreferrer" aria-label="Open on Instagram">Instagram</a>' +
        '</div>' +
      '</article>';
      }

      var reels = list.map(function (item, i) { return { item: item, i: i }; }).filter(function (x) { return x.item.isReel; });
      var posts = list.map(function (item, i) { return { item: item, i: i }; }).filter(function (x) { return !x.item.isReel; });
      var html = '';
      if (posts.length) {
        html += '<div class="insta-work-block" data-block="posts"><div class="insta-work-block-head"><p class="insta-work-block-title">Signature Posts</p><span class="insta-work-block-count">' + posts.length + ' photo' + (posts.length === 1 ? '' : 's') + '</span></div><div class="insta-feed-grid insta-feed-grid-posts">' + posts.map(function (x) { return cardHtml(x.item, x.i); }).join('') + '</div></div>';
      }
      if (reels.length) {
        html += '<div class="insta-work-block" data-block="reels"><div class="insta-work-block-head"><p class="insta-work-block-title">Reels</p><span class="insta-work-block-count">' + reels.length + ' video' + (reels.length === 1 ? '' : 's') + '</span></div><div class="insta-feed-grid insta-feed-grid-reels">' + reels.map(function (x) { return cardHtml(x.item, x.i); }).join('') + '</div></div>';
      }
      if (!reels.length && !posts.length) {
        html = '<div class="insta-empty">No items.</div>';
      }
      grid.innerHTML = html;

      grid.onclick = function (e) {
        if (e.target.closest('.insta-card-foot-link')) return;
        var btn = e.target.closest('.insta-card-media');
        if (!btn) return;
        var idx = Number(btn.dataset.index);
        if (Number.isNaN(idx)) return;
        var visible = $$('.insta-card[data-index]', grid).filter(function (el) { return !el.hidden && el.style.display !== 'none'; });
        state.visible = visible.map(function (el) { return Number(el.dataset.index); });
        openLightbox(idx);
      };

      observeReveals(grid);
    }

    function renderLightbox() {
      var item = state.items[state.index];
      if (!item) return;
      var list = (state.visible && state.visible.length) ? state.visible : state.items.map(function (_, i) { return i; });
      var pos = list.indexOf(state.index);
      var wrap = $('#lightbox-media-wrap');
      var caption = $('#lightbox-caption');
      var counter = $('#lightbox-counter');
      var igBtn = $('#lightbox-ig-btn');
      var igLabel = $('#lightbox-ig-label');
      if (wrap) {
        if (item.isPlayableVideo && item.videoUrl) {
          wrap.innerHTML = '<video class="lightbox-video" id="lightbox-video" controls playsinline preload="metadata" poster="' + esc(item.poster) + '"><source src="' + esc(item.videoUrl) + '">Your browser does not support video.</video>';
          var v = $('#lightbox-video');
          if (v) { v.play().catch(function () {}); }
        } else {
          wrap.innerHTML = '<img class="lightbox-image" id="lightbox-image" src="' + esc(item.src) + '" alt="' + esc(item.alt) + '" width="1200" height="900">' +
            (item.isReel ? '<a class="lightbox-reel-open" href="' + esc(item.permalink) + '" target="_blank" rel="noopener noreferrer"><span class="lightbox-reel-play" aria-hidden="true"><svg width="28" height="28" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" fill="rgba(0,0,0,0.28)" stroke="#fff" stroke-width="1.2"/><polygon points="10,8 16,12 10,16" fill="#fff"/></svg></span><span>Play on Instagram</span></a>' : '');
        }
      }
      if (caption) caption.textContent = item.caption || 'Smart Looks Beauty Clinic';
      if (counter) counter.textContent = ((pos < 0 ? 0 : pos) + 1) + ' / ' + list.length;
      if (igBtn) igBtn.href = item.permalink || cfg.profileUrl;
      if (igLabel) igLabel.textContent = item.isReel ? 'Open Reel on Instagram' : 'View on Instagram';
      var bookBtn = $('#lightbox-book-btn');
      if (bookBtn) {
        var service = item.service || serviceForCategory(item.category);
        var msg = 'Hello Smart Looks Beauty Clinic! I saw this look on Instagram (' + (item.permalink || cfg.profileUrl) + ') and would like to book ' + service + '. Please share availability.';
        var wa = buildWaUrl(cfg, msg);
        if (wa) {
          bookBtn.href = wa;
          bookBtn.onclick = null;
          bookBtn.target = '_blank';
          bookBtn.rel = 'noopener noreferrer';
        } else {
          bookBtn.href = '#appointment';
          bookBtn.onclick = function (ev) { ev.preventDefault(); closeLightbox(); prefillAndScroll(service); };
        }
        bookBtn.dataset.service = service;
      }
    }

    function stopLightboxMedia() {
      var v = $('#lightbox-video');
      if (v && !v.paused) { try { v.pause(); } catch (e) {} }
    }

    function openLightbox(index) {
      state.index = index;
      renderLightbox();
      var lb = $('#lightbox');
      if (!lb) return;
      lb.classList.add('open');
      lb.setAttribute('aria-hidden', 'false');
      document.body.classList.add('lb-open');
      window.requestAnimationFrame(function () { var c = $('#lightbox-close'); if (c) c.focus({ preventScroll: true }); });
    }
    function closeLightbox() {
      var lb = $('#lightbox');
      if (!lb || !lb.classList.contains('open')) return;
      stopLightboxMedia();
      lb.classList.remove('open');
      lb.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('lb-open');
      var origin = document.querySelector('.insta-card-media[data-index="' + state.index + '"]');
      if (origin) origin.focus({ preventScroll: true });
    }
    function step(dir) {
      var list = (state.visible && state.visible.length) ? state.visible : state.items.map(function (_, i) { return i; });
      var pos = list.indexOf(state.index);
      state.index = list[((pos < 0 ? 0 : pos) + dir + list.length) % list.length];
      stopLightboxMedia();
      renderLightbox();
    }
    function prefillAndScroll(serviceName) {
      if (opts && typeof opts.prefillService === 'function') { opts.prefillService(serviceName); opts.scrollToAppointment(); return; }
      var select = $('#service-select');
      if (select && serviceName) {
        var match = Array.from(select.options).find(function (o) { return o.value.toLowerCase() === serviceName.toLowerCase(); });
        if (match) { select.value = match.value; select.dispatchEvent(new Event('change', { bubbles: true })); }
      }
      var target = $('#appointment');
      if (target) {
        var headerH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h'), 10) || 84;
        var top = target.getBoundingClientRect().top + window.scrollY - headerH + 2;
        var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: Math.max(top, 0), behavior: reduce ? 'auto' : 'smooth' });
        history.pushState(null, '', '#appointment');
      }
    }

    var lb = $('#lightbox');
    if (lb && !lb.dataset.igWired) {
      lb.dataset.igWired = 'true';
      $('#lightbox-close').addEventListener('click', closeLightbox);
      $('#lightbox-backdrop').addEventListener('click', closeLightbox);
      $('#lightbox-prev').addEventListener('click', function () { step(-1); });
      $('#lightbox-next').addEventListener('click', function () { step(1); });
      document.addEventListener('keydown', function (e) {
        if (!lb.classList.contains('open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') step(-1);
        if (e.key === 'ArrowRight') step(1);
        trapFocus(e, lb);
      });
      var touchStartX = 0;
      lb.addEventListener('touchstart', function (e) { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
      lb.addEventListener('touchend', function (e) {
        var diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 45) step(diff > 0 ? 1 : -1);
      }, { passive: true });
    }

    window.SmartLooksInstagram = { refresh: function () { render(items); }, getState: function () { return state; }, getConfig: getConfig };
    render(items);
    if (items.length) {
      setStatus('Curated highlights', false);
      renderFallback('Real-time API not connected. Showing unique portfolio items from the media registry.', cfg.profileUrl, cfg.handle);
    } else {
      setStatus('Add media', false);
      renderFallback('No work items yet. Add unique reference photos/reels to src/data/instagramMedia.js (no duplicate mediaUrl/instagramUrl).', cfg.profileUrl, cfg.handle);
    }
  }

  window.InstagramFeed = { init: init, getConfig: getConfig };
})();
