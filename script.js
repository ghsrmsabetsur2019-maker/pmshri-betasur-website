// Mobile nav: toggles the collapsing menu on small screens.
function toggleNav() {
  const menu = document.getElementById('mainNav');
  const btn = document.querySelector('.nav-toggle');
  if (!menu || !btn) return;
  const isOpen = menu.classList.toggle('open');
  btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
}

// Register the service worker so the site can be installed to the home
// screen ("app" mode) and still open on a poor connection. Safe to skip
// silently on browsers/hosts that don't support it (e.g. file:// preview).
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => { /* no-op */ });
  });
}

// ---------------------------------------------------------------------
// Forms -> Google Sheet (one Apps Script deployment handles both forms;
// see DEPLOYMENT_GUIDE.md, "Connect the forms to your Google Sheet").
// ---------------------------------------------------------------------
const FORM_ENDPOINT = 'https://script.google.com/macros/s/AKfycbwyh7PN0D7RMQxi5d9qzbr0KH2mUzHz4_1kKoDzUqQtWlxlMBA2gh2Zviyt2YY9vHE8eg/exec';

function submitApplication(e) {
  e.preventDefault();
  const statusEl = document.getElementById('apply-status');
  const btn = document.getElementById('apply-submit-btn');

  if (FORM_ENDPOINT.indexOf('_YOUR') === 0) {
    if (statusEl) {
      statusEl.textContent = 'Form is not connected yet. See DEPLOYMENT_GUIDE.md to link it to your Google Sheet.';
      statusEl.className = 'apply-status apply-status-error';
    }
    return false;
  }

  // Honeypot: real visitors never see or fill this field (see CSS). If a
  // bot filled it, quietly act like it worked without sending anything.
  const hp = document.getElementById('af-hp');
  if (hp && hp.value.trim() !== '') {
    if (statusEl) {
      statusEl.textContent = 'Application submitted. We will contact you soon. / ಅರ್ಜಿ ಸಲ್ಲಿಸಲಾಗಿದೆ. ನಾವು ಶೀಘ್ರದಲ್ಲೇ ಸಂಪರ್ಕಿಸುತ್ತೇವೆ.';
      statusEl.className = 'apply-status apply-status-ok';
    }
    return false;
  }

  const data = {
    formType: 'application',
    studentName: document.getElementById('af-student-name').value,
    dob: document.getElementById('af-dob').value,
    gender: document.getElementById('af-gender').value,
    gradeApplying: document.getElementById('af-grade').value,
    parentName: document.getElementById('af-parent-name').value,
    contactNumber: document.getElementById('af-contact').value,
    email: document.getElementById('af-email').value,
    address: document.getElementById('af-address').value,
    previousSchool: document.getElementById('af-previous-school').value,
    academicYear: document.getElementById('af-academic-year').value,
    hp: ''
  };

  if (btn) { btn.disabled = true; btn.innerHTML = '<span class="btn-spinner"></span>Submitting…'; }
  if (statusEl) { statusEl.textContent = ''; statusEl.className = 'apply-status'; }

  fetch(FORM_ENDPOINT, {
    method: 'POST',
    body: new URLSearchParams(data)
  })
    .then((res) => res.json())
    .then((json) => {
      if (json && json.result === 'success') {
        document.getElementById('admission-apply-form').reset();
        if (statusEl) {
          statusEl.textContent = 'Application submitted. We will contact you soon. / ಅರ್ಜಿ ಸಲ್ಲಿಸಲಾಗಿದೆ. ನಾವು ಶೀಘ್ರದಲ್ಲೇ ಸಂಪರ್ಕಿಸುತ್ತೇವೆ.';
          statusEl.className = 'apply-status apply-status-ok';
        }
      } else {
        throw new Error('Unexpected response');
      }
    })
    .catch(() => {
      if (statusEl) {
        statusEl.textContent = 'Something went wrong. Please try again, or call/WhatsApp the school directly.';
        statusEl.className = 'apply-status apply-status-error';
      }
    })
    .finally(() => {
      if (btn) { btn.disabled = false; btn.innerHTML = '<span class="t-en">Submit application</span><span class="t-kn">ಅರ್ಜಿ ಸಲ್ಲಿಸಿ</span>'; }
    });

  return false;
}

