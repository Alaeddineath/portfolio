// Motion: intro, smooth scroll, text reveals, counters, bars, magnetic buttons, cursor.
// If GSAP fails to load or the visitor prefers less motion, the page stays fully readable.
{
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const loader = document.querySelector('.loader');
const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const endLoader = () => loader && loader.classList.add('done');

// --- Splitting helpers -------------------------------------------------------
function splitWords(el) {
  const words = el.textContent.trim().split(/\s+/);
  el.setAttribute('aria-label', el.textContent.trim());
  el.innerHTML = words.map(w => `<span class="mask" aria-hidden="true"><span>${w}</span></span>`).join(' ');
  return $$('.mask>span', el);
}
function splitChars(el) {
  // keeps <br> line breaks
  const lines = el.innerHTML.split(/<br\s*\/?>/i).map(l => l.replace(/<[^>]+>/g, '').trim());
  el.setAttribute('aria-label', lines.join(' '));
  el.innerHTML = lines.map(l => `<span class="mask" aria-hidden="true">${[...l].map(c => `<span>${c === ' ' ? '&nbsp;' : c}</span>`).join('')}</span>`).join('<br>');
  return $$('.mask>span', el);
}
function scrubWords(el) {
  const words = el.textContent.trim().split(/\s+/);
  el.innerHTML = words.map(w => `<span class="w">${w}</span>`).join(' ');
  return $$('.w', el);
}

// --- Always-on, cheap interactions ------------------------------------------
// Scroll progress + nav that hides on the way down
const nav = document.querySelector('.nav');
let lastY = scrollY;
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  document.documentElement.style.setProperty('--p', max > 0 ? (scrollY / max).toFixed(4) : 0);
  const y = scrollY;
  if (nav) nav.classList.toggle('away', y > lastY && y > 400);
  lastY = y;
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Active section in the nav
const links = $$('.nav nav a');
const sections = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => spy.observe(s));

