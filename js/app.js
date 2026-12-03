/* ═══════════════════════════════════════════════════════════════
   Raat Ka Dak — app.js
   Vanilla JS, no dependencies, no build step.
   All behaviour in one file per structure.md.
═══════════════════════════════════════════════════════════════ */

'use strict';

// ── Module-level state ──────────────────────────────────────────
let listings = [];
let activeFilters = { state: '', type: '', fear: 5 };
let lastFocusedCard = null;

// WhatsApp business number for BookIndia Tourism (international format, no +)
const WHATSAPP_NUMBER = '911234567890';
const EMAIL_ADDRESS   = 'Support@bookindiatourism.com';

// ── Type label map ──────────────────────────────────────────────
const TYPE_LABELS = {
  dak_bungalow:      'Dak Bungalow',
  circuit_house:     'Circuit House',
  forest_rest_house: 'Forest Rest House',
};

// ── Skull renderer ──────────────────────────────────────────────
function renderSkulls(level, max = 5) {
  const filled = '💀';
  const empty  = '🕳';
  return filled.repeat(level) + empty.repeat(max - level);
}

// ══════════════════════════════════════════════════════════════
// BOOT
// ══════════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  fetch('data/listings.json')
    .then(r => {
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return r.json();
    })
    .then(data => {
      listings = data;
      readFiltersFromHash();
      initFilters();
      renderCards(filterListings(listings, activeFilters));
      populateEnquiryListingSelect();
      renderFooterCredits();
      initCursorLantern();
      initModal();
      initEnquiryForm();
    })
    .catch(err => {
      console.error('Failed to load listings:', err);
      const grid = document.getElementById('listings-grid');
      if (grid) {
        grid.innerHTML = '<p class="empty-state" style="display:block">Could not load listings. Please refresh or try again later.</p>';
      }
    });
});

// ══════════════════════════════════════════════════════════════
// FILTERS
// ══════════════════════════════════════════════════════════════
function initFilters() {
  const stateSelect = document.getElementById('filter-state');
  const typeSelect  = document.getElementById('filter-type');
  const fearSlider  = document.getElementById('filter-fear');
  const fearDisplay = document.getElementById('fear-display');

  // Populate state dropdown from data
  const states = [...new Set(listings.map(l => l.state))].sort();
  states.forEach(s => {
    const opt = document.createElement('option');
    opt.value = s;
    opt.textContent = s;
    stateSelect.appendChild(opt);
  });

  // Restore filter values
  stateSelect.value = activeFilters.state;
  typeSelect.value  = activeFilters.type;
  fearSlider.value  = activeFilters.fear;
  fearSlider.setAttribute('aria-valuenow', activeFilters.fear);
  if (fearDisplay) fearDisplay.textContent = renderSkulls(activeFilters.fear);

  stateSelect.addEventListener('change', () => {
    activeFilters.state = stateSelect.value;
    applyFilters();
  });

  typeSelect.addEventListener('change', () => {
    activeFilters.type = typeSelect.value;
    applyFilters();
  });

  fearSlider.addEventListener('input', () => {
    activeFilters.fear = parseInt(fearSlider.value, 10);
    fearSlider.setAttribute('aria-valuenow', activeFilters.fear);
    if (fearDisplay) fearDisplay.textContent = renderSkulls(activeFilters.fear);
    applyFilters();
  });
}

function applyFilters() {
  writeFiltersToHash();
  renderCards(filterListings(listings, activeFilters));
}

function filterListings(data, filters) {
  return data.filter(l => {
    if (filters.state && l.state !== filters.state) return false;
    if (filters.type  && l.type  !== filters.type)  return false;
    if (l.fear_level > filters.fear)                 return false;
    return true;
  });
}

// ── URL hash persistence ────────────────────────────────────────
function writeFiltersToHash() {
  const params = new URLSearchParams();
  if (activeFilters.state) params.set('state', activeFilters.state);
  if (activeFilters.type)  params.set('type',  activeFilters.type);
  if (activeFilters.fear !== 5) params.set('fear', String(activeFilters.fear));
  const hash = params.toString();
  history.replaceState(null, '', hash ? '#' + hash : '#');
}

