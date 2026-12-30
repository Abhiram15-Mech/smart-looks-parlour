(function () {
  'use strict';
  function $(s, ctx) { return (ctx || document).querySelector(s); }
  function $$(s, ctx) { return Array.from((ctx || document).querySelectorAll(s)); }
  function esc(str) { return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }

  var CATEGORIES = [
    { id: 'all', label: 'All' },
    { id: 'bridal', label: 'Bridal Makeup' },
    { id: 'hairstyles', label: 'Hairstyling' },
    { id: 'draping', label: 'Saree Draping' },
    { id: 'reception', label: 'Reception / Reels' }
  ];
  var SERVICES = { hairstyles: 'Hairstyling', bridal: 'Bridal Makeup', draping: 'Saree Draping', makeup: 'Party & Occasion Makeup' };
  var CAT_LABELS = { hairstyles: 'Hairstyling', bridal: 'Bridal Makeup', draping: 'Saree Draping', makeup: 'Reception Makeup' };
  var TITLES = {
    'work-floral-braid': 'Floral Braid', 'work-jasmine-braid': 'Jasmine Braid',
    'work-lotus-braid': 'Lotus Braid', 'work-rose-halfup': 'Rose Half-Up',
    'work-38': 'Blue Silk Saree Bridal', 'work-39': 'Green Saree Makeup Close-Up',
    'work-40': 'Maroon Silk Saree Portrait', 'work-41': 'Pink & Gold Bridal Collage',
    'work-42': 'Teal Silk Saree Draping', 'work-43': 'Golden Saree Outdoor Portrait',
    'work-44': 'Golden Saree Bridal Look', 'work-45': 'Golden Saree Makeup Close-Up',
    'work-46': 'Yellow-Green Saree Draping', 'work-47': 'Purple Saree Makeup Close-Up'
  };
  var DEPTHS = [
    'translate(0,0) rotate(0deg) scale(1)',
    'translate(14px,10px) rotate(-3deg) scale(0.96)',
    'translate(-10px,20px) rotate(2.5deg) scale(0.92)',
    'translate(8px,30px) rotate(-1.5deg) scale(0.88)'
  ];

  function getItems() {
    var reg = window.PortfolioMedia;
    if (!reg) return [];
    var items = reg.getBySection ? reg.getBySection('work') : reg.items.filter(function (m) { return m.section === 'work'; });
    return items.map(function (m) {
      if (!m.src || !m.category) {
        console.warn('[PortfolioMedia] Work item missing src/category (kept, not dropped):', m.id || m.slot || m);
      }
      return {
        id: m.id, src: m.src, alt: m.alt, category: m.category,
        tags: m.tags || [m.category], kind: m.kind || 'Post',
        instagramUrl: m.instagramUrl || 'https://www.instagram.com/vanitha.kiran/',
        service: SERVICES[m.category] || 'Bridal Makeup',
        title: TITLES[m.id] || SERVICES[m.category] || 'Smart Looks Look'
      };
    });
  }

  function init(opts) {
    var deckEl = $('#gallery-grid');
    var stackEl = $('#deck-stack');
    var filterWrap = $('#gallery-filters');
    if (!deckEl || !stackEl) return;

    var B = window.BUSINESS || {};
    var waNum = ((B.whatsappNumber || '918328152044') + '').replace(/\D/g, '');
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var allItems = getItems();
    var filtered = allItems.slice();
    var deck = allItems.slice();
    var activeFilter = 'all';
    var autoplayOn = false;
    var hoverPause = false;
    var dragPause = false;
    var modalOpen = false;
    var viewMode = 'deck';
    var timer = null;

    function matches(item, f) {
      if (f === 'all') return true;
      if (f === 'reception') return item.category === 'makeup' || item.kind === 'Reel';
      return item.category === f || (item.tags || []).indexOf(f) !== -1;
    }
    function topItem() { return deck.length ? deck[0] : null; }
    function waLink(item) {
      var msg = 'Hello Smart Looks Beauty Clinic! I saw this look (' + item.title + ' — ' + item.service + ') on your website and would like to book it. Please share availability.';
      return 'https://wa.me/' + waNum + '?text=' + encodeURIComponent(msg);
    }

    function syncMeta() {
      var item = topItem();
      var counter = $('#deck-counter');
      var fill = $('#deck-progress-fill');
      var bookBtn = $('#deck-book-btn');
      var status = $('#insta-feed-status');
      var n = filtered.length;
      var idx = item ? filtered.indexOf(item) : -1;
      if (counter) counter.textContent = (n ? String(idx + 1).padStart(2, '0') : '00') + ' / ' + String(n).padStart(2, '0');
      if (fill) fill.style.width = (n ? ((idx + 1) / n) * 100 : 0) + '%';
      if (bookBtn && item) bookBtn.href = waLink(item);
      if (status) status.textContent = item ? ('Showing ' + (idx + 1) + ' of ' + n + ' looks: ' + item.title) : 'No looks in this category';
      var viewCount = $('#deck-view-count');
      if (viewCount && viewMode === 'deck') viewCount.textContent = n ? ('Showing 1 of ' + n + ' looks in deck — tap View All Work to see all') : '';
    }

    function render() {
      if (!deck.length) {
        stackEl.innerHTML = '<div class="deck-empty">No looks in this category yet — follow @vanitha.kiran on Instagram for fresh work.</div>';
      } else {
        var visible = deck.slice(0, 4);
        stackEl.innerHTML = visible.map(function (item, depth) {
          var play = item.kind === 'Reel' ? '<span class="deck-play" aria-hidden="true"><svg width="28" height="28" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" fill="rgba(0,0,0,0.3)" stroke="rgba(255,255,255,0.9)"/><polygon points="10,8 16,12 10,16" fill="#fff"/></svg></span>' : '';
          var caption = depth === 0
            ? '<div class="deck-caption"><span><p class="deck-caption-title">' + esc(item.title) + '</p><p class="deck-caption-tag">' + esc(CAT_LABELS[item.category] || item.service) + ' · ' + esc(item.kind) + '</p></span><button class="deck-view" type="button" data-view="' + esc(item.id) + '">View Details</button></div>'
            : '';
          return '<article class="deck-card" data-depth="' + depth + '" style="transform:' + DEPTHS[depth] + ';z-index:' + (10 - depth) + '" aria-hidden="' + (depth > 0) + '">' +
            '<img class="deck-img" src="' + esc(item.src) + '" alt="' + esc(item.alt) + '" loading="' + (depth === 0 ? 'eager' : 'lazy') + '" decoding="async" width="900" height="1125">' + play + caption + '</article>';
        }).join('');
      }
      syncMeta();
    }

    function next() { if (deck.length > 1) deck.push(deck.shift()); render(); }
    function prev() { if (deck.length > 1) deck.unshift(deck.pop()); render(); }
    function stopAutoplayTimer() { if (timer) { clearInterval(timer); timer = null; } }
    function maybeAutoplay() {
      stopAutoplayTimer();
      if (!autoplayOn || hoverPause || dragPause || modalOpen || reduceMotion || viewMode !== 'deck') return;
      timer = setInterval(function () { next(); }, 4000);
    }

    function renderFilters() {
      if (!filterWrap) return;
      filterWrap.innerHTML = CATEGORIES.map(function (c) {
        return '<button class="filter-btn' + (c.id === activeFilter ? ' active' : '') + '" type="button" data-filter="' + esc(c.id) + '" aria-pressed="' + (c.id === activeFilter) + '">' + esc(c.label) + '</button>';
      }).join('');
    }
    if (filterWrap) {
      filterWrap.addEventListener('click', function (e) {
        var btn = e.target.closest('.filter-btn');
        if (!btn) return;
        activeFilter = btn.dataset.filter;
        filtered = allItems.filter(function (it) { return matches(it, activeFilter); });
        deck = filtered.slice();
        renderFilters();
        render();
        if (viewMode === 'grid') renderAllGrid();
        maybeAutoplay();
      });
    }

    var prevBtn = $('#deck-prev');
    var nextBtn = $('#deck-next');
    if (prevBtn) prevBtn.addEventListener('click', function () { prev(); maybeAutoplay(); });
    if (nextBtn) nextBtn.addEventListener('click', function () { next(); maybeAutoplay(); });

    var autoBtn = $('#autoplay-toggle');
    if (autoBtn) {
      if (reduceMotion) { autoBtn.disabled = true; autoBtn.textContent = 'Autoplay'; }
      autoBtn.addEventListener('click', function () {
        autoplayOn = !autoplayOn;
        autoBtn.setAttribute('aria-pressed', String(autoplayOn));
        autoBtn.textContent = autoplayOn ? 'Autoplay On' : 'Autoplay';
        maybeAutoplay();
      });
    }

    deckEl.addEventListener('mouseenter', function () { hoverPause = true; maybeAutoplay(); });
    deckEl.addEventListener('mouseleave', function () { hoverPause = false; maybeAutoplay(); });
    deckEl.addEventListener('keydown', function (e) {
      if (modalOpen) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); next(); }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); prev(); }
      else if (e.key === 'Enter' || e.key === ' ') { var t = topItem(); if (t && document.activeElement === deckEl) { e.preventDefault(); openLightbox(t.id); } }
    });

    /* Drag / swipe on the top card */
    var dragX = null;
    var dragMoved = false;
    stackEl.addEventListener('pointerdown', function (e) {
      var card = e.target.closest('.deck-card');
      if (!card || card.dataset.depth !== '0') return;
      dragX = e.clientX; dragMoved = false; dragPause = true;
      card.classList.add('dragging');
      try { stackEl.setPointerCapture(e.pointerId); } catch (err) {}
    });
    stackEl.addEventListener('pointermove', function (e) {
      if (dragX === null) return;
      var card = stackEl.querySelector('.deck-card[data-depth="0"]');
      if (!card) return;
      var dx = e.clientX - dragX;
      if (Math.abs(dx) > 6) dragMoved = true;
      card.style.transform = 'translate(' + dx + 'px,' + Math.abs(dx) * 0.06 + 'px) rotate(' + (dx / 18) + 'deg)';
    });
    function endDrag(e) {
      if (dragX === null) return;
      var dx = e.clientX - dragX;
      dragX = null; dragPause = false;
      var card = stackEl.querySelector('.deck-card.dragging');
      if (card) card.classList.remove('dragging');
      if (Math.abs(dx) > 70) { next(); }
      else render();
      maybeAutoplay();
    }
    stackEl.addEventListener('pointerup', endDrag);
    stackEl.addEventListener('pointercancel', function () { dragX = null; dragPause = false; render(); maybeAutoplay(); });

    stackEl.addEventListener('click', function (e) {
      var viewBtn = e.target.closest('[data-view]');
      if (viewBtn) { openLightbox(viewBtn.getAttribute('data-view')); return; }
      if (dragMoved) { dragMoved = false; return; }
      var card = e.target.closest('.deck-card');
      if (card && card.dataset.depth === '0') { next(); maybeAutoplay(); }
    });

    /* ---- View All Work grid (same filtered data as the deck) ---- */
    function renderAllGrid() {
      var grid = $('#deck-allgrid');
      if (!grid) return;
      if (!filtered.length) { grid.innerHTML = '<div class="insta-empty">No looks in this category yet.</div>'; return; }
      grid.innerHTML = filtered.map(function (item) {
        var play = item.kind === 'Reel' ? '<span class="insta-play-badge" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" fill="rgba(0,0,0,0.3)" stroke="rgba(255,255,255,0.9)"/><polygon points="10,8 16,12 10,16" fill="#fff"/></svg></span>' : '';
        return '<article class="insta-card">' +
          '<button class="insta-card-media" type="button" data-view="' + esc(item.id) + '" aria-label="View ' + esc(item.title) + '">' +
            '<img class="insta-card-image" src="' + esc(item.src) + '" alt="' + esc(item.alt) + '" loading="lazy" decoding="async" width="900" height="1125">' + play +
            '<div class="insta-card-overlay"><span class="insta-card-type">' + esc(CAT_LABELS[item.category] || item.service) + ' · ' + esc(item.kind) + '</span><span class="insta-card-caption">' + esc(item.title) + '</span><span class="insta-card-view">View look →</span></div>' +
          '</button>' +
          '<div class="insta-card-foot"><span class="insta-card-foot-label">' + esc(item.title) + '</span><a class="insta-card-foot-link" href="' + esc(item.instagramUrl) + '" target="_blank" rel="noopener noreferrer">Instagram</a></div>' +
        '</article>';
      }).join('');
    }

    function setView(mode) {
      viewMode = mode;
      var layout = $('.deck-layout');
      var grid = $('#deck-allgrid');
      var btn = $('#view-all-toggle');
      var showGrid = mode === 'grid';
      if (!layout || !grid) return;
      if (showGrid) {
        /* single source of truth: reset to ALL, no slice/limit */
        var currentTop = topItem();
        activeFilter = 'all';
        filtered = allItems.slice();
        deck = currentTop ? [currentTop].concat(allItems.filter(function (it) { return it !== currentTop; })) : allItems.slice();
        renderFilters();
        renderAllGrid();
        layout.hidden = true;
        grid.hidden = false;
        grid.classList.add('is-shown');
        if (btn) { btn.textContent = 'Show fewer'; btn.setAttribute('aria-expanded', 'true'); btn.setAttribute('aria-label', 'Back to deck view'); }
        var vc = $('#deck-view-count'); if (vc) vc.textContent = 'All ' + filtered.length + ' looks shown';
      } else {
        grid.classList.remove('is-shown');
        grid.hidden = true;
        layout.hidden = false;
        render(); /* restore deck exactly as left (same array order/state) */
        if (btn) { btn.textContent = 'View All Work'; btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', 'View all work photos'); }
        var vc2 = $('#deck-view-count'); if (vc2) vc2.textContent = filtered.length ? ('Showing 1 of ' + filtered.length + ' looks in deck — tap View All Work to see all') : '';
      }
      maybeAutoplay();
    }

    var viewAllBtn = $('#view-all-toggle');
    if (viewAllBtn) {
      viewAllBtn.addEventListener('click', function () {
        setView(viewMode === 'deck' ? 'grid' : 'deck');
        viewAllBtn.focus({ preventScroll: true });
      });
    }
    var allGrid = $('#deck-allgrid');
    if (allGrid && !allGrid.dataset.wired) { allGrid.dataset.wired = 'true';
      allGrid.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-view]');
        if (btn) openLightbox(btn.getAttribute('data-view'));
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && viewMode === 'grid' && !modalOpen) setView('deck');
    });

    /* ---- Lightbox (shared modal markup) ---- */
    function trapFocus(e, container) {
      if (e.key !== 'Tab') return;
      var f = $$('button, [href], input, [tabindex]:not([tabindex="-1"])', container).filter(function (el) { return el.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    function renderLightbox(item) {
      var wrap = $('#lightbox-media-wrap');
      if (wrap) {
        wrap.innerHTML = '<img class="lightbox-image" src="' + esc(item.src) + '" alt="' + esc(item.alt) + '" width="1200" height="1500">' +
          (item.kind === 'Reel' ? '<a class="lightbox-reel-open" href="' + esc(item.instagramUrl) + '" target="_blank" rel="noopener noreferrer"><span>Watch on Instagram</span></a>' : '');
      }
      var cap = $('#lightbox-caption'); if (cap) cap.textContent = item.title + ' — ' + item.service;
      var counter = $('#lightbox-counter');
      var idx = filtered.indexOf(item);
      if (counter) counter.textContent = (idx + 1) + ' / ' + filtered.length;
      var igBtn = $('#lightbox-ig-btn'); if (igBtn) igBtn.href = item.instagramUrl;
      var igLabel = $('#lightbox-ig-label'); if (igLabel) igLabel.textContent = item.kind === 'Reel' ? 'Watch on Instagram' : 'View on Instagram';
      var book = $('#lightbox-book-btn'); if (book) book.href = waLink(item);
    }
    function openLightbox(itemId) {
      var item = null;
      for (var i = 0; i < deck.length; i++) if (deck[i].id === itemId) { item = deck[i]; break; }
      if (!item) item = topItem();
      if (!item) return;
      renderLightbox(item);
      /* rotate deck so this item is on top */
      while (deck[0] && deck[0].id !== item.id) deck.push(deck.shift());
      render();
      var lb = $('#lightbox'); if (!lb) return;
      modalOpen = true; maybeAutoplay();
      lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); document.body.classList.add('lb-open');
      requestAnimationFrame(function () { var c = $('#lightbox-close'); if (c) c.focus({ preventScroll: true }); });
    }
    function currentLightboxItem() {
      var src = $('#lightbox-media-wrap img');
      if (!src) return topItem();
      for (var i = 0; i < filtered.length; i++) if (filtered[i].src === src.getAttribute('src')) return filtered[i];
      return topItem();
    }
    function stepLightbox(dir) {
      var item = currentLightboxItem(); if (!item) return;
      var idx = filtered.indexOf(item);
      var nItem = filtered[(idx + dir + filtered.length) % filtered.length];
      renderLightbox(nItem);
      while (deck[0] && deck[0].id !== nItem.id) deck.push(deck.shift());
      render();
    }
    function closeLightbox() {
      var lb = $('#lightbox'); if (!lb || !lb.classList.contains('open')) return;
      modalOpen = false;
      lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lb-open');
      maybeAutoplay();
      deckEl.focus({ preventScroll: true });
    }
    var lb = $('#lightbox');
    if (lb && !lb.dataset.deckWired) {
      lb.dataset.deckWired = 'true';
      $('#lightbox-close').addEventListener('click', closeLightbox);
      $('#lightbox-backdrop').addEventListener('click', closeLightbox);
      $('#lightbox-prev').addEventListener('click', function () { stepLightbox(-1); });
      $('#lightbox-next').addEventListener('click', function () { stepLightbox(1); });
      document.addEventListener('keydown', function (e) {
        if (!lb.classList.contains('open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') stepLightbox(-1);
        if (e.key === 'ArrowRight') stepLightbox(1);
        trapFocus(e, lb);
      });
    }

    renderFilters();
    render();
  }

  window.InstagramFeed = { init: init };
})();
