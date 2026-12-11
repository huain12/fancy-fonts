/* Fancy Font Generator Pro — seo.js
 * Ensures canonical + Open Graph/Twitter meta and honest JSON-LD
 * (WebApplication + FAQPage built from the visible FAQ section).
 * No fake ratings, no invented reviews, no tracking.
 */
(function () {
  'use strict';

  var SITE_URL = 'https://huain12.github.io/fancy-fonts/';
  var SITE_NAME = 'Fancy Font Generator Pro';

  function ensureLink(rel, href) {
    var el = document.querySelector('link[rel="' + rel + '"]');
    if (!el) {
      el = document.createElement('link');
      el.setAttribute('rel', rel);
      document.head.appendChild(el);
    }
    el.setAttribute('href', href);
    return el;
  }

  function ensureMeta(attr, name, content) {
    var sel = 'meta[' + attr + '="' + name + '"]';
    var el = document.querySelector(sel);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, name);
      document.head.appendChild(el);
    }
    if (content) el.setAttribute('content', content);
    return el;
  }

  function injectJsonLd(id, data) {
    if (document.getElementById(id)) return;
    var script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = id;
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
  }

  function buildFaqJsonLd() {
    var items = [];
    document.querySelectorAll('.faq-item').forEach(function (item) {
      var q = item.querySelector('summary');
      var a = item.querySelector('p');
      if (q && a) {
        items.push({
          '@type': 'Question',
          name: q.textContent.trim(),
          acceptedAnswer: { '@type': 'Answer', text: a.textContent.trim() }
        });
      }
    });
    if (items.length) {
      injectJsonLd('faq-jsonld', {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: items
      });
    }
  }

  function init() {
    var canonical = document.querySelector('link[rel="canonical"]');
    var pageUrl = canonical ? canonical.getAttribute('href') : SITE_URL;
    ensureLink('canonical', pageUrl);
    ensureMeta('property', 'og:site_name', SITE_NAME);
    ensureMeta('property', 'og:type', 'website');
    ensureMeta('property', 'og:url', pageUrl);
    ensureMeta('name', 'twitter:card', 'summary_large_image');
    injectJsonLd('webapp-jsonld', {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: SITE_NAME,
      url: SITE_URL,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      description: 'Free fancy font generator with 2000+ copy-paste stylish text styles for Instagram, WhatsApp, Facebook and gaming.'
    });
    buildFaqJsonLd();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