function readFiltersFromHash() {
  const hash = location.hash.replace('#', '');
  if (!hash) return;
  try {
    const params = new URLSearchParams(hash);
    if (params.has('state')) activeFilters.state = params.get('state');
    if (params.has('type'))  activeFilters.type  = params.get('type');
    if (params.has('fear'))  activeFilters.fear  = Math.max(1, Math.min(5, parseInt(params.get('fear'), 10) || 5));
  } catch (_) {
    // Malformed hash — ignore
  }
}

// ══════════════════════════════════════════════════════════════
// CARDS
// ══════════════════════════════════════════════════════════════
function renderCards(visible) {
  const grid  = document.getElementById('listings-grid');
  const empty = document.getElementById('empty-state');
  if (!grid) return;

  grid.innerHTML = '';

  if (visible.length === 0) {
    if (empty) empty.hidden = false;
    return;
  }
  if (empty) empty.hidden = true;

  visible.forEach(listing => {
    grid.appendChild(renderCard(listing));
  });
}

function renderCard(listing) {
  const article = document.createElement('article');
  article.className = 'listing-card';
  article.setAttribute('tabindex', '0');
  article.setAttribute('role', 'button');
  article.setAttribute('aria-label', `View details: ${listing.name}`);
  article.dataset.id = listing.id;

  const { emailHref, waHref } = buildEnquiryLinks(listing);

  article.innerHTML = `
    <div class="listing-card__img-wrap">
      <img
        class="listing-card__img"
        src="${escHtml((listing.render3d || listing.image).file)}"
        alt="${escHtml((listing.render3d || listing.image).alt)}"
        loading="lazy"
        width="400"
        height="300"
      >
      ${listing.render3d ? '<span class="listing-card__3d-badge">3D</span>' : ''}
      <span class="listing-card__type-badge">${escHtml(TYPE_LABELS[listing.type] || listing.type)}</span>
    </div>
    <div class="listing-card__body">
      <h3 class="listing-card__title">${escHtml(listing.name)}</h3>
      <p class="listing-card__meta">${escHtml(listing.state)} · ${escHtml(listing.town)}</p>
      <p class="listing-card__fear" aria-label="Fear level ${listing.fear_level} of 5">${renderSkulls(listing.fear_level)}</p>
      <div class="listing-card__actions">
        <button class="btn btn--secondary card-detail-btn" aria-label="Open details for ${escHtml(listing.name)}">Details</button>
        <a class="btn btn--ghost" href="${escHtml(emailHref)}" rel="noopener noreferrer" aria-label="Email enquiry for ${escHtml(listing.name)}" onclick="event.stopPropagation()">✉ Email</a>
        <a class="btn btn--ghost" href="${escHtml(waHref)}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp enquiry for ${escHtml(listing.name)}" onclick="event.stopPropagation()">💬 WhatsApp</a>
      </div>
    </div>
  `;

  // Open modal on card click / Enter / Space
  function openThis(e) {
    // Don't open modal if the user clicked an enquiry link
    if (e.target.tagName === 'A') return;
    if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
    if (e.type === 'keydown') e.preventDefault();
    lastFocusedCard = article;
    openModal(listing);
  }

  article.addEventListener('click', openThis);
  article.addEventListener('keydown', openThis);

  // The "Details" button inside also opens the modal
  article.querySelector('.card-detail-btn').addEventListener('click', e => {
    e.stopPropagation();
    lastFocusedCard = article;
    openModal(listing);
  });

  return article;
}

// ══════════════════════════════════════════════════════════════
// MODAL
// ══════════════════════════════════════════════════════════════
function initModal() {
  const modal    = document.getElementById('modal');
  const closeBtn = document.getElementById('modal-close');
  const backdrop = document.getElementById('modal-backdrop');
  if (!modal) return;

  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });
}

