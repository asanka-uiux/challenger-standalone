/* ==========================================================================
   The Fitment Files: Dodge Challenger
   Extracted from inline <script> blocks and on* attributes (Step 1, extractor).
   Loaded with `defer` from <head>.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // 1. MOBILE (menu toggle, touch, mobile-only behavior)
  // None in the source page. The nav is simply hidden below 1024px (CSS); there is no menu toggle.


  // 2. SHARED

  // Smooth-scroll in-page anchors and move focus to the target section
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      // Respect prefers-reduced-motion (WCAG 2.3.3): jump instead of smooth-scrolling
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      // Move focus to the target section for keyboard/screen reader users
      el.setAttribute('tabindex', '-1');
      el.focus({ preventScroll: true });
    });
  });

  // Reveal-on-scroll, only if the user hasn't opted out of motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('reveal', 'd1');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.part-grid, .part, .video-panel, .stat').forEach(el => io.observe(el));
  } else {
    // Immediately show all elements when motion is reduced
    document.querySelectorAll('.part-grid, .part, .video-panel, .stat').forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
  }

  // Product image fallback (was onerror="" on each .prod-img):
  // hide the broken image and show the sibling .fallback-svg
  const showFallback = (img) => {
    img.classList.add('is-hidden');
    const fallback = img.nextElementSibling;
    if (fallback) fallback.classList.add('is-visible');
  };
  document.querySelectorAll('.part-photo .prod-img').forEach(img => {
    // An image may already have failed before this deferred script ran
    if (img.complete && img.naturalWidth === 0) {
      showFallback(img);
    } else {
      img.addEventListener('error', () => showFallback(img));
    }
  });

  // "Build Now, Pay Later" (was onclick=""): open Affirm prequal, fall back to a popup
  const financingBtn = document.querySelector('.cta-financing-btn');
  if (financingBtn) {
    financingBtn.addEventListener('click', (event) => {
      event.preventDefault();
      try {
        affirm.ui.prequal.launchPrequalFlow();
      } catch (e) {
        window.open('https://www.affirm.com/u/prequalify?public_api_key=JCB13K0KQKYMVOKI', 'affirm_prequal', 'width=520,height=700,scrollbars=yes,resizable=yes');
      }
    });
  }

  // Affirm pre-qualification loader (vendor snippet, was an inline <script>; injects cdn1.affirm.com/js/v2/affirm.js)
  window._affirm_config = {
    public_api_key: "JCB13K0KQKYMVOKI",
    script: "https://cdn1.affirm.com/js/v2/affirm.js",
    locale: "en_US",
    country_code: "USA"
  };
  (function(l,g,m,e,a,f,b){var d,c=l[m]||{},h=document.createElement(f),n=document.getElementsByTagName(f)[0],k=function(a,b,c){return function(){a[b]._.push([c,arguments])}};c[e]=k(c,e,"set");d=c[e];c[a]={};c[a]._=[];d._=[];c[a][b]=k(c,a,b);a=0;for(b="set add save post open empty reset on off trigger ready setProduct".split(" ");a<b.length;a++)d[b[a]]=k(c,e,b[a]);a=0;for(b="get".split(" ");a<b.length;a++)d[b[a]]=function(){};h.async=!0;h.src=g[f];n.parentNode.insertBefore(h,n);delete g[f];d(g);l[m]=c})(window,window._affirm_config,"affirm","checkout","ui","script","ready");


  // Mobile hamburger menu (button is hidden on desktop by CSS)
  const menuBtn = document.querySelector('.menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    const setOpen = (open) => {
      mobileMenu.hidden = !open;
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    menuBtn.addEventListener('click', () => setOpen(mobileMenu.hidden));
    mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileMenu.hidden) { setOpen(false); menuBtn.focus(); }
    });
  }

  // 3. TABLET / DESKTOP-only
  // None in the source page.

});