function submitContactMessage(e) {
  e.preventDefault();
  const statusEl = document.getElementById('contact-status');
  const btn = document.getElementById('contact-submit-btn');

  if (FORM_ENDPOINT.indexOf('_YOUR') === 0) {
    if (statusEl) {
      statusEl.textContent = 'Form is not connected yet. See DEPLOYMENT_GUIDE.md to link it to your Google Sheet.';
      statusEl.className = 'apply-status apply-status-error';
    }
    return false;
  }

  const hp = document.getElementById('cf-hp');
  if (hp && hp.value.trim() !== '') {
    if (statusEl) {
      statusEl.textContent = 'Message sent. / ಸಂದೇಶ ಕಳುಹಿಸಲಾಗಿದೆ.';
      statusEl.className = 'apply-status apply-status-ok';
    }
    return false;
  }

  const data = {
    formType: 'message',
    name: document.getElementById('cf-name').value,
    contact: document.getElementById('cf-contact').value,
    message: document.getElementById('cf-message').value,
    hp: ''
  };

if (btn) { btn.disabled = true; btn.innerHTML = '<span class="btn-spinner"></span>Sending…'; }
  if (statusEl) { statusEl.textContent = ''; statusEl.className = 'apply-status'; }

  fetch(FORM_ENDPOINT, {
    method: 'POST',
    body: new URLSearchParams(data)
  })
    .then((res) => res.json())
    .then((json) => {
      if (json && json.result === 'success') {
        document.getElementById('contact-message-form').reset();
        if (statusEl) {
          statusEl.textContent = 'Message sent. We will get back to you soon. / ಸಂದೇಶ ಕಳುಹಿಸಲಾಗಿದೆ. ನಾವು ಶೀಘ್ರದಲ್ಲೇ ಸಂಪರ್ಕಿಸುತ್ತೇವೆ.';
          statusEl.className = 'apply-status apply-status-ok';
        }
      } else {
        throw new Error('Unexpected response');
      }
    })
    .catch(() => {
      if (statusEl) {
        statusEl.textContent = 'Something went wrong. Please try again, or call/WhatsApp the school directly.';
        statusEl.className = 'apply-status apply-status-error';
      }
    })
    .finally(() => {
      if (btn) { btn.disabled = false; btn.innerHTML = '<span class="t-en">Send</span><span class="t-kn">ಕಳುಹಿಸಿ</span>'; }
    });

  return false;
}

// ---------------------------------------------------------------------
// Notices: reads a "published to web" Google Sheet (CSV) so whoever runs
// the office can add/edit notices directly in Sheets, with no code
// changes or redeploy needed. Falls back to whatever's already written
// in the HTML if this isn't configured yet, or if the fetch fails.
// Expected columns: Date, Text (English), Text (Kannada), Show(yes/no, optional)
// ---------------------------------------------------------------------
const NOTICES_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQwVHxWjsXG9_PEKat5V1LVEgYNtzUIjmdAiL71fwWCtUL4-poIuAHE2_zUKJxhY2Uphv7jmHvCuSOf/pub?gid=1700599320&single=true&output=csv';

function parseCSV(text) {
  const rows = [];
  let row = [], field = '', inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i], next = text[i + 1];
    if (inQuotes) {
      if (c === '"' && next === '"') { field += '"'; i++; }
      else if (c === '"') { inQuotes = false; }
      else { field += c; }
    } else if (c === '"') { inQuotes = true; }
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\r') { /* skip */ }
    else if (c === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
    else { field += c; }
  }
  if (field.length || row.length) { row.push(field); rows.push(row); }
  return rows.filter((r) => r.some((cell) => cell.trim() !== ''));
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function loadNotices() {
  if (NOTICES_CSV_URL.indexOf('_YOUR') === 0) return;
  const fullList = document.getElementById('notices-list-full');
  const miniLists = document.querySelectorAll('#notices-mini');
  if (!fullList && miniLists.length === 0) return;

  fetch(NOTICES_CSV_URL)
    .then((res) => res.text())
    .then((text) => {
      const rows = parseCSV(text).slice(1) // drop header row
        .filter((r) => r[0] && r[0].trim() !== '')
        .filter((r) => !r[3] || r[3].trim().toLowerCase() !== 'no')
        .sort((a, b) => new Date(b[0]) - new Date(a[0]));

      if (fullList && rows.length) {
        fullList.innerHTML = rows.map((r) =>
          '<li><span class="notice-date">' + escapeHtml(r[0]) + '</span>' +
          '<span class="t-en">' + escapeHtml(r[1] || '') + '</span>' +
          '<span class="t-kn">' + escapeHtml(r[2] || r[1] || '') + '</span></li>'
        ).join('');
      }

      const miniRows = rows.slice(0, 2);
      miniLists.forEach((ul) => {
        const viewAllLi = ul.querySelector('.notices-view-all');
        ul.querySelectorAll('li:not(.notices-view-all)').forEach((li) => li.remove());
        miniRows.forEach((r) => {
          const li = document.createElement('li');
          li.innerHTML = '<span class="mini-date">' + escapeHtml(r[0]) + '</span>' +
            '<span class="t-en">' + escapeHtml(r[1] || '') + '</span>' +
            '<span class="t-kn">' + escapeHtml(r[2] || r[1] || '') + '</span>';
          if (viewAllLi) ul.insertBefore(li, viewAllLi);
          else ul.appendChild(li);
        });
      });
    })
    .catch(() => { /* keep whatever's already in the HTML */ });
}

