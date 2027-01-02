(() => {
  'use strict';

  // ---------- reveal on scroll ----------
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  // ---------- gallery arrows ----------
  const scroller = document.getElementById('galScroller');
  const prev = document.getElementById('galPrev');
  const next = document.getElementById('galNext');

  const step = () => {
    const card = scroller.querySelector('.gallery-card');
    if (!card) return 320;
    const gap = parseFloat(getComputedStyle(scroller).columnGap || '20') || 20;
    return card.getBoundingClientRect().width + gap;
  };

  const updateArrows = () => {
    if (!scroller) return;
    const max = scroller.scrollWidth - scroller.clientWidth - 2;
    prev.disabled = scroller.scrollLeft <= 2;
    next.disabled = scroller.scrollLeft >= max;
  };

  if (scroller && prev && next) {
    prev.addEventListener('click', () => scroller.scrollBy({ left: -step(), behavior: 'smooth' }));
    next.addEventListener('click', () => scroller.scrollBy({ left: step(), behavior: 'smooth' }));
    scroller.addEventListener('scroll', updateArrows, { passive: true });
    window.addEventListener('resize', updateArrows);
    updateArrows();
  }

  // ---------- lightbox ----------
  const dialog = document.getElementById('lightbox');
  if (dialog && typeof dialog.showModal === 'function') {
    const img = dialog.querySelector('img');
    const cap = dialog.querySelector('.lb-cap');
    const closeBtn = dialog.querySelector('.lb-close');

    const openLightbox = (src, caption, alt) => {
      img.src = src;
      img.alt = alt || caption || '';
      cap.textContent = caption || '';
      dialog.showModal();
      document.documentElement.style.overflow = 'hidden';
    };

    document.querySelectorAll('[data-lightbox-src]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const inner = trigger.querySelector('img');
        openLightbox(
          trigger.dataset.lightboxSrc,
          trigger.dataset.lightboxCap,
          inner ? inner.alt : trigger.dataset.lightboxCap
        );
      });
    });

    closeBtn.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
      document.documentElement.style.overflow = '';
      img.removeAttribute('src');
    });
  }
})();
