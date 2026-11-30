(() => {
  'use strict';
  document.body.classList.add('js-ready');
  const menuButton = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  if (menuButton && mobileNav) {
    const closeMenu = () => {
      mobileNav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    };
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      mobileNav.classList.toggle('open', open);
    });
    mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
    window.addEventListener('resize', () => { if (innerWidth > 760) closeMenu(); });
  }
  const reveals = document.querySelectorAll('.reveal');
  if (window.IntersectionObserver && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }, { threshold: .05, rootMargin: '0px 0px 65px 0px' });
    reveals.forEach(el => observer.observe(el));
    // Ensure deep-link anchors are shown even when scrolled directly to them.
    if (location.hash) setTimeout(() => document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible')), 300);
  } else reveals.forEach(el => el.classList.add('is-visible'));

  const filters = Array.from(document.querySelectorAll('[data-filter]'));
  const campaignCards = Array.from(document.querySelectorAll('.campaign[data-type]'));
  if (filters.length && campaignCards.length) {
    const applyFilter = value => {
      filters.forEach(b => {
        const active = b.dataset.filter === value;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      campaignCards.forEach(c => { c.hidden = value !== 'all' && c.dataset.type !== value; });
    };
    filters.forEach(button => button.addEventListener('click', () => applyFilter(button.dataset.filter)));
    applyFilter('all');
  }

  const playable = Array.from(document.querySelectorAll('[data-youtube]'));
  if (playable.length) {
    const modal = document.createElement('div');
    modal.className = 'video-modal';
    modal.hidden = true;
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Original advertising video');
    modal.innerHTML = '<div class="modal-inner"><div class="modal-header"><span class="video-title"></span><button class="modal-close" type="button" aria-label="Close video">×</button></div><div class="modal-video"></div><div class="modal-help">Original campaign footage hosted by YouTube. If playback is restricted, use the campaign source link.</div></div>';
    document.body.append(modal);
    const player = modal.querySelector('.modal-video');
    const closeButton = modal.querySelector('.modal-close');
    let previousFocus = null;
    const closeVideo = () => {
      modal.hidden = true;
      player.replaceChildren();
      document.body.classList.remove('no-scroll');
      if (previousFocus) previousFocus.focus();
    };
    closeButton.addEventListener('click', closeVideo);
    modal.addEventListener('click', e => { if (e.target === modal) closeVideo(); });
    document.addEventListener('keydown', e => { if (!modal.hidden && e.key === 'Escape') closeVideo(); });
    playable.forEach(button => button.addEventListener('click', () => {
      previousFocus = button;
      const videoId = button.dataset.youtube;
      if (!/^[\w-]{11}$/.test(videoId)) return;
      modal.querySelector('.video-title').textContent = `${button.dataset.title} — ORIGINAL ADVERTISEMENT`;
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
      iframe.title = `${button.dataset.title} original Nike advertisement`;
      iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
      iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      iframe.allowFullscreen = true;
      player.replaceChildren(iframe);
      modal.hidden = false;
      document.body.classList.add('no-scroll');
      closeButton.focus();
    }));
  }
})();