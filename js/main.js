/* ==========================================================================
   Sriram Septic Tank Cleaning Service — Interactive Scripts
   ========================================================================== */

const WHATSAPP_NUMBER = '917093123899';

function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// 1. Transparent-to-Floating-Pill Header on Scroll & Mobile Navigation
const siteHeader = document.getElementById('siteHeader');
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');

function updateHeaderScroll() {
  if (!siteHeader) return;
  siteHeader.classList.toggle('scrolled', window.scrollY > 24);
}

window.addEventListener('scroll', updateHeaderScroll, { passive: true });
updateHeaderScroll();

if (mobileToggle && navLinks) {
  mobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const expanded = navLinks.classList.contains('open');
    mobileToggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
  });
}

document.querySelectorAll('.nav-dropdown > a').forEach((link) => {
  link.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      link.parentElement.classList.toggle('open');
    }
  });
});

// 2. Scroll Reveal Animation
const revealEls = document.querySelectorAll('[data-reveal]');
if ('IntersectionObserver' in window && revealEls.length) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('revealed'));
}

// 3. Animated Counters
const counterEls = document.querySelectorAll('[data-counter]');
if ('IntersectionObserver' in window && counterEls.length) {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.counter, 10);
        const suffix = el.dataset.suffix || '';
        const duration = 1400;
        const start = performance.now();

        function tick(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const value = Math.floor(eased * target);
          el.textContent = value.toLocaleString('en-IN') + suffix;
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );
  counterEls.forEach((el) => counterObserver.observe(el));
}

// 4. WhatsApp Booking Form Handler (All Forms -> WA Only)
document.querySelectorAll('.wa-booking-form').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('[name="name"]')?.value.trim() || 'Customer';
    const phone = form.querySelector('[name="phone"]')?.value.trim() || 'Not provided';
    const service = form.querySelector('[name="service"]')?.value || 'Vacuum Cleaning System';
    const area = form.querySelector('[name="area"]')?.value || 'Hyderabad';
    const urgency = form.querySelector('[name="urgency"]')?.value || 'Standard / Same Day';
    const notes = form.querySelector('[name="notes"]')?.value.trim() || 'None';

    const message =
      `Hello Sriram Septic Tank Cleaning Service,%0A` +
      `I would like to book a service:%0A%0A` +
      `*Name:* ${encodeURIComponent(name)}%0A` +
      `*Phone:* ${encodeURIComponent(phone)}%0A` +
      `*Service:* ${encodeURIComponent(service)}%0A` +
      `*Location / Area:* ${encodeURIComponent(area)}%0A` +
      `*Urgency:* ${encodeURIComponent(urgency)}%0A` +
      `*Details:* ${encodeURIComponent(notes)}`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank', 'noopener');
  });
});

// 5. Quick WhatsApp Service Booking Modal
const bookingModal = document.getElementById('waBookingModal');
const modalServiceSelect = document.getElementById('modalServiceSelect');
const modalCloseBtn = document.getElementById('modalCloseBtn');

document.querySelectorAll('[data-book-service]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const serviceName = btn.getAttribute('data-book-service');
    if (bookingModal && modalServiceSelect) {
      modalServiceSelect.value = serviceName;
      bookingModal.classList.add('open');
    } else {
      const msg = `Hello Sriram Septic Tank Cleaning Service, I want to book *${serviceName}*. Please share availability and pricing.`;
      window.open(buildWhatsAppUrl(msg), '_blank', 'noopener');
    }
  });
});

if (modalCloseBtn && bookingModal) {
  modalCloseBtn.addEventListener('click', () => bookingModal.classList.remove('open'));
  bookingModal.addEventListener('click', (e) => {
    if (e.target === bookingModal) bookingModal.classList.remove('open');
  });
}

// 6. Continuous Sliding Work Gallery + Lightbox
const galleryTrack = document.getElementById('galleryTrack');
if (galleryTrack) {
  const originalSlides = Array.from(galleryTrack.querySelectorAll('.gallery-slide'));
  originalSlides.forEach((slide) => {
    const clone = slide.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    galleryTrack.appendChild(clone);
  });

  const lightbox = document.getElementById('galleryLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  galleryTrack.addEventListener('click', (e) => {
    const slide = e.target.closest('.gallery-slide');
    if (!slide || !lightbox || !lightboxImg) return;
    const img = slide.querySelector('img');
    const title = slide.querySelector('.gallery-caption strong')?.textContent || '';
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    if (lightboxCaption) lightboxCaption.textContent = title;
    lightbox.classList.add('open');
  });

  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener('click', () => lightbox.classList.remove('open'));
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) lightbox.classList.remove('open');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') lightbox.classList.remove('open');
    });
  }
}

// 7. Interactive Coverage Map Live Pins & Zone Selector
const mapEtaZone = document.getElementById('mapEtaZone');
const mapEtaDetail = document.getElementById('mapEtaDetail');
const mapLiveBadge = document.getElementById('mapLiveBadge');
const mapPins = document.querySelectorAll('.map-pin[data-zone]');
const areaPills = document.querySelectorAll('.area-pill[data-zone]');

function setActiveZone(areaName, zoneLabel, etaText) {
  if (mapEtaZone) mapEtaZone.textContent = zoneLabel;
  if (mapEtaDetail) mapEtaDetail.textContent = `${areaName} \u2022 ${etaText}`;
  mapPins.forEach((p) => p.classList.toggle('active', p.dataset.area === areaName));
  areaPills.forEach((pill) => pill.classList.toggle('active', pill.dataset.area === areaName));
}

function setLiveBlue(isBlue) {
  if (mapLiveBadge) mapLiveBadge.classList.toggle('blue-active', isBlue);
}

mapPins.forEach((pin) => {
  pin.addEventListener('click', () => {
    setActiveZone(pin.dataset.area, pin.dataset.zone, pin.dataset.eta);
    setLiveBlue(true);
  });
  pin.addEventListener('mouseenter', () => {
    setActiveZone(pin.dataset.area, pin.dataset.zone, pin.dataset.eta);
    setLiveBlue(true);
  });
  pin.addEventListener('mouseleave', () => setLiveBlue(false));
});

areaPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    setActiveZone(pill.dataset.area, pill.dataset.zone, pill.dataset.eta);
    setLiveBlue(true);
  });
  pill.addEventListener('mouseenter', () => {
    setActiveZone(pill.dataset.area, pill.dataset.zone, pill.dataset.eta);
    setLiveBlue(true);
  });
  pill.addEventListener('mouseleave', () => setLiveBlue(false));
});

// 8. FAQ Accordion
document.querySelectorAll('.faq-question').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    if (!item) return;
    item.classList.toggle('open');
  });
});