function openModal(listing) {
  const modal = document.getElementById('modal');
  if (!modal) return;

  // ── Populate header ──
  const img = document.getElementById('modal-img');
  const creditEl = document.getElementById('modal-img-credit');
  const photoCredit = `Photo: ${escHtml(listing.image.credit)} · <a href="${escHtml(listing.image.source_url)}" target="_blank" rel="noopener noreferrer">${escHtml(listing.image.license_detail)}</a>`;
  const toggle = document.getElementById('modal-view-toggle');
  const showView = view => {
    const use3d = view === '3d' && listing.render3d;
    const src = use3d ? listing.render3d : listing.image;
    img.src = src.file;
    img.alt = src.alt;
    creditEl.innerHTML = use3d ? `3D night render based on the real photo. ${photoCredit}` : photoCredit;
    if (toggle) {
      toggle.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === (use3d ? '3d' : 'photo'))));
    }
  };
  if (toggle) {
    toggle.hidden = !listing.render3d;
    toggle.querySelectorAll('button').forEach(b => { b.onclick = e => { e.stopPropagation(); showView(b.dataset.view); }; });
  }
  showView('3d');

  document.getElementById('modal-title').textContent = listing.name;
  document.getElementById('modal-meta').textContent  = `${listing.state} · ${listing.town}`;
  document.getElementById('modal-era').textContent   = listing.era;

  const fearEl = document.getElementById('modal-fear');
  fearEl.setAttribute('aria-label', `Fear level ${listing.fear_level} of 5`);
  fearEl.textContent = renderSkulls(listing.fear_level) + ` (${listing.fear_level}/5)`;

  // ── Travel tips ──
  document.getElementById('modal-tips').textContent = listing.travel_tips;

  // ── Map link ──
  const mapLink = document.getElementById('modal-map-link');
  mapLink.href = listing.google_maps_url;

  // ── Lantern / folklore toggle ──
  const folklore     = document.getElementById('modal-folklore');
  const folkloreText = document.getElementById('modal-folklore-text');
  const lanternBtn   = document.getElementById('modal-lantern-btn');
  folklore.hidden = true;
  lanternBtn.setAttribute('aria-pressed', 'false');
  lanternBtn.textContent = '🪔 Light the lantern';
  folkloreText.textContent = listing.folklore;

  lanternBtn.onclick = () => {
    const pressed = lanternBtn.getAttribute('aria-pressed') === 'true';
    if (pressed) {
      folklore.hidden = true;
      lanternBtn.setAttribute('aria-pressed', 'false');
      lanternBtn.textContent = '🪔 Light the lantern';
    } else {
      folklore.hidden = false;
      lanternBtn.setAttribute('aria-pressed', 'true');
      lanternBtn.textContent = '🕯 Extinguish the lantern';
    }
  };

  // ── Enquiry buttons ──
  const { emailHref, waHref } = buildEnquiryLinks(listing);
  const enquiryEl = document.getElementById('modal-enquiry');
  enquiryEl.innerHTML = `
    <a class="btn btn--primary" href="${escHtml(emailHref)}" rel="noopener noreferrer" aria-label="Email enquiry for ${escHtml(listing.name)}">✉ Email enquiry</a>
    <a class="btn btn--secondary" href="${escHtml(waHref)}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp enquiry for ${escHtml(listing.name)}">💬 WhatsApp</a>
  `;

  // ── Booking note ──
  document.getElementById('modal-booking-note').textContent = listing.booking_note;

  // ── Show modal ──
  modal.hidden = false;
  document.body.style.overflow = 'hidden';

  // Trap focus
  trapFocus(modal);

  // Focus the modal box itself first (accessible name from aria-labelledby)
  const box = modal.querySelector('.modal__box');
  box.focus();
}

function closeModal() {
  const modal = document.getElementById('modal');
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = '';
  removeFocusTrap();
  if (lastFocusedCard) {
    lastFocusedCard.focus();
    lastFocusedCard = null;
  }
}

// ── Focus trap ──────────────────────────────────────────────────
let _trapHandler = null;

