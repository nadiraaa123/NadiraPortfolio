/* =====================================================================
   ANIMATIONS — one job per library
   ---------------------------------------------------------------------
   Lenis            -> smooth scrolling (synced with ScrollTrigger)
   GSAP + ScrollTr. -> section headings only (word-by-word reveal)
   Motion           -> cards only (entrance + spring hover)
   Visual style: the site's ORIGINAL look (see src/redesign.css).

   Loaded from index.html as its own module. It does not import or edit
   any React component. Elements are only hidden from JS, right before
   they animate, so the page is fully visible if this file fails.

   React safety: headings are split by swapping each text node for word
   spans, then the ORIGINAL text nodes are put back when the reveal ends.
   If React changes the heading meanwhile (ID/EN switch), React's new
   content is kept and the restore is skipped.
   ===================================================================== */

import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animate, inView, hover } from 'motion';

gsap.registerPlugin(ScrollTrigger);

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const HEADING_SEL = [
  'main section h1',
  'main section h2',
  'main section:not(#home):not(#contact) span.uppercase.tracking-widest.block',
  'main section .pv-reveal',
].join(',');

const CARD_SEL = [
  '#about .grid.sm\\:grid-cols-2 > div',
  '#tools .grid.lg\\:grid-cols-3 > div',
  '#projects .grid.lg\\:grid-cols-3 > div',
  '#work [class*="rounded-[28px]"]',
  '#education [class*="rounded-[32px]"]',
  '#certificates .grid.md\\:grid-cols-2 > div',
  '#certificates .pv-activity-grid > div',
  '#organizations .grid.lg\\:grid-cols-3 > div',
].join(',');

/* ---------------------------------------------------------------
   1. Lenis — smooth scroll
---------------------------------------------------------------- */
function initLenis() {
  const lenis = new Lenis({
    autoRaf: false,
    // Let modals / lightboxes (fixed full-screen overlays) scroll natively
    prevent: (node: HTMLElement) => !!node.closest?.('.fixed.inset-0'),
  });

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  // The existing Navbar / App call el.scrollIntoView({behavior:'smooth'})
  // for sections. Route those through Lenis so they don't fight it.
  const nativeScrollIntoView = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = function (this: Element, arg?: boolean | ScrollIntoViewOptions) {
    if (this instanceof HTMLElement && this.matches('section[id]')) {
      lenis.scrollTo(this, { offset: 0 });
      return;
    }
    return nativeScrollIntoView.call(this, arg as ScrollIntoViewOptions);
  };

  // Plain #anchor links (if any) also go through Lenis
  document.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href')!.slice(1);
    const target = id ? document.getElementById(id) : null;
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: 0 });
  });
}

/* ---------------------------------------------------------------
   2. GSAP — word-by-word heading reveal
---------------------------------------------------------------- */
type Split = { inners: HTMLElement[]; restore: () => void };

function splitWords(el: Element, hideFromAT: boolean): Split {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const textNodes: Text[] = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode as Text);

  const inners: HTMLElement[] = [];
  const records: { original: Text; inserted: Node[] }[] = [];

  for (const t of textNodes) {
    const value = t.nodeValue ?? '';
    if (!value.trim() || !t.parentNode) continue;

    const frag = document.createDocumentFragment();
    for (const part of value.split(/(\s+)/)) {
      if (!part) continue;
      if (/^\s+$/.test(part)) {
        frag.appendChild(document.createTextNode(part));
        continue;
      }
      const outer = document.createElement('span');
      outer.className = 'pv-w';
      if (hideFromAT) outer.setAttribute('aria-hidden', 'true');
      const inner = document.createElement('span');
      inner.className = 'pv-wi';
      inner.textContent = part;
      outer.appendChild(inner);
      frag.appendChild(outer);
      inners.push(inner);
    }
    const inserted = Array.from(frag.childNodes);
    t.parentNode.replaceChild(frag, t);
    records.push({ original: t, inserted });
  }

  const restore = () => {
    for (const r of records) {
      const first = r.inserted[0];
      // React replaced the content meanwhile -> keep React's version
      if (!first || !first.parentNode || !first.isConnected) continue;
      first.parentNode.insertBefore(r.original, first);
      for (const n of r.inserted) n.parentNode?.removeChild(n);
    }
  };

  return { inners, restore };
}

const seenHeadings = new WeakSet<Element>();

function setupHeading(el: Element) {
  if (seenHeadings.has(el)) return;
  seenHeadings.add(el);
  if (!el.textContent?.trim()) return;

  const isHeading = /^H[1-6]$/.test(el.tagName);
  if (isHeading) el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());

  const { inners, restore } = splitWords(el, isHeading);
  if (!inners.length) return;

  // Hide right before animating (never hidden by CSS)
  gsap.set(inners, { yPercent: 110, opacity: 0 });

  const play = () =>
    gsap.to(inners, {
      yPercent: 0,
      opacity: 1,
      duration: 0.6,
      ease: 'power3.out',
      stagger: 0.06,
      onComplete: () => {
        restore();
        if (isHeading) el.removeAttribute('aria-label');
      },
    });

  if (el.closest('#home')) {
    play();
  } else {
    ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: play });
  }
}

/* ---------------------------------------------------------------
   3. Motion — card entrance + spring hover
---------------------------------------------------------------- */
const seenCards = new WeakSet<Element>();
const SPRING = { type: 'spring', stiffness: 420, damping: 24 } as const;

// Soft, rose-tinted lift shadow (matches the original design)
const HOVER_SHADOW = '0 22px 40px -18px rgba(167, 52, 83, 0.35)';

function setupCard(el: HTMLElement) {
  if (seenCards.has(el)) return;
  seenCards.add(el);

  // Stagger within the grid
  const siblings = el.parentElement ? Array.from(el.parentElement.children) : [el];
  const delay = Math.min(siblings.indexOf(el) % 6, 5) * 0.07;

  // Hide right before animating (never hidden by CSS)
  el.style.opacity = '0';
  el.style.transform = 'translateY(18px)';

  const stop = inView(
    el,
    () => {
      animate(el, { opacity: [0, 1], y: [18, 0] }, { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] });
      stop();
    },
    { amount: 0.15 }
  );

  hover(el, () => {
    animate(el, { y: -6 }, SPRING);
    el.style.boxShadow = HOVER_SHADOW;
    el.style.transition = 'box-shadow .25s ease, background-color .3s, border-color .3s, color .3s';
    return () => {
      animate(el, { y: 0 }, SPRING);
      el.style.boxShadow = ''; // back to the card's own Tailwind shadow
    };
  });
}

/* ---------------------------------------------------------------
   4. Boot: watch the React tree (cards/headings mount later and the
      project filter / "View all" adds new cards)
---------------------------------------------------------------- */
function boot() {
  if (REDUCED) return; // everything stays static and visible

  document.documentElement.classList.add('pv-motion');
  initLenis();

  let queued = false;
  let refreshTimer: number | undefined;

  const scan = () => {
    queued = false;
    document.querySelectorAll(HEADING_SEL).forEach(setupHeading);
    document.querySelectorAll<HTMLElement>(CARD_SEL).forEach(setupCard);
    window.clearTimeout(refreshTimer);
    refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
  };
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(scan);
  };

  const root = document.getElementById('root') ?? document.body;
  new MutationObserver(queue).observe(root, { childList: true, subtree: true });
  queue();

  // Images change layout -> recompute trigger positions
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

try {
  boot();
} catch (err) {
  // Never leave the page half-hidden
  console.error('[animations] disabled:', err);
  document.documentElement.classList.remove('pv-motion');
}
