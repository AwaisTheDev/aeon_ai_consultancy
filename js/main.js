/* Minimal interactivity only — every state change is instant, no animation. */
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---- side panel ---- */
  var panel = $('#sidePanel');
  var scrim = $('#scrim');
  var mnav = $('#mobileNav');

  function closeOverlays() {
    if (panel) { panel.classList.remove('is-open'); panel.setAttribute('aria-hidden', 'true'); }
    if (mnav) { mnav.classList.remove('is-open'); mnav.setAttribute('aria-hidden', 'true'); }
    if (scrim) scrim.classList.remove('is-open');
  }

  function open(el) {
    if (!el) return;
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    if (scrim) scrim.classList.add('is-open');
  }

  var panelOpen = $('#sidePanelOpen');
  if (panelOpen) panelOpen.addEventListener('click', function () { open(panel); });
  var panelClose = $('#sidePanelClose');
  if (panelClose) panelClose.addEventListener('click', closeOverlays);

  var navOpen = $('#mobileNavOpen');
  if (navOpen) navOpen.addEventListener('click', function () { open(mnav); });
  var navClose = $('#mobileNavClose');
  if (navClose) navClose.addEventListener('click', closeOverlays);
  if (scrim) scrim.addEventListener('click', closeOverlays);

  $$('.mnav a, .panel a').forEach(function (link) {
    link.addEventListener('click', closeOverlays);
  });

  $$('.mnav__toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var sub = document.getElementById('sub-' + btn.dataset.sub);
      if (sub) sub.classList.toggle('is-open');
    });
  });

  /* ---- hero slides ---- */
  var slides = $$('.hero__slide');
  $$('#heroDots button').forEach(function (dot) {
    dot.addEventListener('click', function () {
      var i = parseInt(dot.dataset.slide, 10);
      slides.forEach(function (s, n) { s.classList.toggle('is-active', n === i); });
      $$('#heroDots button').forEach(function (d, n) { d.classList.toggle('is-active', n === i); });
    });
  });

  /* ---- FAQ accordion ---- */
  $$('.acc__q').forEach(function (q) {
    q.addEventListener('click', function () {
      var item = q.parentElement;
      var wasOpen = item.classList.contains('is-open');
      $$('.acc').forEach(function (a) { a.classList.remove('is-open'); });
      if (!wasOpen) item.classList.add('is-open');
    });
  });

  /* ---- testimonials ---- */
  var quotes = $$('.quote__item');
  var qi = 0;
  function showQuote(n) {
    if (!quotes.length) return;
    qi = (n + quotes.length) % quotes.length;
    quotes.forEach(function (q, i) { q.classList.toggle('is-active', i === qi); });
  }
  var qPrev = $('#quotePrev');
  var qNext = $('#quoteNext');
  if (qPrev) qPrev.addEventListener('click', function () { showQuote(qi - 1); });
  if (qNext) qNext.addEventListener('click', function () { showQuote(qi + 1); });

  /* ---- video modal ---- */
  var modal = $('#videoModal');
  var watch = $('#watchVideo');
  var frame = modal ? $('iframe', modal) : null;

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    if (frame) frame.src = '';
  }
  if (watch) {
    watch.addEventListener('click', function () {
      if (!modal) return;
      if (frame) frame.src = frame.dataset.src;
      modal.hidden = false;
    });
  }
  var mx = $('#videoModalX');
  var mbg = $('#videoModalClose');
  if (mx) mx.addEventListener('click', closeModal);
  if (mbg) mbg.addEventListener('click', closeModal);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeOverlays(); closeModal(); }
  });

  /* ---- scroll to top (instant) ---- */
  var toTop = $('#toTop');
  if (toTop) toTop.addEventListener('click', function () { window.scrollTo(0, 0); });
})();