window.addEventListener('DOMContentLoaded', loadNotices);

// Keep the language button's label in sync with whatever data-lang the
// preference-sync script (in <head>) already applied for this page, so
// it always shows the language you'd switch TO next.
window.addEventListener('DOMContentLoaded', () => {
  const current = document.documentElement.getAttribute('data-lang') || 'kn';
  const btn = document.getElementById('langToggle');
  if (btn) btn.textContent = current === 'en' ? 'ಕನ್ನಡ' : 'English';

  const darkBtn = document.getElementById('darkModeToggle');
  if (darkBtn) {
    darkBtn.setAttribute('aria-pressed', document.documentElement.classList.contains('dark') ? 'true' : 'false');
  }
});

// Language toggle: flips data-lang on <html>, which CSS uses to show/hide
// .t-en / .t-kn spans. Saved to localStorage so the choice carries over
// to the next page instead of resetting to Kannada every time (the
// small inline script at the top of <head> reads this back on load).
function toggleLang() {
  const html = document.documentElement;
  const current = html.getAttribute('data-lang') || 'kn';
  const next = current === 'en' ? 'kn' : 'en';
  html.setAttribute('data-lang', next);
  try { localStorage.setItem('pmshri-lang', next); } catch (e) { /* private browsing etc. */ }
  const btn = document.getElementById('langToggle');
  // Button always shows the language you'd switch TO next.
  if (btn) btn.textContent = next === 'en' ? 'ಕನ್ನಡ' : 'English';
}

// Accessibility: font-size stepper (govt-site convention). Persisted to
// localStorage (see the inline script in <head>) so it carries across
// pages instead of resetting on every navigation.
let fontStep = 0;
try {
  const saved = parseInt(localStorage.getItem('pmshri-fontstep'), 10);
  if (!Number.isNaN(saved)) fontStep = Math.max(-2, Math.min(3, saved));
} catch (e) { /* private browsing etc. */ }
function changeFontSize(delta) {
  fontStep = Math.max(-2, Math.min(3, fontStep + delta));
  document.documentElement.style.fontSize = (16 + fontStep * 1.5) + 'px';
  try { localStorage.setItem('pmshri-fontstep', String(fontStep)); } catch (e) { /* noop */ }
}
function resetFontSize() {
  fontStep = 0;
  document.documentElement.style.fontSize = '16px';
  try { localStorage.setItem('pmshri-fontstep', '0'); } catch (e) { /* noop */ }
}

// Dark mode toggle. Applied to <html> (see styles.css) and persisted so
// it stays on as staff/parents move between pages. The preference-sync
// script in <head> reads this back before first paint (no flash).
function toggleDarkMode() {
  const on = document.documentElement.classList.toggle('dark');
  try { localStorage.setItem('pmshri-theme', on ? 'dark' : 'light'); } catch (e) { /* noop */ }
  const btn = document.getElementById('darkModeToggle');
  if (btn) btn.setAttribute('aria-pressed', on ? 'true' : 'false');
}

