/**
 * ELEVA Desarrollo Humano — Comprehensive Interactive & Motion Script
 * 100% Native, ultra-lightweight scrolling with award-winning motion design
 */

(function () {
  'use strict';

  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0 || window.matchMedia('(pointer: coarse)').matches;
  const isMobileScreen = window.innerWidth <= 1024;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // =========================================================================
  // 1. Ultra-Lightweight Native Anchor Navigation (Zero input lag)
  // =========================================================================
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#' || !href) return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();

        // Close mobile menu if open
        const nav = document.getElementById('mainNav');
        const toggle = document.getElementById('menuToggle');
        if (nav && nav.classList.contains('is-open')) {
          nav.classList.remove('is-open');
          if (toggle) {
            toggle.setAttribute('aria-expanded', 'false');
            toggle.textContent = 'Menú';
          }
        }

        const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - 75;
        window.scrollTo({
          top: offsetTop,
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });
      }
    });
  });

  // =========================================================================
  // 2. Mobile Menu Toggle & Accessibility
  // =========================================================================
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      const isOpen = mainNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      menuToggle.textContent = isOpen ? '✕ Cerrar' : 'Menú';
    });

    document.addEventListener('click', function (e) {
      if (mainNav.classList.contains('is-open') && !mainNav.contains(e.target) && e.target !== menuToggle) {
        mainNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.textContent = 'Menú';
      }
    });

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mainNav.classList.contains('is-open')) {
        mainNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.textContent = 'Menú';
      }
    });
  }

  // =========================================================================
  // 3. Header Scroll Behavior (Sticky shadow)
  // =========================================================================
  const siteHeader = document.getElementById('siteHeader');
  if (siteHeader) {
    let ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (window.scrollY > 40) {
            siteHeader.classList.add('is-scrolled');
          } else {
            siteHeader.classList.remove('is-scrolled');
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  // =========================================================================
  // 4. Interactive Custom Cursor Follower (Desktop Only)
  // =========================================================================
  if (!isTouchDevice && !isMobileScreen && !prefersReducedMotion) {
    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');

    if (dot && ring) {
      let mouseX = -100;
      let mouseY = -100;
      let ringX = -100;
      let ringY = -100;

      window.addEventListener('mousemove', function (e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }, { passive: true });

      function renderCursor() {
        ringX += (mouseX - ringX) * 0.18;
        ringY += (mouseY - ringY) * 0.18;
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
        requestAnimationFrame(renderCursor);
      }
      requestAnimationFrame(renderCursor);

      // Hover states on interactive items
      const interactiveTargets = document.querySelectorAll('a, button, [data-magnetic], [data-tilt], .process-item, .gallery-tile');
      interactiveTargets.forEach((target) => {
        target.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
        target.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
      });
    }
  }

  // =========================================================================
  // 5. 3D Interactive Card Tilt on Mouse Move (Desktop Only)
  // =========================================================================
  if (!isTouchDevice && !isMobileScreen && typeof gsap !== 'undefined' && !prefersReducedMotion) {
    const tiltCards = document.querySelectorAll('[data-tilt]');

    tiltCards.forEach((card) => {
      card.addEventListener('mousemove', function (e) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -6; // max 6 deg
        const rotateY = ((x - centerX) / centerX) * 6;  // max 6 deg

        gsap.to(card, {
          rotateX: rotateX,
          rotateY: rotateY,
          transformPerspective: 1000,
          duration: 0.3,
          ease: 'power1.out',
          overwrite: 'auto',
        });
      });

      card.addEventListener('mouseleave', function () {
        gsap.to(card, {
          rotateX: 0,
          rotateY: 0,
          duration: 0.6,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      });
    });
  }

  // =========================================================================
  // 6. Magnetic Elements Effect (Desktop Only)
  // =========================================================================
  if (!isTouchDevice && !isMobileScreen && typeof gsap !== 'undefined' && !prefersReducedMotion) {
    const magneticElements = document.querySelectorAll('[data-magnetic]');

    magneticElements.forEach((el) => {
      el.addEventListener('mousemove', function (e) {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(el, {
          x: x * 0.28,
          y: y * 0.28,
          duration: 0.25,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      });

      el.addEventListener('mouseleave', function () {
        gsap.to(el, {
          x: 0,
          y: 0,
          duration: 0.45,
          ease: 'elastic.out(1, 0.4)',
          overwrite: 'auto',
        });
      });
    });
  }

  // =========================================================================
  // 7. Interactive Methodology Step Switcher + Auto-Advance Loop
  // =========================================================================
  const processItems = document.querySelectorAll('.process-item');
  const processList = document.getElementById('processList');

  if (processItems.length > 0) {
    let currentStepIndex = 1; // 0-based index of active (starts at item 2)
    let autoAdvanceTimer = null;
    let isHovered = false;

    function setActiveStep(index, animate = true) {
      processItems.forEach((item, i) => {
        if (i === index) {
          item.classList.add('active');
          if (animate && typeof gsap !== 'undefined' && !prefersReducedMotion) {
            gsap.fromTo(
              item,
              { scale: 0.98 },
              { scale: 1, duration: 0.35, ease: 'back.out(1.5)' }
            );
          }
        } else {
          item.classList.remove('active');
        }
      });
      currentStepIndex = index;
    }

    processItems.forEach((item, idx) => {
      item.addEventListener('click', function () {
        setActiveStep(idx, true);
      });
    });

    // Auto-advance every 4.5 seconds unless user hovers
    if (processList) {
      processList.addEventListener('mouseenter', () => { isHovered = true; });
      processList.addEventListener('mouseleave', () => { isHovered = false; });

      autoAdvanceTimer = setInterval(() => {
        if (!isHovered && document.visibilityState === 'visible') {
          const nextIndex = (currentStepIndex + 1) % processItems.length;
          setActiveStep(nextIndex, false);
        }
      }, 4500);
    }
  }

  // =========================================================================
  // 8. GSAP ScrollTrigger Entrance & Motion Suite
  // =========================================================================
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined' && !prefersReducedMotion) {
    gsap.registerPlugin(ScrollTrigger);

    // --- Hero Section Motion ---
    const heroTl = gsap.timeline({ delay: 0.08 });

    heroTl.from('.hero-copy .eyebrow', {
      opacity: 0,
      y: -16,
      duration: 0.6,
      ease: 'power3.out',
    })
    .from('.hero-copy h1', {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: 'power3.out',
    }, '-=0.35')
    .from('.hero-intro', {
      opacity: 0,
      y: 20,
      duration: 0.65,
      ease: 'power2.out',
    }, '-=0.45')
    .from('.hero-actions .button', {
      opacity: 0,
      y: 20,
      scale: 0.94,
      stagger: 0.1,
      duration: 0.6,
      ease: 'back.out(1.4)',
    }, '-=0.35')
    .from('.hero-visual-card', {
      opacity: 0,
      x: 35,
      duration: 0.85,
      ease: 'power3.out',
    }, '-=0.6');

    // Hero Stats Counter on Load
    document.querySelectorAll('.hero-stat-item strong[data-counter]').forEach((counter) => {
      const target = parseInt(counter.getAttribute('data-counter'), 10);
      const suffix = counter.getAttribute('data-suffix') || '';
      const prefix = counter.textContent.startsWith('+') ? '+' : (counter.textContent.startsWith('-') ? '-' : '');
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 1.4,
        delay: 0.5,
        ease: 'power2.out',
        onUpdate: function () {
          counter.textContent = prefix + Math.round(obj.val) + suffix;
        },
      });
    });

    // --- Section Markers Slide-in ---
    document.querySelectorAll('.section-marker').forEach((marker) => {
      gsap.from(marker, {
        scrollTrigger: {
          trigger: marker,
          start: 'top 92%',
        },
        opacity: 0,
        x: -24,
        duration: 0.6,
        ease: 'power2.out',
      });
    });

    // --- Section Headings (H2) Staggered Reveal ---
    document.querySelectorAll('.about-heading h2, .method-intro h2, .solutions-heading h2, .impact-content h2, .gallery-heading h2').forEach((heading) => {
      gsap.from(heading, {
        scrollTrigger: {
          trigger: heading,
          start: 'top 90%',
        },
        opacity: 0,
        y: 32,
        duration: 0.75,
        ease: 'power3.out',
      });
    });

    // --- 01 / La Mirada (Belief Cards Wave) ---
    gsap.from('.belief-card', {
      scrollTrigger: {
        trigger: '.belief-row',
        start: 'top 88%',
        once: true,
      },
      opacity: 0,
      y: 35,
      scale: 0.94,
      duration: 0.65,
      stagger: 0.12,
      ease: 'back.out(1.2)',
      clearProps: 'all',
    });

    // --- 01.5 / Galería en Acción (Tiles Stagger + Subtle Parallax) ---
    gsap.from('.gallery-tile', {
      scrollTrigger: {
        trigger: '.gallery-grid',
        start: 'top 85%',
        once: true,
      },
      opacity: 0,
      y: 28,
      scale: 0.92,
      duration: 0.65,
      stagger: 0.1,
      ease: 'power2.out',
      clearProps: 'all',
    });

    // Subtle gallery image parallax on scroll
    document.querySelectorAll('.gallery-tile img').forEach((img) => {
      gsap.to(img, {
        scrollTrigger: {
          trigger: img.closest('.gallery-tile'),
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
        yPercent: 8,
        ease: 'none',
      });
    });

    // --- 02 / Metodología (Process Items Stagger with 100% Guaranteed Visibility) ---
    gsap.from('.process-item', {
      scrollTrigger: {
        trigger: '.process-list',
        start: 'top 92%',
        once: true,
      },
      opacity: 0,
      x: 30,
      duration: 0.55,
      stagger: 0.08,
      ease: 'power2.out',
      clearProps: 'all',
    });

    // --- 03 / Soluciones (Bento Grid Center-Out Stagger per MASTER.md) ---
    gsap.from(['.solution-feature', '.solution-card.teal', '.solution-card.yellow', '.solution-card.dark'], {
      scrollTrigger: {
        trigger: '.solution-layout',
        start: 'top 85%',
        once: true,
      },
      opacity: 0,
      scale: 0.93,
      y: 30,
      duration: 0.65,
      stagger: {
        each: 0.1,
        from: 'center',
      },
      ease: 'back.out(1.2)',
      clearProps: 'all',
    });

    // --- 04 / Impacto Quote Box & KPI Cards ---
    gsap.from('.impact-quote-box', {
      scrollTrigger: {
        trigger: '.impact-quote-box',
        start: 'top 88%',
        once: true,
      },
      opacity: 0,
      scale: 0.96,
      duration: 0.7,
      ease: 'power2.out',
      clearProps: 'all',
    });

    ScrollTrigger.create({
      trigger: '.impact-metrics-grid',
      start: 'top 88%',
      once: true,
      onEnter: () => {
        gsap.from('.impact-kpi-card', {
          opacity: 0,
          y: 24,
          scale: 0.92,
          duration: 0.6,
          stagger: 0.1,
          ease: 'back.out(1.4)',
          clearProps: 'all',
        });

        // Metric Counter Roll
        document.querySelectorAll('.impact-metrics-grid [data-counter]').forEach((counter) => {
          const target = parseInt(counter.getAttribute('data-counter'), 10);
          const suffix = counter.getAttribute('data-suffix') || '';
          const prefix = counter.textContent.startsWith('+') ? '+' : (counter.textContent.startsWith('-') ? '-' : '');

          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 1.5,
            ease: 'power2.out',
            onUpdate: function () {
              counter.textContent = prefix + Math.round(obj.val) + suffix;
            },
          });
        });
      },
      once: true,
    });

    // --- Team Photo Banner Parallax ---
    const photoFrame = document.querySelector('.photo-frame img');
    if (photoFrame) {
      gsap.to(photoFrame, {
        scrollTrigger: {
          trigger: '.photo-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
        yPercent: 12,
        ease: 'none',
      });
    }

    // --- 05 / Contact Channels Stagger ---
    gsap.from(['.contact-info > *', '.contact-form-container'], {
      scrollTrigger: {
        trigger: '#contacto',
        start: 'top 85%',
        once: true,
      },
      opacity: 0,
      y: 25,
      duration: 0.65,
      stagger: 0.1,
      ease: 'power2.out',
      clearProps: 'all',
    });
  }

  // =========================================================================
  // 9. Contact Form Interactive Handler (Validation & Success Feedback)
  // =========================================================================
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('formName').value.trim();
      const email = document.getElementById('formEmail').value.trim();
      const company = document.getElementById('formCompany').value.trim();
      const solution = document.getElementById('formSolution').value;
      const message = document.getElementById('formMessage').value.trim();

      if (!name || !email || !company || !solution || !message) {
        formFeedback.className = 'form-feedback is-error';
        formFeedback.textContent = 'Por favor, completa todos los campos obligatorios marcados con (*).';
        return;
      }

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnHtml = submitBtn ? submitBtn.innerHTML : 'Enviar solicitud';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando solicitud...';
      }

      // Simulate sending with fast, responsive feedback
      setTimeout(() => {
        formFeedback.className = 'form-feedback is-success';
        formFeedback.innerHTML = `<strong>¡Muchas gracias, ${name}!</strong><br />Hemos recibido tu mensaje para <em>${company}</em>. Una persona especialista de ELEVA te contactará a la brevedad.`;
        contactForm.reset();

        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;
        }

        // Smooth scroll feedback into view if needed
        formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 650);
    });
  }

  console.log('[ELEVA] Sistema de motions, formulario interactivo y micro-interacciones activado.');
})();