function trapFocus(container) {
  removeFocusTrap();
  const focusable = getFocusable(container);
  if (focusable.length === 0) return;

  _trapHandler = function(e) {
    if (e.key !== 'Tab') return;
    const current  = document.activeElement;
    const first    = focusable[0];
    const last     = focusable[focusable.length - 1];

    if (e.shiftKey) {
      if (current === first || !container.contains(current)) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (current === last || !container.contains(current)) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  container.addEventListener('keydown', _trapHandler);
}

function removeFocusTrap() {
  if (_trapHandler) {
    const modal = document.getElementById('modal');
    if (modal) modal.removeEventListener('keydown', _trapHandler);
    _trapHandler = null;
  }
}

function getFocusable(container) {
  return Array.from(container.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )).filter(el => !el.closest('[hidden]') && el.offsetParent !== null);
}

// ══════════════════════════════════════════════════════════════
// ENQUIRY LINKS
// ══════════════════════════════════════════════════════════════
function buildEnquiryLinks(listing) {
  const subject = `Enquiry: ${listing.name}`;
  const body = [
    `Property: ${listing.name}`,
    `State: ${listing.state}`,
    `Town: ${listing.town}`,
    ``,
    `Please let me know about availability and booking process.`,
  ].join('\n');

  const emailHref = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const waText = `Hi! I'm interested in staying at ${listing.name} (${listing.town}, ${listing.state}). Could you help with availability and booking?`;
  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;

  return { emailHref, waHref };
}

// ══════════════════════════════════════════════════════════════
// ENQUIRY FORM
// ══════════════════════════════════════════════════════════════
function populateEnquiryListingSelect() {
  const select = document.getElementById('enq-listing');
  if (!select) return;
  listings.forEach(l => {
    const opt = document.createElement('option');
    opt.value = l.id;
    opt.textContent = `${l.name} (${l.state})`;
    select.appendChild(opt);
  });
}

function initEnquiryForm() {
  const form = document.getElementById('enquiry-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const channel = (document.activeElement && document.activeElement.dataset.channel) || 'email';

    const name    = form.querySelector('#enq-name').value.trim();
    const phone   = form.querySelector('#enq-phone').value.trim();
    const email   = form.querySelector('#enq-email').value.trim();
    const listingId = form.querySelector('#enq-listing').value;
    const dates   = form.querySelector('#enq-dates').value.trim();
    const guests  = form.querySelector('#enq-guests').value.trim();
    const note    = form.querySelector('#enq-note').value.trim();

    const listingName = listingId
      ? (listings.find(l => l.id === listingId)?.name || listingId)
      : '(not specified)';

    const bodyLines = [
      `Name: ${name || '(not provided)'}`,
      `Phone: ${phone || '(not provided)'}`,
      `Email: ${email || '(not provided)'}`,
      `Listing: ${listingName}`,
      `Dates: ${dates || '(not provided)'}`,
      `Guests: ${guests || '(not provided)'}`,
      `Note: ${note || '(none)'}`,
    ];

    if (channel === 'whatsapp') {
      const waText = [
        `Hi! I'd like to enquire about a heritage stay via Raat Ka Dak.`,
        ``,
        ...bodyLines,
      ].join('\n');
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`, '_blank', 'noopener,noreferrer');
    } else {
      const subject = listingId
        ? `Enquiry: ${listingName}`
        : 'Heritage Stay Enquiry — Raat Ka Dak';
      const body = bodyLines.join('\n');
      window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
  });

  // Set channel on button click before submit fires
  form.querySelectorAll('[data-channel]').forEach(btn => {
    btn.addEventListener('click', () => {
      form.querySelectorAll('[data-channel]').forEach(b => b.removeAttribute('data-active'));
      btn.setAttribute('data-active', 'true');
      // Store on form so submit handler can read it
      form.dataset.channel = btn.dataset.channel;
    });
  });
}

// ══════════════════════════════════════════════════════════════
// CURSOR LANTERN (non-touch, non-reduced-motion)
// ══════════════════════════════════════════════════════════════
function initCursorLantern() {
  const isTouch     = window.matchMedia('(hover: none)').matches;
  const prefersLess = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (isTouch || prefersLess) return;

  const overlay = document.getElementById('lantern-overlay');
  if (!overlay) return;

  document.addEventListener('mousemove', e => {
    overlay.style.setProperty('--mouse-x', e.clientX + 'px');
    overlay.style.setProperty('--mouse-y', e.clientY + 'px');
  });
}

// ══════════════════════════════════════════════════════════════
// FOOTER CREDITS
// ══════════════════════════════════════════════════════════════
function renderFooterCredits() {
  const list = document.getElementById('credits-list');
  if (!list) return;
  listings.forEach(l => {
    const li = document.createElement('li');
    li.innerHTML = `
      <strong>${escHtml(l.name)}</strong> —
      ${escHtml(l.image.credit)},
      <a href="${escHtml(l.image.source_url)}" target="_blank" rel="noopener noreferrer">${escHtml(l.image.license_detail)}</a>
    `;
    list.appendChild(li);
  });
}

// ══════════════════════════════════════════════════════════════
// UTILITIES
// ══════════════════════════════════════════════════════════════
function escHtml(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g,  '&amp;')
    .replace(/</g,  '&lt;')
    .replace(/>/g,  '&gt;')
    .replace(/"/g,  '&quot;')
    .replace(/'/g,  '&#39;');
}
