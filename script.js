/* =====================================================================
   SESSIONS ET COOKIES EN PHP — LOGIQUE DE LA PRÉSENTATION INTERACTIVE
   JavaScript Vanilla · Zéro dépendance · Révélation progressive par clic
   ===================================================================== */

(function () {
  'use strict';

  // ---- Notes du présentateur (français simple et naturel) ----
  const SPEAKER_NOTES = [
    {
      open: 'Bonjour à tous ! Aujourd\'hui nous allons voir comment un site web reconnaît ses utilisateurs grâce aux Sessions et aux Cookies en PHP.',
      explain: 'Faites apparaître le sous-titre puis le schéma : le navigateur (à gauche) stocke de petites informations, et le serveur PHP (à droite) garde les données de session.',
      tip: 'Posez la question à la classe : « Comment un site sait-il que vous êtes toujours connecté quand vous changez de page ? »'
    },
    {
      open: 'Chaque fois que vous ouvrez une page, le navigateur envoie une nouvelle requête HTTP. HTTP est sans état : il n\'a pas de mémoire.',
      explain: 'Révélez les étapes une par une : connexion sur login.php, réponse du serveur, clic vers dashboard.php, puis nouvelle requête indépendante où le serveur ne vous reconnaît plus.',
      tip: 'Faites une pause sur la question finale en bas avant de passer à la diapositive 3.'
    },
    {
      open: 'Premier outil : le cookie. En termes simples, c\'est une petite note enregistrée directement dans le navigateur de l\'utilisateur.',
      explain: 'Montrez d\'abord la définition et les exemples, puis chaque paramètre de setcookie() : nom ("theme"), valeur ("dark"), durée (time() + 3600 = 1 h) et portée ("/").',
      tip: 'Insistez sur la remarque finale : $_COOKIE est disponible à la requête SUIVANTE, pas pendant la même exécution où setcookie() est appelé.'
    },
    {
      open: 'Deuxième outil : la session. Au lieu de stocker vos données dans le navigateur, PHP les garde en sécurité sur le serveur.',
      explain: 'Révélez le schéma de gauche à droite : le navigateur envoie l\'identifiant PHPSESSID → le serveur PHP le reconnaît → PHP ouvre les données de session correspondantes.',
      tip: 'Analogie simple : l\'ID de session est comme un ticket de vestiaire. Vous gardez juste le numéro ; votre manteau reste en sécurité derrière le comptoir.'
    },
    {
      open: 'Comparons maintenant les cookies et les sessions côte à côte pour ne jamais les confondre.',
      explain: 'Faites apparaître la carte Cookie, puis la carte Session, puis le schéma central Navigateur vs Serveur et enfin la phrase à retenir.',
      tip: 'Point important : ne dites jamais que les sessions n\'utilisent pas de cookies. PHP utilise très souvent le cookie PHPSESSID pour transporter l\'ID de session.'
    },
    {
      open: 'Voici comment utiliser une session en PHP en seulement 3 étapes très simples.',
      explain: 'Étape 1 : session_start() tout en haut du fichier AVANT tout code HTML. Étape 2 : enregistrer une valeur dans $_SESSION. Étape 3 : la lire avec echo sur la même page ou une autre.',
      tip: 'Rappelez que $_SESSION est une superglobale qui fonctionne comme un tableau associatif (clé => valeur).'
    },
    {
      open: 'Faisons la même chose avec les cookies : en créer un, puis lire sa valeur.',
      explain: 'Pointez ensuite sur l\'illustration Avant / Après : à la première visite, l\'opérateur ?? renvoie \'light\' par défaut. Après Set-Cookie, la requête suivante affiche \'dark\'.',
      tip: 'Répétez que setcookie() envoie un en-tête HTTP : il doit toujours être appelé avant d\'envoyer du HTML.'
    },
    {
      open: 'Où utilise-t-on réellement les sessions et cookies ? Voici deux cas très classiques : la connexion et le panier d\'achat.',
      explain: 'Pour la connexion, après vérification du mot de passe, on enregistre uniquement un identifiant comme user_id = 15 dans $_SESSION. Pour le panier, on stocke un tableau d\'ID de produits.',
      tip: 'Précisez que les sites e-commerce enregistrent souvent le panier dans une base de données pour qu\'il soit conservé durablement.'
    },
    {
      open: 'Parce que les cookies et les sessions gèrent l\'identité de l\'utilisateur, quelques règles de sécurité sont indispensables.',
      explain: 'Révélez les 5 cartes une à une : HttpOnly, Secure, SameSite, session_regenerate_id(true) après la connexion, puis password_hash().',
      tip: 'Précisez bien que password_hash() concerne l\'authentification en base de données, et non les fonctions de session ou de cookie. Lisez la règle d\'or finale à voix haute.'
    },
    {
      open: 'Pour conclure, il n\'y a que trois idées essentielles à retenir aujourd\'hui.',
      explain: 'Faites apparaître les 3 points lentement : (1) HTTP est sans état, (2) les cookies sont stockés dans le navigateur, (3) les sessions sont stockées sur le serveur avec un ID.',
      tip: 'Révélez la carte de remerciement finale et demandez : « Avez-vous des questions ? »'
    }
  ];

  // ---- Éléments du DOM ----
  const stage = document.getElementById('deckStage');
  const slides = Array.from(document.querySelectorAll('.slide'));
  const totalSlides = slides.length;

  const headerTopic = document.getElementById('headerTopic');
  const slideCounter = document.getElementById('slideCounter');
  const stepCounter = document.getElementById('stepCounter');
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
  let currentRevealStep = 0;
  let notesOpen = false;
  let dotButtons = [];

  // ---- Utilitaires ----
  function pad2(num) {
    return String(num).padStart(2, '0');
  }

  /**
   * Retourne les groupes de révélation d'une diapositive triés par ordre croissant.
   * Plusieurs éléments partageant le même attribut data-reveal apparaissent ensemble.
   * Sans attribut data-reveal, chaque .reveal-item constitue une étape dans l'ordre du DOM.
   */
  function getRevealGroups(slide) {
    const items = Array.from(slide.querySelectorAll('.reveal-item'));
    if (items.length === 0) return [];

    const ordered = items.map((el, domIndex) => {
      const attr = el.getAttribute('data-reveal');
      const order = attr !== null && !Number.isNaN(Number(attr)) ? Number(attr) : domIndex + 1;
      return { el, order };
    });

    const groupMap = new Map();
    ordered.forEach(({ el, order }) => {
      if (!groupMap.has(order)) {
        groupMap.set(order, []);
      }
      groupMap.get(order).push(el);
    });

    return Array.from(groupMap.keys())
      .sort((a, b) => a - b)
      .map((key) => groupMap.get(key));
  }

  /**
   * Applique exactement `stepCount` étapes révélées sur la diapositive indiquée.
   */
  function applyRevealState(slide, stepCount) {
    const groups = getRevealGroups(slide);
    const clamped = Math.max(0, Math.min(groups.length, stepCount));

    groups.forEach((group, idx) => {
      const visible = idx < clamped;
      group.forEach((el) => {
        el.classList.toggle('is-revealed', visible);
      });
    });

    return { revealed: clamped, total: groups.length };
  }

  function updateStepUI() {
    const slide = slides[currentIndex];
    const groups = getRevealGroups(slide);
    const totalSteps = groups.length;

    if (totalSteps === 0) {
      stepCounter.textContent = '';
    } else {
      stepCounter.textContent = `Étape ${currentRevealStep} / ${totalSteps}`;
    }

    // Désactiver uniquement tout au début (diapo 1, étape 0) ou tout à la fin (dernière diapo, tout révélé)
    prevBtn.disabled = currentIndex === 0 && currentRevealStep === 0;
    nextBtn.disabled = currentIndex === totalSlides - 1 && currentRevealStep >= totalSteps;
  }

  // ---- Indicateurs cliquables ----
  function buildDots() {
    slideDotsContainer.innerHTML = '';
    dotButtons = slides.map((slide, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dot-btn';
      btn.setAttribute('aria-label', `Aller à la diapositive ${idx + 1} : ${slide.dataset.topic || ''}`);
      btn.addEventListener('click', () => goToSlide(idx, { reveal: 'start' }));
      slideDotsContainer.appendChild(btn);
      return btn;
    });
  }

  // ---- Notes du présentateur ----
  function renderNotes() {
    const note = SPEAKER_NOTES[currentIndex];
    if (!note) return;

    notesSlideTag.textContent = `Diapositive ${pad2(currentIndex + 1)} / ${pad2(totalSlides)}`;
    notesBody.innerHTML = `
      <div class="note-say">
        <strong>Ce qu&rsquo;il faut dire</strong>
        ${note.open}
      </div>
      <div class="note-say">
        <strong>Expliquer le schéma et le code</strong>
        ${note.explain}
      </div>
      <div class="note-say">
        <strong>Conseil de présentation</strong>
        ${note.tip}
      </div>
    `;
  }

  function setNotesOpen(open) {
    notesOpen = Boolean(open);
    notesPanel.hidden = !notesOpen;
    notesToggleBtn.setAttribute('aria-expanded', String(notesOpen));
    if (notesOpen) {
      renderNotes();
    }
  }

  // ---- Aller à une diapositive précise ----
  function goToSlide(index, options = {}) {
    const target = Math.max(0, Math.min(totalSlides - 1, index));
    const revealMode = options.reveal || 'start'; // 'start' (0) ou 'all' (tous visibles)
    const force = Boolean(options.force);

    const sameSlide = target === currentIndex && slides[target].classList.contains('is-active');
    if (sameSlide && !force) {
      const groups = getRevealGroups(slides[target]);
      currentRevealStep = revealMode === 'all' ? groups.length : 0;
      applyRevealState(slides[target], currentRevealStep);
      updateStepUI();
      return;
    }

    currentIndex = target;

    slides.forEach((slide, idx) => {
      slide.classList.remove('is-active', 'is-prev');
      if (idx === currentIndex) {
        slide.classList.add('is-active');
        slide.setAttribute('aria-hidden', 'false');
        slide.scrollTop = 0;
      } else {
        if (idx < currentIndex) {
          slide.classList.add('is-prev');
        }
        slide.setAttribute('aria-hidden', 'true');
      }
    });

    // Réinitialiser la progression de révélation sur la diapositive ouverte
    const groups = getRevealGroups(slides[currentIndex]);
    currentRevealStep = revealMode === 'all' ? groups.length : 0;
    applyRevealState(slides[currentIndex], currentRevealStep);

    // Mettre à jour l'ambiance lumineuse, le titre, le compteur et la barre
    stage.setAttribute('data-active-slide', String(currentIndex + 1));
    headerTopic.textContent = slides[currentIndex].dataset.topic || '';

    slideCounter.textContent = `${pad2(currentIndex + 1)} / ${pad2(totalSlides)}`;
    const pct = ((currentIndex + 1) / totalSlides) * 100;
    progressBarFill.style.width = `${pct}%`;

    dotButtons.forEach((btn, idx) => {
      btn.classList.toggle('is-active', idx === currentIndex);
      btn.setAttribute('aria-current', idx === currentIndex ? 'step' : 'false');
    });

    updateStepUI();

    if (notesOpen) {
      renderNotes();
    }

    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', `#diapositive-${currentIndex + 1}`);
    }
  }

  // ---- Avancer : révèle l'élément suivant, sinon diapositive suivante ----
  function stepForward() {
    const slide = slides[currentIndex];
    const groups = getRevealGroups(slide);

    if (currentRevealStep < groups.length) {
      currentRevealStep += 1;
      applyRevealState(slide, currentRevealStep);
      updateStepUI();
      return;
    }

    if (currentIndex < totalSlides - 1) {
      goToSlide(currentIndex + 1, { reveal: 'start' });
    }
  }

  // ---- Reculer : masque le dernier élément révélé, sinon diapositive précédente (entièrement révélée) ----
  function stepBackward() {
    const slide = slides[currentIndex];

    if (currentRevealStep > 0) {
      currentRevealStep -= 1;
      applyRevealState(slide, currentRevealStep);
      updateStepUI();
      return;
    }

    if (currentIndex > 0) {
      goToSlide(currentIndex - 1, { reveal: 'all' });
    }
  }

  // ---- Mise à l'échelle 16:9 (PC / projecteur) ----
  function scaleStage() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    if (vw < 768) {
      stage.style.transform = 'none';
      return;
    }

    const scale = Math.min(vw / 1280, vh / 720);
    stage.style.transform = `scale(${scale})`;
  }

  // ---- Mode plein écran ----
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

  // ---- Navigation clavier ----
  function onKeyDown(e) {
    const target = e.target;
    const isFormEl = target && target.closest && target.closest('input, textarea, select, [contenteditable="true"]');
    if (isFormEl) return;

    const isInteractiveEl = target && target.closest && target.closest('button, a');

    switch (e.key) {
      case 'ArrowRight':
        e.preventDefault();
        stepForward();
        break;
      case 'ArrowLeft':
        e.preventDefault();
        stepBackward();
        break;
      case ' ':
      case 'Spacebar':
        if (isInteractiveEl) return;
        e.preventDefault();
        if (e.shiftKey) {
          stepBackward();
        } else {
          stepForward();
        }
        break;
      case 'Home':
        e.preventDefault();
        goToSlide(0, { reveal: 'start' });
        break;
      case 'End':
        e.preventDefault();
        goToSlide(totalSlides - 1, { reveal: 'start' });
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

  // ---- Navigation tactile (balayage gauche / droite) ----
  let touchStartX = 0;
  let touchStartY = 0;
  let touchTracking = false;

  function onTouchStart(e) {
    if (e.touches.length !== 1) return;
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

    if (Math.abs(dx) >= minSwipe && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) {
        stepForward();
      } else {
        stepBackward();
      }
    }
  }

  // ---- Lecture éventuelle du numéro de diapositive dans l'URL ----
  function getInitialSlideIndex() {
    const match = window.location.hash.match(/^#(?:diapositive|slide)-(\d+)$/);
    if (!match) return 0;
    const num = parseInt(match[1], 10);
    if (Number.isNaN(num)) return 0;
    return Math.max(0, Math.min(totalSlides - 1, num - 1));
  }

  // ---- Initialisation ----
  function init() {
    buildDots();
    scaleStage();

    prevBtn.addEventListener('click', stepBackward);
    nextBtn.addEventListener('click', stepForward);
    if (restartBtn) {
      restartBtn.addEventListener('click', () => goToSlide(0, { reveal: 'start' }));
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
    goToSlide(startIndex, { reveal: 'start', force: true });
    renderNotes();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
