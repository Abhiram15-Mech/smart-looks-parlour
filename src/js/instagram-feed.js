/**
 * Smart Looks - modular Instagram feed/showcase.
 * Supports: Behold.so JSON feed, Instagram Graph API, custom JSON endpoint, or local curated fallback.
 * Configure via window.BUSINESS.instagramFeed in src/config/business.js.
 */
(function () {
  'use strict';

  const CATEGORIES = [
    { id: 'all', label: 'All' },
    { id: 'bridal', label: 'Bridal' },
    { id: 'party', label: 'Party Makeup' },
    { id: 'hairstyling', label: 'Hairstyling' },
    { id: 'reel', label: 'Reels' },
  ];

  function $(s, ctx) { return (ctx || document).querySelector(s); }
  function $$(s, ctx) { return Array.from((ctx || document).querySelectorAll(s)); }
  function esc(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function getConfig() {
    const B = window.BUSINESS || {};
    const ig = B.instagramFeed || {};
    const social = B.social || {};
    const handle = (ig.handle || (social.instagramHandle || '@vanitha.kiran')).replace(/^@/, '');
    return {
      handle,
      profileName: ig.profileName || B.name || 'Smart Looks Beauty Clinic',
      bio: ig.bio || 'Bridal makeup & hairstyling • Vizianagaram',
      profileImage: ig.profileImage || './assets/images/instagram/ig-1.jpg',
      followers: ig.followers || '—',
      postsCount: ig.postsCount || '—',
      provider: String(ig.provider || 'local').toLowerCase(),
      url: ig.url || '',
      accessToken: ig.accessToken || '',
      userId: ig.userId || '',
      limit: Number(ig.limit || 9),
      posts: Array.isArray(ig.posts) ? ig.posts : [],
      profileUrl: social.instagram || `https://www.instagram.com/${handle}/`,
      whatsappNumber: (B.whatsappNumber || '').replace(/\D/g, ''),
      whatsappEnabled: Boolean(B.whatsappEnabled && (B.whatsappNumber || '').replace(/\D/g, '')),
    };
  }

  function detectCategory(caption, explicit, isReel) {
    if (explicit) return String(explicit).toLowerCase();
    const c = String(caption || '').toLowerCase();
    if (/\b(bridal|bride|wedding|muhurtham|pelli|engagement\s*bride)\b/.test(c)) return 'bridal';
    if (/\b(party|reception|sangeet|haldi|occasion|engagement|function|cocktail|guest)\b/.test(c)) return 'party';
    if (/\b(hair|hairstyle|hairstyling|bun|braid|updo|hairdo)\b/.test(c)) return 'hairstyling';
    if (isReel) return 'reel';
    return 'bridal';
  }

  function serviceForCategory(cat) {
    return ({ bridal: 'Bridal Makeup', party: 'Party & Occasion Makeup', hairstyling: 'Hairstyling', reel: 'Bridal Makeup' })[cat] || 'Bridal Makeup';
  }

  function normalizePost(raw, i, cfg) {
    const type = String(raw.media_type || raw.type || '').toLowerCase();
    const isReel = type === 'video' || type === 'reel' || /\/reel\//.test(raw.permalink || raw.url || '');
    const caption = String(raw.caption || raw.title || raw.text || '').trim();
    const category = detectCategory(caption, raw.category, isReel);
    const image = raw.media_url || raw.thumbnail_url || raw.image || raw.src || raw.thumbnail || cfg.profileImage;
    const permalink = raw.permalink || raw.url || raw.link || cfg.profileUrl;
    return {
      id: raw.id || `ig-${i}`,
      src: image,
      thumb: raw.thumbnail_url || image,
      alt: caption ? caption.slice(0, 120) : `Smart Looks Beauty Clinic on Instagram`,
      caption: caption || 'Smart Looks Beauty Clinic',
      category,
      isReel,
      permalink,
      service: raw.service || serviceForCategory(category),
      timestamp: raw.timestamp || raw.date || '',
    };
  }

  async function fetchPosts(cfg) {
    const { provider, url, accessToken, userId, limit } = cfg;
    if (provider === 'behold' && url) {
      const res = await fetch(url, { credentials: 'omit' });
      if (!res.ok) throw new Error('Behold feed error ' + res.status);
      const data = await res.json();
      const list = Array.isArray(data) ? data : (data.posts || data.data || data.media || []);
      return list.slice(0, limit).map((p, i) => normalizePost(p, i, cfg));
    }
    if (provider === 'graph' && accessToken && userId) {
      const fields = 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp';
      const endpoint = `https://graph.instagram.com/${encodeURIComponent(userId)}/media?fields=${encodeURIComponent(fields)}&limit=${limit}&access_token=${encodeURIComponent(accessToken)}`;
      const res = await fetch(endpoint, { credentials: 'omit' });
      if (!res.ok) throw new Error('Graph API error ' + res.status);
      const data = await res.json();
      return (Array.isArray(data.data) ? data.data : []).slice(0, limit).map((p, i) => normalizePost(p, i, cfg));
    }
    if ((provider === 'json' || provider === 'custom') && url) {
      const res = await fetch(url, { credentials: 'omit' });
      if (!res.ok) throw new Error('Feed error ' + res.status);
      const data = await res.json();
      const list = Array.isArray(data) ? data : (data.posts || data.data || data.items || data.media || []);
      return list.slice(0, limit).map((p, i) => normalizePost(p, i, cfg));
    }
    // "elfsight" / "embed" providers are widget-based; use local curated posts for grid + open profile.
    return null;
  }

  function buildWaUrl(cfg, message) {
    if (!cfg.whatsappEnabled) return null;
    return `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  function renderSkeleton(grid, count) {
    grid.innerHTML = Array.from({ length: count }).map((_, i) => `
      <div class="insta-card insta-skeleton" aria-hidden="true" style="--sk-delay:${i * 60}ms">
        <div class="insta-skeleton-media"></div>
        <div class="insta-skeleton-meta"><span class="insta-skeleton-line"></span><span class="insta-skeleton-line short"></span></div>
      </div>`).join('');
  }

  function setStatus(text, isLive) {
    const el = $('#insta-feed-status');
    if (el) el.textContent = text;
    const dot = document.querySelector('.insta-live-dot');
    if (dot) dot.classList.toggle('is-fallback', !isLive);
  }

  function renderFallback(message, profileUrl, handle) {
    const wrap = $('#insta-feed-fallback');
    if (!wrap) return;
    wrap.innerHTML = `
      <div class="insta-fallback-note">
        <span class="insta-fallback-icon" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" stroke-width="1.4"/><circle cx="12" cy="12" r="4.2" stroke="currentColor" stroke-width="1.4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor"/></svg></span>
        <p class="insta-fallback-text">${esc(message)}</p>
        <a class="text-link" href="${esc(profileUrl)}" target="_blank" rel="noopener noreferrer"><span>Open @${esc(handle)}</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
      </div>`;
  }

  function observeReveals(scope) {
    const items = $$('.reveal:not(.visible)', scope || document);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) { items.forEach(el => el.classList.add('visible')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(el => io.observe(el));
  }

  function init(opts) {
    const cfg = getConfig();
    const grid = $('#gallery-grid');
    const filterWrap = $('#gallery-filters');
    if (!grid) return;

    // hydrate profile card
    const set = (id, val) => { const el = $(id); if (el) el.textContent = val; };
    set('#insta-handle', `@${cfg.handle}`);
    set('#insta-profile-name', cfg.profileName);
    set('#insta-profile-bio', cfg.bio);
    set('#insta-posts-count', cfg.postsCount);
    set('#insta-followers-count', cfg.followers);
    const avatar = document.querySelector('.insta-avatar-img');
    if (avatar && cfg.profileImage) { avatar.src = cfg.profileImage; avatar.alt = `${cfg.profileName} on Instagram`; }

    renderSkeleton(grid, Math.min(cfg.limit || 6, 6));

    const state = { items: [], index: 0, visible: null };

    function render(items) {
      state.items = items;
      // filters
      if (filterWrap) {
        const hasReels = items.some(i => i.isReel);
        const cats = CATEGORIES.filter(c => c.id === 'all' || (c.id === 'reel' ? hasReels : items.some(i => i.category === c.id)));
        const finalCats = cats.length > 1 ? cats : CATEGORIES.filter(c => ['all', 'bridal', 'hairstyling', 'party', 'reel'].includes(c.id));
        filterWrap.innerHTML = finalCats.map((c, i) => `<button class="filter-btn${i === 0 ? ' active' : ''}" type="button" data-filter="${esc(c.id)}">${esc(c.label)}</button>`).join('');
        filterWrap.onclick = (e) => {
          const btn = e.target.closest('.filter-btn');
          if (!btn) return;
          const filter = btn.dataset.filter || 'all';
          $$('.filter-btn', filterWrap).forEach(b => b.classList.toggle('active', b === btn));
          $$('.insta-card[data-category]', grid).forEach(card => {
            const cat = card.dataset.category || 'all';
            const isReel = card.dataset.reel === 'true';
            const show = filter === 'all' || (filter === 'reel' ? isReel : cat === filter);
            card.hidden = !show;
            card.style.display = show ? '' : 'none';
          });
        };
      }

      grid.innerHTML = items.map((item, i) => {
        const cap = item.caption || 'Smart Looks Beauty Clinic';
        const shortCap = cap.slice(0, 72) + (cap.length > 72 ? '…' : '');
        return `
      <article class="insta-card reveal" data-index="${i}" data-category="${esc(item.category)}" data-reel="${item.isReel ? 'true' : 'false'}">
        <button class="insta-card-media" type="button" data-index="${i}" aria-label="Open post: ${esc(cap)}">
          <img class="insta-card-image" src="${esc(item.thumb || item.src)}" alt="${esc(item.alt)}" loading="lazy" decoding="async" width="800" height="1000">
          <div class="insta-card-overlay">
            <span class="insta-card-overlay-top">
              <span class="insta-card-type">${item.isReel ? 'Reel' : 'Post'}</span>
              <span class="insta-card-ig" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" stroke-width="1.4"/><circle cx="12" cy="12" r="4.2" stroke="currentColor" stroke-width="1.4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor"/></svg></span>
            </span>
            <span class="insta-card-overlay-bottom">
              <span class="insta-card-caption">${esc(shortCap)}</span>
              <span class="insta-card-view">View on Instagram <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
            </span>
          </div>
        </button>
        <div class="insta-card-foot">
          <span class="insta-card-foot-label">${esc(item.service || serviceForCategory(item.category))}</span>
          <a class="insta-card-foot-link" href="${esc(item.permalink)}" target="_blank" rel="noopener noreferrer" aria-label="View on Instagram">Instagram</a>
        </div>
      </article>`;
      }).join('');

      grid.onclick = (e) => {
        if (e.target.closest('.insta-card-foot-link')) return;
        const btn = e.target.closest('.insta-card-media');
        if (!btn) return;
        const idx = Number(btn.dataset.index);
        if (Number.isNaN(idx)) return;
        const visible = $$('.insta-card[data-index]', grid).filter(el => !el.hidden && el.style.display !== 'none');
        state.visible = visible.map(el => Number(el.dataset.index));
        openLightbox(idx);
      };

      observeReveals(grid);
    }

    function renderLightbox() {
      const item = state.items[state.index];
      if (!item) return;
      const list = state.visible && state.visible.length ? state.visible : state.items.map((_, i) => i);
      const pos = list.indexOf(state.index);
      const img = $('#lightbox-image');
      const caption = $('#lightbox-caption');
      const counter = $('#lightbox-counter');
      if (img) { img.onerror = null; img.src = item.src; img.alt = item.alt || 'Instagram image'; }
      if (caption) caption.textContent = item.caption || 'Smart Looks Beauty Clinic';
      if (counter) counter.textContent = `${(pos < 0 ? 0 : pos) + 1} / ${list.length}`;
      const igBtn = $('#lightbox-ig-btn');
      if (igBtn) igBtn.href = item.permalink || cfg.profileUrl;
      const bookBtn = $('#lightbox-book-btn');
      if (bookBtn) {
        const service = item.service || serviceForCategory(item.category);
        const msg = `Hello Smart Looks Beauty Clinic! I saw this look on Instagram (${item.permalink || cfg.profileUrl}) and would like to book ${service}. Please share availability.`;
        const wa = buildWaUrl(cfg, msg);
        if (wa) {
          bookBtn.href = wa;
          bookBtn.onclick = null;
          bookBtn.target = '_blank';
          bookBtn.rel = 'noopener noreferrer';
        } else {
          bookBtn.href = '#appointment';
          bookBtn.onclick = (ev) => { ev.preventDefault(); closeLightbox(); prefillAndScroll(service); };
        }
        bookBtn.dataset.service = service;
      }
    }

    function openLightbox(index) {
      state.index = index;
      renderLightbox();
      const lb = $('#lightbox');
      if (!lb) return;
      lb.classList.add('open');
      lb.setAttribute('aria-hidden', 'false');
      document.body.classList.add('lb-open');
      window.requestAnimationFrame(() => { const c = $('#lightbox-close'); if (c) c.focus({ preventScroll: true }); });
    }
    function closeLightbox() {
      const lb = $('#lightbox');
      if (!lb || !lb.classList.contains('open')) return;
      lb.classList.remove('open');
      lb.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('lb-open');
      const origin = document.querySelector(`.insta-card-media[data-index="${state.index}"]`);
      if (origin) origin.focus({ preventScroll: true });
    }
    function step(dir) {
      const list = state.visible && state.visible.length ? state.visible : state.items.map((_, i) => i);
      const pos = list.indexOf(state.index);
      state.index = list[((pos < 0 ? 0 : pos) + dir + list.length) % list.length];
      renderLightbox();
    }
    function prefillAndScroll(serviceName) {
      if (opts && typeof opts.prefillService === 'function') { opts.prefillService(serviceName); opts.scrollToAppointment(); return; }
      const select = $('#service-select');
      if (select && serviceName) {
        const match = Array.from(select.options).find(o => o.value.toLowerCase() === serviceName.toLowerCase());
        if (match) { select.value = match.value; select.dispatchEvent(new Event('change', { bubbles: true })); }
      }
      const target = $('#appointment');
      if (target) {
        const headerH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h'), 10) || 84;
        const top = target.getBoundingClientRect().top + window.scrollY - headerH + 2;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: Math.max(top, 0), behavior: reduce ? 'auto' : 'smooth' });
        history.pushState(null, '', '#appointment');
      }
    }

    // wire lightbox controls (idempotent)
    const lb = $('#lightbox');
    if (lb && !lb.dataset.igWired) {
      lb.dataset.igWired = 'true';
      $('#lightbox-close').addEventListener('click', closeLightbox);
      $('#lightbox-backdrop').addEventListener('click', closeLightbox);
      $('#lightbox-prev').addEventListener('click', () => step(-1));
      $('#lightbox-next').addEventListener('click', () => step(1));
      document.addEventListener('keydown', (e) => {
        if (!lb.classList.contains('open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') step(-1);
        if (e.key === 'ArrowRight') step(1);
        trapFocus(e, lb);
      });
      let touchStartX = 0;
      lb.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
      lb.addEventListener('touchend', (e) => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 45) step(diff > 0 ? 1 : -1);
      }, { passive: true });
    }

    // expose for external refresh
    window.SmartLooksInstagram = { refresh: load, getState: () => state, getConfig };

    async function load() {
      renderSkeleton(grid, Math.min(cfg.limit || 6, 6));
      let items = null;
      let live = false;
      try {
        items = await fetchPosts(cfg);
        if (items && items.length) live = true;
      } catch (err) {
        console.warn('Instagram feed unavailable, using fallback.', err);
        items = null;
      }
      if (!items || !items.length) {
        const fallback = (cfg.posts.length ? cfg.posts : ((window.BUSINESS || {}).gallery || [])).map((p, i) => normalizePost(p, i, cfg));
        render(fallback);
        setStatus('Curated highlights', false);
        renderFallback('Showing curated Instagram highlights. Connect a live feed in src/config/business.js (instagramFeed.provider/url/token) for real-time posts.', cfg.profileUrl, cfg.handle);
      } else {
        render(items);
        setStatus('Live from Instagram', true);
        const wrap = $('#insta-feed-fallback');
        if (wrap) wrap.innerHTML = '';
      }
    }

    load();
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

  window.InstagramFeed = { init, fetchPosts, getConfig };
})();