// PDF preview modal — used on downloads.html. Pass the file path and a
// display title. If the PDF doesn't exist yet (placeholder), shows a
// friendly message instead of a broken embed.
function openPdfPreview(url, title) {
  const modal = document.getElementById('pdfModal');
  const frame = document.getElementById('pdfFrame');
  const empty = document.getElementById('pdfEmpty');
  const titleEl = document.getElementById('pdfModalTitle');
  if (!modal) return;
  titleEl.textContent = title || 'Preview';
  if (!url || url === '#') {
    frame.style.display = 'none';
    empty.style.display = 'flex';
  } else {
    frame.src = url;
    frame.style.display = 'block';
    empty.style.display = 'none';
  }
  modal.classList.add('open');
}
function closePdfPreview() {
  const modal = document.getElementById('pdfModal');
  const frame = document.getElementById('pdfFrame');
  if (!modal) return;
  modal.classList.remove('open');
  frame.src = '';
}


// Innovation polish: subtle reveal animation for cards/sections. It respects
// reduced-motion preferences and leaves all existing features unchanged.
window.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = document.querySelectorAll('.card, .sidebar-widget, .signature-item, .timeline-step, .principal-note, .feature-card');
  targets.forEach((el) => el.classList.add('reveal-on-scroll'));
  if (reduceMotion || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('in-view'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  targets.forEach((el, index) => {
    el.style.transitionDelay = Math.min(index % 6, 5) * 55 + 'ms';
    io.observe(el);
  });
});

// Close mobile navigation after a visitor chooses a page.
window.addEventListener('DOMContentLoaded', () => {
  const menu = document.getElementById('mainNav');
  const btn = document.querySelector('.nav-toggle');
  if (!menu || !btn) return;
  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    menu.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  }));
});


window.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const counters = document.querySelectorAll('.count-up');
  if (!counters.length) return;
  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10) || 0;
    const prefix = el.dataset.prefix || '';
    if (reduceMotion) { el.textContent = prefix + target; return; }
    const duration = 1000;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      el.textContent = prefix + Math.round(progress * target);
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if (!('IntersectionObserver' in window)) { counters.forEach(animateCounter); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { animateCounter(entry.target); io.unobserve(entry.target); }
    });
  }, { threshold: 0.5 });
  counters.forEach((el) => io.observe(el));
});


function openLightbox(imgEl) {
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCaption = document.getElementById('lightbox-caption');
  const item = imgEl.closest('.gallery-item');
  const captionEl = item.querySelector('.gallery-caption.t-en');
  lbImg.src = imgEl.src;
  lbImg.alt = imgEl.alt;
  lbCaption.textContent = captionEl ? captionEl.textContent : '';
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox(e) {
  if (e.target.id !== 'lightbox' && e.target.className !== 'lightbox-close') return;
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}
window.addEventListener('DOMContentLoaded', () => {
  const filters = document.querySelectorAll('.gallery-filter');
  const items = document.querySelectorAll('.gallery-item');
  if (!items.length) return;
  function applyFilter(filter) {
    items.forEach((item) => {
      item.style.display = (filter === 'all' || item.dataset.category === filter) ? '' : 'none';
    });
  }
  filters.forEach((btn) => {
    btn.addEventListener('click', () => {
      filters.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilter(btn.dataset.filter);
    });
  });
  applyFilter('all'); // show every photo when the page first opens
});

(function () { var s = document.createElement('script'); s.src = 'chatbot.js'; s.defer = true; document.body.appendChild(s); })();


// WhatsApp "Share" button on each notice (notices page).
window.addEventListener('DOMContentLoaded', function () {
  var list = document.getElementById('notices-list-full');
  if (!list) return;

  function isVisible(el) { return !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length); }

  function share(li) {
    var date = li.querySelector('.notice-date');
    var text = '';
    li.querySelectorAll('span').forEach(function (s) {
      if (!text && s !== date && isVisible(s)) text = s.textContent.trim();
    });
    var msg = '\uD83D\uDCE2 ' + (date ? date.textContent.trim() + ' \u2014 ' : '') + text +
      '\n\nPM Shri Karnataka Public School Betasur\n' + location.href.split('#')[0];
    window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  }

  function addButtons() {
    list.querySelectorAll('li').forEach(function (li) {
      if (li.querySelector('.notice-share')) return;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'notice-share';
      b.setAttribute('aria-label', 'Share this notice on WhatsApp');
      b.title = 'WhatsApp';
      b.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9.4 3 4 8.4 4 15c0 2.4.7 4.6 1.9 6.5L4 29l7.7-1.9c1.8 1 3.9 1.5 6.3 1.5 6.6 0 12-5.4 12-12S22.6 3 16 3zm0 2c5.5 0 10 4.5 10 10s-4.5 10-10 10c-2.1 0-4-.6-5.6-1.7l-.4-.2-4.6 1.1 1.2-4.4-.3-.5C5.5 18.1 5 16.6 5 15c0-5.5 4.5-10 11-10zm-3.8 5.4c-.2 0-.5 0-.7.3-.3.3-1 1-1 2.4s1 2.7 1.2 2.9c.1.2 2 3.2 5 4.3 2.5 1 3 .8 3.5.7.5 0 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.4-.3-.1-1.7-.9-2-1-.3-.1-.4-.1-.6.1-.2.3-.7 1-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.1-.1.2-.3.3-.4.1-.2 0-.4 0-.5 0-.1-.6-1.6-.9-2.2-.2-.5-.5-.5-.7-.5h-.5z"/></svg>';
      b.addEventListener('click', function () { share(li); });
      li.appendChild(b);
    });
  }

  addButtons();
  new MutationObserver(addButtons).observe(list, { childList: true });
});




