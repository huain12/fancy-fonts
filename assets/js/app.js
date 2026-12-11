/* Fancy Font Generator Pro — app.js
 * Main generator UI: live results, filters, search, copy, download,
 * theme switch, mobile nav, favorites section, popular styles.
 * All user text is rendered with textContent — never as HTML.
 */
(function () {
  'use strict';

  var PAGE_SIZE = 60;
  var THEME_KEY = 'ffp-theme';
  var DEMO_TEXT = 'Fancy Fonts';

  var inputEl, resultsEl, metaEl, loadMoreBtn, searchEl, pillsEl;
  var favSectionEl, favGridEl, popularGridEl;
  var currentCategory = 'All';
  var currentSearch = '';
  var renderedCount = 0;
  var filtered = [];

  /* ---------- toast ---------- */
  function toast(msg) {
    var wrap = document.querySelector('.toast-wrap');
    if (!wrap) return;
    var t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    wrap.appendChild(t);
    setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 2600);
  }

  /* ---------- clipboard ---------- */
  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return !!ok;
    } catch (e) {
      return false;
    }
  }

  function copyText(text, okMsg) {
    window.FFP.lastCopied = text;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () {
        toast(okMsg || 'Copied!');
      }).catch(function () {
        if (fallbackCopy(text)) {
          toast(okMsg || 'Copied!');
        } else {
          toast('Copy failed — please select the text and press Ctrl+C.');
        }
      });
    }
    if (fallbackCopy(text)) {
      toast(okMsg || 'Copied!');
    } else {
      toast('Copy failed — please select the text and press Ctrl+C.');
    }
    return Promise.resolve();
  }

  /* ---------- theme ---------- */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* private mode */ }
    var btn = document.getElementById('theme-toggle');
    if (btn) btn.textContent = theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
  }

  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) { /* ignore */ }
    applyTheme(saved === 'light' || saved === 'dark' ? saved : 'dark');
    var btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.addEventListener('click', function () {
        var cur = document.documentElement.getAttribute('data-theme');
        applyTheme(cur === 'dark' ? 'light' : 'dark');
      });
    }
  }

  /* ---------- filtering ---------- */
  function computeFiltered() {
    var q = currentSearch.trim().toLowerCase();
    filtered = window.FancyFonts.STYLES.filter(function (st) {
      if (currentCategory !== 'All' && st.category !== currentCategory) return false;
      if (q && st.name.toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
  }

  function styleCard(st, text) {
    var card = document.createElement('article');
    card.className = 'style-card';
    card.setAttribute('data-style-id', st.id);

    var name = document.createElement('div');
    name.className = 'style-name';
    name.textContent = st.name + ' · ' + st.category;
    card.appendChild(name);

    var preview = document.createElement('div');
    preview.className = 'style-preview';
    preview.textContent = st.apply(text);
    card.appendChild(preview);

    var actions = document.createElement('div');
    actions.className = 'style-actions';

    var copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'btn btn-ghost btn-small';
    copyBtn.textContent = 'Copy';
    copyBtn.setAttribute('aria-label', 'Copy ' + st.name);
    copyBtn.addEventListener('click', function () {
      copyText(st.apply(getInputText()), 'Copied: ' + st.name);
    });
    actions.appendChild(copyBtn);

    var favBtn = document.createElement('button');
    favBtn.type = 'button';
    favBtn.className = 'btn btn-ghost btn-small fav-btn';
    favBtn.textContent = window.FancyFavorites.isFavorite(st.id) ? '★ Favorited' : '☆ Favorite';
    favBtn.setAttribute('aria-pressed', window.FancyFavorites.isFavorite(st.id) ? 'true' : 'false');
    favBtn.setAttribute('aria-label', 'Favorite ' + st.name);
    favBtn.addEventListener('click', function () {
      var res = window.FancyFavorites.toggle(st.id);
      if (res.full) { toast('Favorites are full (500 max). Remove some first.'); return; }
      favBtn.textContent = res.added ? '★ Favorited' : '☆ Favorite';
      favBtn.setAttribute('aria-pressed', res.added ? 'true' : 'false');
      toast(res.added ? 'Added to favorites!' : 'Removed from favorites.');
      renderFavorites();
    });
    actions.appendChild(favBtn);

    card.appendChild(actions);
    return card;
  }

  function getInputText() {
    return inputEl ? inputEl.value : '';
  }

  function renderResults(reset) {
    if (!resultsEl) return;
    var text = getInputText();
    if (reset) {
      resultsEl.innerHTML = '';
      renderedCount = 0;
    }
    if (!text.trim()) {
      resultsEl.innerHTML = '<div class="empty-state">Type or paste your text above to generate 2000+ fancy font styles instantly.</div>';
      if (metaEl) metaEl.textContent = 'Enter text to see all ' + window.FancyFonts.STYLES.length.toLocaleString() + ' styles.';
      if (loadMoreBtn) loadMoreBtn.style.display = 'none';
      return;
    }
    var slice = filtered.slice(renderedCount, renderedCount + PAGE_SIZE);
    slice.forEach(function (st) { resultsEl.appendChild(styleCard(st, text)); });
    renderedCount += slice.length;
    if (metaEl) {
      metaEl.textContent = 'Showing ' + renderedCount + ' of ' + filtered.length.toLocaleString() + ' styles' +
        (currentCategory !== 'All' ? ' in ' + currentCategory : '') +
        (currentSearch ? ' matching "' + currentSearch + '"' : '') + '.';
    }
    if (loadMoreBtn) {
      loadMoreBtn.style.display = renderedCount < filtered.length ? '' : 'none';
      loadMoreBtn.textContent = 'Load More Styles (' + (filtered.length - renderedCount).toLocaleString() + ' remaining)';
    }
  }

  function refreshResults() {
    computeFiltered();
    renderResults(true);
  }

  /* ---------- favorites section ---------- */
  function renderFavorites() {
    if (!favGridEl) return;
    var text = getInputText();
    var ids = window.FancyFavorites.load();
    favGridEl.innerHTML = '';
    if (favSectionEl) favSectionEl.style.display = ids.length ? '' : 'none';
    if (!ids.length) return;
    ids.forEach(function (id) {
      var st = window.FancyFonts.getStyle(id);
      if (!st) return;
      var card = styleCard(st, text || DEMO_TEXT);
      favGridEl.appendChild(card);
    });
  }

  /* ---------- popular styles ---------- */
  var POPULAR_IDS = [
    'bold-none', 'script-none', 'fraktur-none', 'circled-none', 'fullwidth-none',
    'monospace-none', 'double-struck-none', 'small-caps-none', 'sans-bold-none',
    'italic-none', 'bold-script-none', 'bubble-none'
  ];
  function renderPopular() {
    if (!popularGridEl) return;
    var text = getInputText() || DEMO_TEXT;
    popularGridEl.innerHTML = '';
    POPULAR_IDS.forEach(function (id) {
      var st = window.FancyFonts.getStyle(id);
      if (st) popularGridEl.appendChild(styleCard(st, text));
    });
  }

  /* ---------- actions ---------- */
  function copyAll() {
    var text = getInputText();
    if (!text.trim()) { toast('Type something first!'); return; }
    var lines = filtered.map(function (st) { return st.name + ': ' + st.apply(text); });
    copyText(lines.join('\n'), 'All ' + lines.length.toLocaleString() + ' styles copied!');
  }

  function downloadTxt() {
    var text = getInputText();
    if (!text.trim()) { toast('Type something first!'); return; }
    var lines = filtered.map(function (st) { return st.name + ': ' + st.apply(text); });
    var blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'fancy-fonts.txt';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      URL.revokeObjectURL(a.href);
      a.remove();
    }, 500);
    toast('Downloaded ' + lines.length.toLocaleString() + ' styles as TXT!');
  }

  function favoriteAllVisible() {
    var count = 0;
    filtered.slice(0, renderedCount).forEach(function (st) {
      if (!window.FancyFavorites.isFavorite(st.id)) {
        var res = window.FancyFavorites.toggle(st.id);
        if (res.added) count++;
      }
    });
    toast(count ? count + ' styles added to favorites!' : 'Visible styles are already in favorites.');
    renderResults(true);
    renderFavorites();
  }

  /* ---------- category pills ---------- */
  function buildPills() {
    if (!pillsEl) return;
    var cats = ['All'].concat(window.FancyFonts.CATEGORIES);
    cats.forEach(function (cat) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'pill';
      b.textContent = cat;
      b.setAttribute('aria-pressed', cat === 'All' ? 'true' : 'false');
      b.addEventListener('click', function () {
        currentCategory = cat;
        pillsEl.querySelectorAll('.pill').forEach(function (p) { p.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true');
        refreshResults();
      });
      pillsEl.appendChild(b);
    });
  }

  /* ---------- init ---------- */
  function init() {
    inputEl = document.getElementById('main-input');
    resultsEl = document.getElementById('results');
    metaEl = document.getElementById('result-meta');
    loadMoreBtn = document.getElementById('load-more');
    searchEl = document.getElementById('style-search');
    pillsEl = document.getElementById('category-pills');
    favSectionEl = document.getElementById('favorites-section');
    favGridEl = document.getElementById('favorites-grid');
    popularGridEl = document.getElementById('popular-grid');

    initTheme();

    var navToggle = document.getElementById('nav-toggle');
    var mainNav = document.getElementById('main-nav');
    if (navToggle && mainNav) {
      navToggle.addEventListener('click', function () {
        var open = mainNav.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      mainNav.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () { mainNav.classList.remove('open'); });
      });
    }

    if (inputEl) {
      if (!inputEl.value) inputEl.value = DEMO_TEXT;
      inputEl.addEventListener('input', function () {
        refreshResults();
        renderPopular();
        renderFavorites();
      });
    }
    if (searchEl) {
      searchEl.addEventListener('input', function () {
        currentSearch = searchEl.value;
        refreshResults();
      });
    }
    if (loadMoreBtn) loadMoreBtn.addEventListener('click', function () { renderResults(false); });

    var clearBtn = document.getElementById('clear-text');
    if (clearBtn) clearBtn.addEventListener('click', function () {
      if (inputEl) { inputEl.value = ''; inputEl.focus(); }
      refreshResults(); renderPopular(); renderFavorites();
      toast('Text cleared.');
    });
    var genBtn = document.getElementById('generate-fonts');
    if (genBtn) genBtn.addEventListener('click', function () {
      refreshResults(); renderPopular(); renderFavorites();
      var target = document.getElementById('results');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    var copyAllBtn = document.getElementById('copy-all');
    if (copyAllBtn) copyAllBtn.addEventListener('click', copyAll);
    var dlBtn = document.getElementById('download-txt');
    if (dlBtn) dlBtn.addEventListener('click', downloadTxt);
    var favAllBtn = document.getElementById('favorite-all');
    if (favAllBtn) favAllBtn.addEventListener('click', favoriteAllVisible);

    buildPills();
    refreshResults();
    renderPopular();
    renderFavorites();
  }

  window.FFP = {
    toast: toast,
    copyText: copyText,
    fallbackCopy: fallbackCopy,
    lastCopied: null,
    refreshResults: refreshResults,
    renderFavorites: renderFavorites
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