if (!hasGsap || reduce) {
  endLoader();
} else {
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);

  // --- Smooth scroll (Lenis), driven by GSAP's ticker ---
  let lenis = null;
  if (typeof window.Lenis !== 'undefined') {
    lenis = new window.Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      const target = id === '#top' ? 0 : document.querySelector(id);
      if (target === null) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -70 });
      if (id !== '#top' && target.focus) { target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: true }); }
    }));
  }

  // --- Intro: counter, then the curtain lifts and the name rises ---
  const heroChars = $$('.split-chars').flatMap(splitChars);
  gsap.set(heroChars, { yPercent: 110 });
  gsap.set(['.hero .kicker', '.lede', '.hero-cta', '.ner'], { autoAlpha: 0, y: 24 });
  gsap.set('.nav', { autoAlpha: 0 });

  const count = document.querySelector('.loader-count');
  const n = { v: 0 };
  const intro = gsap.timeline({ onComplete: endLoader });
  if (lenis) lenis.stop();
  intro
    .to(n, { v: 100, duration: 1.1, ease: 'power2.inOut', onUpdate: () => { if (count) count.textContent = Math.round(n.v); } })
    .to('.loader', { yPercent: -100, duration: .9, ease: 'expo.inOut' })
    .to(heroChars, { yPercent: 0, duration: 1, ease: 'expo.out', stagger: .028 }, '-=.35')
    .to(['.hero .kicker', '.lede', '.hero-cta'], { autoAlpha: 1, y: 0, duration: .8, ease: 'power3.out', stagger: .08 }, '-=.8')
    .to('.nav', { autoAlpha: 1, duration: .8 }, '<')
    .to('.ner', { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out' }, '-=.7')
    .add(() => lenis && lenis.start());

  // Safety net: never leave the curtain up
  setTimeout(() => { if (intro.progress() < 1) intro.progress(1); }, 6000);

  // --- Headings: words rise from their masks ---
  $$('.split-words').forEach(el => {
    const words = splitWords(el);
    gsap.from(words, {
      yPercent: 110, duration: 1, ease: 'expo.out', stagger: .045,
      scrollTrigger: { trigger: el, start: 'top 85%' }
    });
  });

  // --- Generic reveals ---
  gsap.set('.reveal', { autoAlpha: 0, y: 40 });
  ScrollTrigger.batch('.reveal', {
    start: 'top 88%',
    onEnter: batch => gsap.fromTo(batch, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: .9, ease: 'power3.out', stagger: .1, overwrite: true })
  });

  // --- About paragraph: words brighten with scroll ---
  $$('.scrub').forEach(el => {
    const w = scrubWords(el);
    gsap.fromTo(w, { opacity: .16 }, {
      opacity: 1, ease: 'none', stagger: .1,
      scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 55%', scrub: true }
    });
  });

  // --- Case band rises with a slight scale, like a sheet sliding up ---
  gsap.from('.case', {
    scale: .94, borderRadius: '80px', ease: 'none',
    scrollTrigger: { trigger: '.case', start: 'top bottom', end: 'top 35%', scrub: true }
  });
  gsap.from('.contact', {
    scale: .94, ease: 'none',
    scrollTrigger: { trigger: '.contact', start: 'top bottom', end: 'top 40%', scrub: true }
  });

  // --- Counters ---
  $$('.count').forEach(el => {
    const to = parseFloat(el.dataset.to), dec = +(el.dataset.dec || 0), suf = el.dataset.suf || '';
    const o = { v: 0 };
    const fmt = v => (dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US')) + suf;
    el.textContent = fmt(0);
    gsap.to(o, {
      v: to, duration: 1.8, ease: 'power3.out',
      onUpdate: () => { el.textContent = fmt(o.v); },
      scrollTrigger: { trigger: el, start: 'top 90%', once: true }
    });
  });

  // --- Pipeline: steps light up one by one as the panel scrolls past ---
  const pipeSteps = $$('.pipe-steps li');
  const pipeList = document.querySelector('.pipe-steps');
  if (pipeList && pipeSteps.length) {
    pipeSteps.forEach(li => li.classList.remove('lit'));
    pipeList.style.setProperty('--fill', 0);
    ScrollTrigger.create({
      trigger: pipeList, start: 'top 75%', end: 'bottom 45%', scrub: true,
      onUpdate: self => {
        const p = self.progress;
        pipeList.style.setProperty('--fill', p.toFixed(3));
        pipeSteps.forEach((li, i) => li.classList.toggle('lit', p >= i / (pipeSteps.length - 1) - .001));
      }
    });
  }

  // --- F1 bars grow ---
  gsap.from('.f1-row .bar i', {
    scaleX: 0, transformOrigin: '0 50%', duration: 1.4, ease: 'expo.out', stagger: .12,
    scrollTrigger: { trigger: '.f1', start: 'top 80%' }
  });

  // --- Project cards: staggered entrance + gentle tilt ---
  gsap.from('.card', {
    y: 60, autoAlpha: 0, duration: 1, ease: 'power3.out', stagger: .08,
    scrollTrigger: { trigger: '.cards', start: 'top 85%' }
  });
  document.addEventListener('cards:filtered', () => {
    gsap.fromTo('.card:not([hidden])', { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .6, ease: 'power3.out', stagger: .05 });
    ScrollTrigger.refresh();
  });

  if (fine) {
    $$('.card').forEach(card => {
      const rx = gsap.quickTo(card, 'rotationX', { duration: .6, ease: 'power3' });
      const ry = gsap.quickTo(card, 'rotationY', { duration: .6, ease: 'power3' });
      gsap.set(card, { transformPerspective: 900 });
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        rx(((e.clientY - r.top) / r.height - .5) * -6);
        ry(((e.clientX - r.left) / r.width - .5) * 6);
      });
      card.addEventListener('pointerleave', () => { rx(0); ry(0); });
    });

    // --- Magnetic buttons ---
    $$('.magnetic').forEach(btn => {
      const x = gsap.quickTo(btn, 'x', { duration: .5, ease: 'elastic.out(1, .4)' });
      const y = gsap.quickTo(btn, 'y', { duration: .5, ease: 'elastic.out(1, .4)' });
      btn.addEventListener('pointermove', e => {
        const r = btn.getBoundingClientRect();
        x((e.clientX - r.left - r.width / 2) * .3);
        y((e.clientY - r.top - r.height / 2) * .3);
      });
      btn.addEventListener('pointerleave', () => { x(0); y(0); });
    });

    // --- Cursor follower ---
    const cursor = document.querySelector('.cursor');
    if (cursor) {
      const cx = gsap.quickTo(cursor, 'x', { duration: .35, ease: 'power3' });
      const cy = gsap.quickTo(cursor, 'y', { duration: .35, ease: 'power3' });
      addEventListener('pointermove', e => { cursor.classList.add('on'); cx(e.clientX); cy(e.clientY); }, { passive: true });
      document.addEventListener('pointerleave', () => cursor.classList.remove('on'));
      $$('a, button').forEach(el => {
        el.addEventListener('pointerenter', () => cursor.classList.add('big'));
        el.addEventListener('pointerleave', () => cursor.classList.remove('big'));
      });
    }
  }

  // Portrait: unveils from the bottom, then drifts with scroll
  const portrait = document.querySelector('.portrait');
  if (portrait) {
    gsap.fromTo(portrait, { clipPath: 'inset(100% 0% 0% 0% round 24px)' }, {
      clipPath: 'inset(0% 0% 0% 0% round 24px)', duration: 1.4, ease: 'expo.inOut',
      scrollTrigger: { trigger: portrait, start: 'top 80%' }
    });
    gsap.fromTo(portrait.querySelector('img'), { yPercent: -10, scale: 1.15 }, {
      yPercent: 0, scale: 1, ease: 'none',
      scrollTrigger: { trigger: portrait, start: 'top bottom', end: 'bottom top', scrub: true }
    });
  }

  // Award photos drift inside their frames
  $$('.pic img').forEach(img => gsap.fromTo(img, { yPercent: -8 }, {
    yPercent: 0, ease: 'none',
    scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true }
  }));

  // Hero parallax: the panel drifts up slower than the page
  gsap.to('.ner', {
    yPercent: -12, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
  });
  gsap.to('.hero-title', {
    yPercent: 18, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
  });

  addEventListener('load', () => ScrollTrigger.refresh());
}
}
