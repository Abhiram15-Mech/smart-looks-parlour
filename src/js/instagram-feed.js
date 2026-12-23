(function () {
  'use strict';
  function $(s, ctx) { return (ctx || document).querySelector(s); }
  function $$(s, ctx) { return Array.from((ctx || document).querySelectorAll(s)); }
  function esc(str) { return String(str || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }

  var CATEGORIES = [
    { id: 'all', label: 'All' },
    { id: 'bridal', label: 'Bridal' },
    { id: 'hairstyles', label: 'Hairstyles' },
    { id: 'draping', label: 'Draping' },
    { id: 'makeup', label: 'Makeup' }
  ];
  var LABELS = { 'work-floral-braid': 'Floral Braid', 'work-jasmine-braid': 'Jasmine Braid', 'work-lotus-braid': 'Lotus Braid', 'work-rose-halfup': 'Rose Half-Up' };
  var SERVICES = { hairstyles: 'Hairstyling', bridal: 'Bridal Makeup', draping: 'Saree Draping', makeup: 'Party & Occasion Makeup' };

  function getItems() {
    var reg = window.PortfolioMedia;
    if (!reg) return [];
    var items = reg.getBySection ? reg.getBySection('work') : reg.items.filter(function (m) { return m.section === 'work'; });
    return items.map(function (m) {
      return { id: m.id, src: m.src, alt: m.alt, category: m.category, tags: m.tags || [m.category], kind: m.kind || 'Post', instagramUrl: m.instagramUrl, service: SERVICES[m.category] || 'Bridal Makeup' };
    });
  }

  function init(opts) {
    var grid = $('#gallery-grid');
    var filters = $('#gallery-filters');
    if (!grid) return;
    var items = getItems();
    var visible = items.slice();
    var index = 0;
    var B = window.BUSINESS || {};
    var waNum = ((B.whatsappNumber || '918328152044') + '').replace(/\D/g, '');

    function matches(item, f) { return f === 'all' || item.category === f || (item.tags || []).indexOf(f) !== -1; }

    function renderFilters(active) {
      if (!filters) return;
      filters.innerHTML = CATEGORIES.map(function (c) {
        return '<button class="filter-btn' + (c.id === active ? ' active' : '') + '" type="button" data-filter="' + esc(c.id) + '">' + esc(c.label) + '</button>';
      }).join('');
    }

    function render(list) {
      visible = list;
      if (!list.length) { grid.innerHTML = '<div class="insta-empty">New looks coming soon — follow @vanitha.kiran on Instagram.</div>'; return; }
      grid.innerHTML = list.map(function (item, i) {
        var label = LABELS[item.id] || item.service;
        var badge = item.kind === 'Reel' ? '<span class="insta-play-badge" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" fill="rgba(0,0,0,0.3)" stroke="rgba(255,255,255,0.9)"/><polygon points="10,8 16,12 10,16" fill="#fff"/></svg></span>' : '';
        return '<article class="insta-card reveal visible" data-index="' + i + '">' +
          '<button class="insta-card-media" type="button" data-index="' + i + '" aria-label="Open ' + esc(label) + '">' +
            '<img class="insta-card-image" src="' + esc(item.src) + '" alt="' + esc(item.alt) + '" loading="lazy" decoding="async" width="900" height="1125" style="object-position:50% 25%">' + badge +
            '<span class="insta-card-overlay"><span class="insta-card-type">' + esc(item.kind) + ' · ' + esc(item.service) + '</span><span class="insta-card-caption">' + esc(label) + '</span><span class="insta-card-view">View look →</span></span>' +
          '</button>' +
          '<div class="insta-card-foot"><span class="insta-card-foot-label">' + esc(label) + '</span><a class="insta-card-foot-link" href="' + esc(item.instagramUrl) + '" target="_blank" rel="noopener noreferrer">Instagram</a></div>' +
        '</article>';
      }).join('');
      grid.querySelectorAll('.insta-card-media').forEach(function (btn) {
        btn.addEventListener('click', function () { openLightbox(Number(btn.dataset.index)); });
      });
    }

    function trapFocus(e, container) {
      if (e.key !== 'Tab') return;
      var f = $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', container).filter(function (el) { return el.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }

    function renderLightbox() {
      var item = visible[index];
      if (!item) return;
      var wrap = $('#lightbox-media-wrap');
      if (wrap) wrap.innerHTML = '<img class="lightbox-image" src="' + esc(item.src) + '" alt="' + esc(item.alt) + '" width="1200" height="1500">';
      var cap = $('#lightbox-caption'); if (cap) cap.textContent = (LABELS[item.id] || item.service) + ' — ' + item.service;
      var counter = $('#lightbox-counter'); if (counter) counter.textContent = (index + 1) + ' / ' + visible.length;
      var igBtn = $('#lightbox-ig-btn'); if (igBtn) igBtn.href = item.instagramUrl;
      var igLabel = $('#lightbox-ig-label'); if (igLabel) igLabel.textContent = item.kind === 'Reel' ? 'Watch on Instagram' : 'View on Instagram';
      var book = $('#lightbox-book-btn');
      if (book) {
        var msg = 'Hello Smart Looks Beauty Clinic! I saw this look (' + (LABELS[item.id] || item.service) + ') and would like to book ' + item.service + '. Please share availability.';
        book.href = 'https://wa.me/' + waNum + '?text=' + encodeURIComponent(msg);
      }
    }
    function openLightbox(i) {
      index = i; renderLightbox();
      var lb = $('#lightbox'); if (!lb) return;
      lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); document.body.classList.add('lb-open');
      requestAnimationFrame(function () { var c = $('#lightbox-close'); if (c) c.focus({ preventScroll: true }); });
    }
    function closeLightbox() {
      var lb = $('#lightbox'); if (!lb || !lb.classList.contains('open')) return;
      lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lb-open');
      var origin = document.querySelector('.insta-card-media[data-index="' + index + '"]'); if (origin) origin.focus({ preventScroll: true });
    }
    function step(d) { if (!visible.length) return; index = (index + d + visible.length) % visible.length; renderLightbox(); }

    var lb = $('#lightbox');
    if (lb && !lb.dataset.wired) {
      lb.dataset.wired = 'true';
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
    }

    if (filters) {
      filters.addEventListener('click', function (e) {
        var btn = e.target.closest('.filter-btn'); if (!btn) return;
        var f = btn.dataset.filter;
        renderFilters(f);
        render(items.filter(function (it) { return matches(it, f); }));
        var st = $('#insta-feed-status'); if (st) st.textContent = visible.length + ' looks shown';
      });
    }
    renderFilters('all');
    render(items);
  }

  window.InstagramFeed = { init: init };
})();