// ---------------------------------------------------------------------
// Circulars archive (Downloads page).
// Staff add ONE ROW per circular in the "Circulars" tab of the school's
// Google Sheet. Old rows stay, so every earlier circular remains listed.
// Columns: Date (e.g. 2026-11-25), Title (English), Title (Kannada), File,
//          Show (yes/no, optional)
// File is either a PDF name inside downloads/circulars/ (2026-11-25-holiday.pdf),
// a path such as downloads/latest-circular.pdf, or a full web link.
// If the sheet is not set up or cannot load, the circular already written
// in downloads.html stays visible.
// ---------------------------------------------------------------------
const CIRCULARS_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQwVHxWjsXG9_PEKat5V1LVEgYNtzUIjmdAiL71fwWCtUL4-poIuAHE2_zUKJxhY2Uphv7jmHvCuSOf/pub?gid=461519393&single=true&output=csv';

(function () {
  var PAGE_SIZE = 10;
  var items = [];
  var shown = PAGE_SIZE;

  function parseDate(s) {
    s = (s || '').trim();
    var m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
    m = s.match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{4})$/);
    if (m) return new Date(+m[3], +m[2] - 1, +m[1]);   // day first, as written in India
    return new Date(s);
  }
  function fmtDate(d, locale) {
    try { return d.toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' }); }
    catch (e) { return d.toDateString(); }
  }
  function safeLink(file) {
    file = (file || '').trim();
    if (!file) return null;
    if (/^https?:\/\//i.test(file)) return { url: file, external: true };
    if (/^[a-z][a-z0-9+.\-]*:/i.test(file) || file.indexOf('..') !== -1) return null;   // blocks javascript:, data:, etc.
    var path = file.indexOf('/') === -1 ? 'downloads/circulars/' + file : file.replace(/^\/+/, '');
    return { url: encodeURI(path), external: false };
  }

  function rowHtml(it) {
    var text = '<span>' +
      '<span class="circ-date"><span class="t-en">' + escapeHtml(it.dEn) + '</span><span class="t-kn">' + escapeHtml(it.dKn) + '</span></span>' +
      '<span class="circ-title"><span class="t-en">' + escapeHtml(it.en) + '</span><span class="t-kn">' + escapeHtml(it.kn) + '</span></span>' +
      '</span>';
    var actions = '';
    if (it.link && it.link.external) {
      actions = '<a class="download-btn" href="' + escapeHtml(it.link.url) + '" target="_blank" rel="noopener"><span class="t-en">Open</span><span class="t-kn">\u0CA4\u0CC6\u0CB0\u0CC6\u0CAF\u0CBF\u0CB0\u0CBF</span></a>';
    } else if (it.link) {
      actions = '<button type="button" class="preview-btn" data-url="' + escapeHtml(it.link.url) + '" data-title="' + escapeHtml(it.en) + '"><span class="t-en">Preview</span><span class="t-kn">\u0CAA\u0CC2\u0CB0\u0CCD\u0CB5\u0CB5\u0CC0\u0C95\u0CCD\u0CB7\u0CA3\u0CC6</span></button>' +
        '<a class="download-btn" href="' + escapeHtml(it.link.url) + '" download><span class="t-en">Download</span><span class="t-kn">\u0CA1\u0CCC\u0CA8\u0CCD\u200C\u0CB2\u0CCB\u0CA1\u0CCD</span></a>';
    }
    return '<li class="dl-row circ-row">' + text + '<span class="dl-actions">' + actions + '</span></li>';
  }

  function render() {
    var list = document.getElementById('circ-list');
    var year = document.getElementById('circ-year').value;
    var visible = items.filter(function (it) { return !year || String(it.year) === year; });
    var slice = visible.slice(0, shown);
    list.innerHTML = slice.length
      ? slice.map(rowHtml).join('')
      : '<li class="circ-empty"><span class="t-en">No circulars for this year.</span><span class="t-kn">\u0C88 \u0CB5\u0CB0\u0CCD\u0CB7\u0C95\u0CCD\u0C95\u0CC6 \u0CB8\u0CC1\u0CA4\u0CCD\u0CA4\u0CCB\u0CB2\u0CC6\u0C97\u0CB3\u0CBF\u0CB2\u0CCD\u0CB2.</span></li>';
    document.getElementById('circ-more').style.display = visible.length > shown ? '' : 'none';
  }

  function load() {
    var list = document.getElementById('circ-list');
    if (!list) return;
    var yearSel = document.getElementById('circ-year');
    var more = document.getElementById('circ-more');

    list.addEventListener('click', function (e) {
      var b = e.target.closest('.preview-btn');
      if (b && b.hasAttribute('data-url')) openPdfPreview(b.getAttribute('data-url'), b.getAttribute('data-title'));
    });
    yearSel.addEventListener('change', function () { shown = PAGE_SIZE; render(); });
    more.addEventListener('click', function () { shown += PAGE_SIZE; render(); });

    if (CIRCULARS_CSV_URL.indexOf('_YOUR') === 0) return;   // not set up yet: keep the circular already in the HTML

    fetch(CIRCULARS_CSV_URL)
      .then(function (res) { return res.text(); })
           .then(function (text) {
        if (/^\s*</.test(text)) return;                                      // got a web page, not CSV: keep the HTML version
        var all = parseCSV(text);
        var head = (all[0] || []).join(',').toLowerCase();
        if (head.indexOf('date') === -1 || head.indexOf('file') === -1) return;   // not the Circulars tab: keep the HTML version
        var rows = all.slice(1)                                              // drop the header row                                  // drop the header row
          .filter(function (r) { return r[0] && r[0].trim() !== '' && r[3] && r[3].trim() !== ''; })
          .filter(function (r) { return !r[4] || r[4].trim().toLowerCase() !== 'no'; });
        items = rows.map(function (r) {
          var d = parseDate(r[0]), ok = !isNaN(d.getTime());
          return {
            d: d, ok: ok, year: ok ? d.getFullYear() : '',
            dEn: ok ? fmtDate(d, 'en-IN') : r[0].trim(),
            dKn: ok ? fmtDate(d, 'kn-IN-u-nu-latn') : r[0].trim(),
            en: (r[1] || r[2] || '').trim(), kn: (r[2] || r[1] || '').trim(),
            link: safeLink(r[3])
          };
        }).filter(function (it) { return it.link; })                             // skip rows whose file/link is missing or unsafe
          .sort(function (a, b) { return (b.ok ? b.d.getTime() : 0) - (a.ok ? a.d.getTime() : 0); });   // newest first
        if (!items.length) return;                                           // nothing usable: keep the HTML version

        var years = [];
        items.forEach(function (it) { if (it.ok && years.indexOf(it.year) === -1) years.push(it.year); });
        years.sort(function (a, b) { return b - a; });
        yearSel.innerHTML = '<option value="">All years / \u0C8E\u0CB2\u0CCD\u0CB2\u0CBE \u0CB5\u0CB0\u0CCD\u0CB7\u0C97\u0CB3\u0CC1</option>' +
          years.map(function (y) { return '<option value="' + y + '">' + y + '</option>'; }).join('');
        shown = PAGE_SIZE;
        render();
      })
      .catch(function () { /* keep the circular already in the HTML */ });
  }

  window.addEventListener('DOMContentLoaded', load);
})();

