(() => {
  'use strict';

  const WA_NUMBER = '919344412001';
  const waLink = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

  // --- Product / service WhatsApp buttons: pre-fill the product name ---
  document.querySelectorAll('[data-wa-product]').forEach((el) => {
    el.href = waLink(`Hi Aaral Mobiles, I'm interested in ${el.dataset.waProduct}`);
  });

  // --- Header shadow on scroll ---
  const header = document.querySelector('[data-header]');
  const onScroll = () => header && header.classList.toggle('shadow-md', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // --- Gallery lightbox ---
  const lightbox = document.getElementById('lightbox');
  if (lightbox && typeof lightbox.showModal === 'function') {
    const lbImg = lightbox.querySelector('img');
    document.querySelectorAll('[data-lightbox]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const thumb = btn.querySelector('img');
        lbImg.src = btn.dataset.lightbox;
        lbImg.alt = thumb ? thumb.alt : '';
        lightbox.showModal();
      });
    });
    // Click outside the image closes it
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.close(); });
  } else {
    document.querySelectorAll('[data-lightbox]').forEach((btn) =>
      btn.addEventListener('click', () => window.open(btn.dataset.lightbox, '_blank')));
  }

  // --- Footer year ---
  document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));

  // --- Review placeholders: visible while editing locally, hidden on the live site ---
  const isLocal = ['localhost', '127.0.0.1', ''].includes(location.hostname);
  if (!isLocal) {
    const placeholders = document.querySelectorAll('.review-card[data-placeholder]');
    placeholders.forEach((card) => card.remove());
    const grid = document.querySelector('#reviews .grid');
    if (grid && !grid.querySelector('.review-card')) grid.remove();
  }

  // --- Lead forms (Rule 4): validate -> save (Node API) -> open WhatsApp ---
  const setError = (input, show) => {
    input.classList.toggle('field-error', show);
    input.setAttribute('aria-invalid', show ? 'true' : 'false');
    let box = input.parentElement;
    while (box && !box.querySelector(':scope > .error-msg')) box = box.parentElement;
    const msg = box && box.querySelector(':scope > .error-msg');
    if (msg) msg.classList.toggle('hidden', !show);
  };

  document.querySelectorAll('.lead-form').forEach((form) => {
    const name = form.elements.name;
    const phone = form.elements.phone;
    const need = form.elements.need;
    const success = form.querySelector('.success-msg');

    // Digits only, max 10
    phone.addEventListener('input', () => {
      phone.value = phone.value.replace(/\D/g, '').slice(0, 10);
      if (phone.classList.contains('field-error')) setError(phone, !/^[6-9]\d{9}$/.test(phone.value));
    });
    name.addEventListener('input', () => name.classList.contains('field-error') && setError(name, name.value.trim().length < 2));
    need.addEventListener('change', () => setError(need, !need.value));

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = {
        name: name.value.trim(),
        phone: phone.value.trim(),
        need: need.value,
        source: form.dataset.source || '',
      };

      const badName = data.name.length < 2;
      const badPhone = !/^[6-9]\d{9}$/.test(data.phone);
      const badNeed = !data.need;
      setError(name, badName);
      setError(phone, badPhone);
      setError(need, badNeed);
      if (badName || badPhone || badNeed) {
        (badName ? name : badPhone ? phone : need).focus();
        return;
      }

      const message =
        `Hi Aaral Mobiles, I'd like the best price.\n` +
        `Name: ${data.name}\nPhone: ${data.phone}\nI need: ${data.need}`;

      // Open WhatsApp immediately (inside the click) so popup blockers allow it
      const win = window.open(waLink(message), '_blank');
      if (win) win.opener = null;
      else window.location.href = waLink(message);

      // Also store the lead on our Node server (works without it too)
      fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        keepalive: true,
      }).catch(() => {});

      success.textContent = `Thanks ${data.name}! WhatsApp is opening with your details – just tap Send. Or call us on 93444 12001.`;
      success.classList.remove('hidden');
      form.reset();
    });
  });
})();
