/* =====================================================================
   SESSIONS & COOKIES IN PHP — INTERACTIVE PRESENTATION LOGIC
   Pure Vanilla JS · Zero Dependencies · Single-Page Slide Navigation
   ===================================================================== */

(function () {
  'use strict';

  // ---- Presenter Notes (beginner-friendly spoken scripts) ----
  const SPEAKER_NOTES = [
    {
      open: 'Welcome everyone! Today we are learning how websites remember who we are using Sessions and Cookies in PHP.',
      explain: 'Point to the illustration: the Browser on the left holds small pieces of info (cookies), and the PHP Server on the right keeps session data safely.',
      tip: 'Ask the class: "Have you noticed how a website stays logged in even after you click to another page? That is what we are explaining today."'
    },
    {
      open: 'Every time you open a page in a browser, it sends a brand-new HTTP request. HTTP is stateless — meaning it has no memory.',
      explain: 'Walk through the 4 cards: you log in on login.php, then click dashboard.php. Because it is a new request, the server forgets you just logged in.',
      tip: 'Pause on the question at the bottom: "How does the server recognize the user between requests?" Then advance to Slide 3.'
    },
    {
      open: 'Our first tool is a Cookie. Simply put, a cookie is a small note saved right inside the user\'s browser.',
      explain: 'Follow steps 1–4 on the right: PHP sends a Set-Cookie header, the browser saves it, and automatically sends it back on future requests.',
      tip: 'Point to the PHP line: explain "theme" is the name, "dark" is the value, time() + 3600 means 1 hour, and "/" means every page. Mention $_COOKIE appears on the NEXT request.'
    },
    {
      open: 'Now meet Sessions. Instead of storing your data in the browser, PHP stores your data on the server.',
      explain: 'Walk left-to-right across the diagram: Browser sends a small ID (PHPSESSID cookie) → PHP matches that ID → PHP opens the right user\'s Session Data.',
      tip: 'Simple analogy: a session ID is like a coat-check ticket. You only hold the ticket number; the actual coat stays safely behind the counter.'
    },
    {
      open: 'Let\'s compare Cookies and Sessions side by side so we never mix them up.',
      explain: 'Highlight the center diagram: cookies live in the browser with their actual data. Sessions keep data on the server, while the browser usually carries the PHPSESSID cookie.',
      tip: 'Important accuracy point: do NOT say sessions never use cookies — PHP usually uses a cookie to carry the session ID.'
    },
    {
      open: 'Here is how easy it is to use a session in PHP — just 3 steps.',
      explain: 'Step 1: call session_start() at the very top BEFORE any HTML. Step 2: save data inside $_SESSION. Step 3: echo or read it on any page after starting the session.',
      tip: 'Remind beginners: $_SESSION is a superglobal associative array, so it works like key => value pairs (for example, \'username\' => \'Salma\').'
    },
    {
      open: 'Now let\'s do the same thing for cookies — create one and read one.',
      explain: 'Point to the Before/After visual on the right: on the first visit there is no cookie, so ?? gives us \'light\'. After Set-Cookie runs, the next visit automatically shows \'dark\'.',
      tip: 'Emphasize again: setcookie() modifies HTTP response headers, so always call it before printing any HTML tags.'
    },
    {
      open: 'Where will you actually use this in real projects? Two classic examples: login and shopping carts.',
      explain: 'On User Login, we only save a small identifier like user_id = 15 in $_SESSION after verifying the password. On Shopping Cart, we can save an array of product IDs.',
      tip: 'Mention that real online stores often copy the cart into a database so it survives even after the session ends or across different devices.'
    },
    {
      open: 'Because sessions and cookies handle user identity, a few basic security habits are super important.',
      explain: 'Top row: HttpOnly hides cookies from JS, Secure requires HTTPS, SameSite helps prevent CSRF. Bottom row: regenerate the session ID right after login, and always hash passwords.',
      tip: 'Be clear about card 5: password_hash() is an authentication practice for the database — not a session or cookie function. Read the warning banner out loud.'
    },
    {
      open: 'To wrap up, there are only three things you need to remember from today.',
      explain: 'Read the three recap points slowly: (1) HTTP is stateless, (2) Cookies live in the browser, (3) Sessions live on the server with a session ID.',
      tip: 'Thank your instructor and classmates, then smile and ask: "Any questions?"'
    }
  ];

  // ---- DOM Elements ----
  const stage = document.getElementById('deckStage');
  const slides = Array.from(document.querySelectorAll('.slide'));
  const totalSlides = slides.length;

  const headerTopic = document.getElementById('headerTopic');
  const slideCounter = document.getElementById('slideCounter');
  const progressBarFill = document.getElementById('progressBarFill');
  const slideDotsContainer = document.getElementById('slideDots');

  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const restartBtn = document.getElementById('restartBtn');

  const notesToggleBtn = document.getElementById('notesToggleBtn');
  const notesPanel = document.getElementById('notesPanel');
  const notesCloseBtn = document.getElementById('notesCloseBtn');
  const notesSlideTag = document.getElementById('notesSlideTag');
  const notesBody = document.getElementById('notesBody');

  const fullscreenBtn = document.getElementById('fullscreenBtn');

  let currentIndex = 0;
  let notesOpen = false;
  let dotButtons = [];

  // ---- Helpers ----
  function pad2(num) {
    return String(num).padStart(2, '0');
  }

  // ---- Build Clickable Slide Progress Dots ----
  function buildDots() {
    slideDotsContainer.innerHTML = '';
    dotButtons = slides.map((slide, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dot-btn';
      btn.setAttribute('aria-label', `Go to slide ${idx + 1}: ${slide.dataset.topic || ''}`);
      btn.addEventListener('click', () => goToSlide(idx));
      slideDotsContainer.appendChild(btn);
      return btn;
    });
  }

  // ---- Render Presenter Notes for Current Slide ----
  function renderNotes() {
    const note = SPEAKER_NOTES[currentIndex];
    if (!note) return;

    notesSlideTag.textContent = `Slide ${pad2(currentIndex + 1)} / ${pad2(totalSlides)}`;
    notesBody.innerHTML = `
      <div class="note-say">
        <strong>What to say</strong>
        ${note.open}
      </div>
      <div class="note-say">
        <strong>Explain visual &amp; code</strong>
        ${note.explain}
      </div>
      <div class="note-say">
        <strong>Presenter tip</strong>
        ${note.tip}
      </div>
    `;
  }

  // ---- Toggle Presenter Notes ----
  function setNotesOpen(open) {
    notesOpen = Boolean(open);
    notesPanel.hidden = !notesOpen;
    notesToggleBtn.setAttribute('aria-expanded', String(notesOpen));
    if (notesOpen) {
      renderNotes();
    }
  }

  // ---- Navigate to Specific Slide ----
  function goToSlide(index, force) {
    const target = Math.max(0, Math.min(totalSlides - 1, index));
    if (!force && target === currentIndex && slides[target].classList.contains('is-active')) {
      return;
    }

    currentIndex = target;

    slides.forEach((slide, idx) => {
      slide.classList.remove('is-active', 'is-prev');
      if (idx === currentIndex) {
        slide.classList.add('is-active');
        slide.setAttribute('aria-hidden', 'false');
        // Reset mobile scroll position if user scrolled on a small screen
        slide.scrollTop = 0;
      } else {
        if (idx < currentIndex) {
          slide.classList.add('is-prev');
        }
        slide.setAttribute('aria-hidden', 'true');
      }
    });

    // Update ambient glow modifier on stage
    stage.setAttribute('data-active-slide', String(currentIndex + 1));

    // Update header topic
    headerTopic.textContent = slides[currentIndex].dataset.topic || '';

    // Update counter & progress bar
    slideCounter.textContent = `${pad2(currentIndex + 1)} / ${pad2(totalSlides)}`;
    const pct = ((currentIndex + 1) / totalSlides) * 100;
    progressBarFill.style.width = `${pct}%`;

    // Update indicator dots
    dotButtons.forEach((btn, idx) => {
      btn.classList.toggle('is-active', idx === currentIndex);
      btn.setAttribute('aria-current', idx === currentIndex ? 'step' : 'false');
    });

    // Update button disabled states
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === totalSlides - 1;

    // Update notes content if open
    if (notesOpen) {
      renderNotes();
    }

    // Save current slide in URL hash without reloading or cluttering history
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', `#slide-${currentIndex + 1}`);
    }
  }

  function nextSlide() {
    if (currentIndex < totalSlides - 1) {
      goToSlide(currentIndex + 1);
    }
  }

  function prevSlide() {
    if (currentIndex > 0) {
      goToSlide(currentIndex - 1);
    }
  }

  // ---- Responsive 16:9 Stage Scaling (Desktop / Laptop / Projector) ----
  function scaleStage() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Mobile portrait / narrow screens use native fluid CSS layout
    if (vw < 768) {
      stage.style.transform = 'none';
      return;
    }

    const scaleX = vw / 1280;
    const scaleY = vh / 720;
    const scale = Math.min(scaleX, scaleY);
    stage.style.transform = `scale(${scale})`;
  }

  // ---- Fullscreen Toggle ----
  function toggleFullscreen() {
    const doc = document;
    const root = document.documentElement;

    if (!doc.fullscreenElement) {
      if (root.requestFullscreen) {
        root.requestFullscreen().catch(() => {});
      }
    } else if (doc.exitFullscreen) {
      doc.exitFullscreen().catch(() => {});
    }
  }

  function syncFullscreenIcon() {
    fullscreenBtn.classList.toggle('is-fs', Boolean(document.fullscreenElement));
  }

  // ---- Keyboard Navigation ----
  function onKeyDown(e) {
    const target = e.target;
    const isFormEl = target && target.closest && target.closest('input, textarea, select, [contenteditable="true"]');
    if (isFormEl) return;

    const isInteractiveEl = target && target.closest && target.closest('button, a');

    switch (e.key) {
      case 'ArrowRight':
        e.preventDefault();
        nextSlide();
        break;
      case 'ArrowLeft':
        e.preventDefault();
        prevSlide();
        break;
      case ' ':
      case 'Spacebar':
        // Do not hijack Spacebar when activating a focused button or link
        if (isInteractiveEl) return;
        e.preventDefault();
        if (e.shiftKey) {
          prevSlide();
        } else {
          nextSlide();
        }
        break;
      case 'Home':
        e.preventDefault();
        goToSlide(0);
        break;
      case 'End':
        e.preventDefault();
        goToSlide(totalSlides - 1);
        break;
      case 'n':
      case 'N':
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        e.preventDefault();
        setNotesOpen(!notesOpen);
        break;
      case 'f':
      case 'F':
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        e.preventDefault();
        toggleFullscreen();
        break;
      case 'Escape':
        if (notesOpen) {
          e.preventDefault();
          setNotesOpen(false);
        }
        break;
      default:
        break;
    }
  }

  // ---- Touch Swipe Navigation (Mobile / Tablets) ----
  let touchStartX = 0;
  let touchStartY = 0;
  let touchTracking = false;

  function onTouchStart(e) {
    if (e.touches.length !== 1) return;
    // Ignore swipes starting inside horizontally scrolling code blocks
    if (e.target && e.target.closest && e.target.closest('pre, .notes-panel')) {
      touchTracking = false;
      return;
    }
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
    touchTracking = true;
  }

  function onTouchEnd(e) {
    if (!touchTracking || e.changedTouches.length !== 1) return;
    touchTracking = false;

    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    const minSwipe = 48;

    // Trigger only when horizontal movement dominates vertical scroll
    if (Math.abs(dx) >= minSwipe && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  }

  // ---- Read Optional Slide Hash on Load ----
  function getInitialSlideIndex() {
    const match = window.location.hash.match(/^#slide-(\d+)$/);
    if (!match) return 0;
    const num = parseInt(match[1], 10);
    if (Number.isNaN(num)) return 0;
    return Math.max(0, Math.min(totalSlides - 1, num - 1));
  }

  // ---- Initialize ----
  function init() {
    buildDots();
    scaleStage();

    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
    if (restartBtn) {
      restartBtn.addEventListener('click', () => goToSlide(0));
    }

    notesToggleBtn.addEventListener('click', () => setNotesOpen(!notesOpen));
    notesCloseBtn.addEventListener('click', () => setNotesOpen(false));
    fullscreenBtn.addEventListener('click', toggleFullscreen);

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('fullscreenchange', syncFullscreenIcon);
    window.addEventListener('resize', scaleStage);

    stage.addEventListener('touchstart', onTouchStart, { passive: true });
    stage.addEventListener('touchend', onTouchEnd, { passive: true });

    const startIndex = getInitialSlideIndex();
    goToSlide(startIndex, true);
    renderNotes();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
