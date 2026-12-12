/* =========================================================
   MAIN.JS — Portfolio interactivity
   ========================================================= */

(function () {
  "use strict";

  /* ── Helpers ─────────────────────────────────────────── */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => ctx.querySelectorAll(sel);

  /* ── Copyright year ──────────────────────────────────── */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ── Scroll-aware header ─────────────────────────────── */
  const header = document.getElementById("site-header");

  function updateHeader() {
    if (!header) return;
    if (window.scrollY > 20) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  /* ── Active nav link on scroll ───────────────────────── */
  const sections = $$("section[id], .hero[id]");
  const navLinks = $$(".nav-link");

  function updateActiveLink() {
    let current = "";
    const scrollY = window.scrollY;

    sections.forEach((section) => {
      const top = section.offsetTop - 90;
      if (scrollY >= top) current = section.id;
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  }

  window.addEventListener("scroll", updateActiveLink, { passive: true });
  updateActiveLink();

  /* ── Mobile navigation ───────────────────────────────── */
  const navToggle = document.getElementById("nav-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  function openMobileMenu() {
    mobileMenu.classList.add("open");
    navToggle.setAttribute("aria-expanded", "true");
    mobileMenu.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeMobileMenu() {
    mobileMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    mobileMenu.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      isOpen ? closeMobileMenu() : openMobileMenu();
    });

    // Close when a link is tapped
    $$(".mobile-nav-link", mobileMenu).forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    // Close on outside click
    document.addEventListener("click", (e) => {
      if (
        mobileMenu.classList.contains("open") &&
        !mobileMenu.contains(e.target) &&
        !navToggle.contains(e.target)
      ) {
        closeMobileMenu();
      }
    });

    // Close on Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileMenu.classList.contains("open")) {
        closeMobileMenu();
        navToggle.focus();
      }
    });
  }

  /* ── Intersection Observer — animate on scroll ───────── */
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (!prefersReducedMotion) {
    const animateEls = $$("[data-animate]");

    window._projectObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            window._projectObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    animateEls.forEach((el) => {
      // Hero elements are handled by CSS animation — skip them
      if (el.closest(".hero")) return;
      observer.observe(el);
    });
  } else {
    // Immediately show all animated elements for users who prefer reduced motion
    $$("[data-animate]").forEach((el) => el.classList.add("visible"));
  }

  /* ── Smooth scroll for anchor links ─────────────────── */
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[href^='#']");
    if (!link) return;

    const targetId = link.getAttribute("href").slice(1);
    const target = document.getElementById(targetId);
    if (!target) return;

    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top, behavior: "smooth" });
  });

  /* ── Contact form — mailto handler ───────────────────── */
  const form = document.getElementById("contact-form");

  function validateForm() {
    let valid = true;

    const nameEl = document.getElementById("form-name");
    const emailEl = document.getElementById("form-email");
    const messageEl = document.getElementById("form-message");

    function setError(field, msg) {
      field.classList.add("error");
      const errEl = field.nextElementSibling;
      if (errEl && errEl.classList.contains("form-error")) errEl.textContent = msg;
      valid = false;
    }

    function clearError(field) {
      field.classList.remove("error");
      const errEl = field.nextElementSibling;
      if (errEl && errEl.classList.contains("form-error")) errEl.textContent = "";
    }

    clearError(nameEl);
    clearError(emailEl);
    clearError(messageEl);

    if (!nameEl.value.trim()) setError(nameEl, "Please enter your name.");
    if (!emailEl.value.trim()) {
      setError(emailEl, "Please enter your email address.");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim())) {
      setError(emailEl, "Please enter a valid email address.");
    }
    if (!messageEl.value.trim()) setError(messageEl, "Please enter a message.");

    return valid;
  }

  if (form) {
    const statusEl = document.getElementById("form-status");

    // Live validation
    ["form-name", "form-email", "form-message"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("input", () => {
          el.classList.remove("error");
          const errEl = el.nextElementSibling;
          if (errEl && errEl.classList.contains("form-error")) errEl.textContent = "";
        });
      }
    });

    function setStatus(msg, kind) {
      if (!statusEl) return;
      statusEl.innerHTML = msg;
      statusEl.className = "form-status" + (kind ? " form-status--" + kind : "");
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateForm()) return;

      const name = document.getElementById("form-name").value.trim();
      const email = document.getElementById("form-email").value.trim();
      const subject =
        document.getElementById("form-subject").value.trim() ||
        "New message from your portfolio";
      const message = document.getElementById("form-message").value.trim();

      const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      const enc = encodeURIComponent;
      const mailtoHref =
        "mailto:oyeniyijohn66@gmail.com?subject=" + enc(subject) + "&body=" + enc(body);

      // Open the visitor's own default mail app directly (whatever mail they use).
      window.location.href = mailtoHref;

      // One quiet fallback for the rare device with no mail app set up.
      setStatus(
        "Your mail app should be opening now with the message ready to send. " +
          "If it didn't open, you can send a mail to " +
          '<a href="mailto:oyeniyijohn66@gmail.com">oyeniyijohn66@gmail.com</a>.',
        "sending"
      );
    });
  }

  /* ── Colour theme picker ─────────────────────────────── */
  const root = document.documentElement;
  let accentRGB = "224,122,63";
  function readAccent() {
    accentRGB = getComputedStyle(root).getPropertyValue("--accent-rgb").trim() || accentRGB;
  }
  function applyTheme(name, animate) {
    if (animate) {
      root.classList.add("theme-switching");
      clearTimeout(applyTheme._t);
      applyTheme._t = setTimeout(() => root.classList.remove("theme-switching"), 400);
    }
    if (name === "copper") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", name);
    document.querySelectorAll(".theme-swatch").forEach((b) =>
      b.setAttribute("aria-checked", String(b.dataset.themeChoice === name))
    );
    readAccent();
  }
  const picker    = document.getElementById("theme-picker");
  const trigger   = document.getElementById("theme-trigger");
  const wheelName = document.getElementById("theme-wheel-name");
  const swatches  = [...document.querySelectorAll(".theme-swatch")];
  const current   = () => root.getAttribute("data-theme") || "copper";
  const nameOf    = (key) => {
    const b = swatches.find((x) => x.dataset.themeChoice === key);
    return b ? b.dataset.themeName : key;
  };

  function setWheelOpen(open) {
    if (!picker) return;
    picker.classList.toggle("open", open);
    trigger.setAttribute("aria-expanded", String(open));
    swatches.forEach((b) => b.setAttribute("tabindex", open ? "0" : "-1"));
    if (open) {
      const active = swatches.find((b) => b.getAttribute("aria-checked") === "true");
      setTimeout(() => (active || swatches[0]).focus({ preventScroll: true }), 120);
    } else if (wheelName) {
      wheelName.textContent = nameOf(current());
    }
  }

  applyTheme(current(), false);
  if (wheelName) wheelName.textContent = nameOf(current());

  if (trigger) {
    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      setWheelOpen(!picker.classList.contains("open"));
    });
  }
  document.addEventListener("click", (e) => {
    if (picker && !picker.contains(e.target)) setWheelOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && picker && picker.classList.contains("open")) {
      setWheelOpen(false);
      trigger.focus();
    }
  });

  swatches.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      const name = btn.dataset.themeChoice;
      applyTheme(name, true);
      if (wheelName) wheelName.textContent = btn.dataset.themeName;
      try { localStorage.setItem("oja-theme", name); } catch (e) {}
    });
    const preview = () => { if (wheelName) wheelName.textContent = btn.dataset.themeName; };
    btn.addEventListener("mouseenter", preview);
    btn.addEventListener("focus", preview);
    btn.addEventListener("mouseleave", () => { if (wheelName) wheelName.textContent = nameOf(current()); });
    btn.addEventListener("keydown", (e) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      swatches[(idx + step + swatches.length) % swatches.length].focus();
    });
  });

  /* ── Hero particle canvas ────────────────────────────── */
  (function initParticles() {
    if (prefersReducedMotion) return;

    const canvas = document.createElement("canvas");
    canvas.id = "hero-canvas";
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText =
      "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;opacity:0.45;";

    const hero = document.querySelector(".hero");
    if (!hero) return;
    hero.style.position = "relative";
    hero.insertBefore(canvas, hero.firstChild);

    const ctx = canvas.getContext("2d");
    let W, H, particles;

    function resize() {
      W = canvas.width  = hero.offsetWidth;
      H = canvas.height = hero.offsetHeight;
    }

    function randomBetween(a, b) { return a + Math.random() * (b - a); }

    function createParticles() {
      const count = Math.floor((W * H) / 14000);
      particles = Array.from({ length: count }, () => ({
        x:  randomBetween(0, W),
        y:  randomBetween(0, H),
        r:  randomBetween(1, 2.5),
        dx: randomBetween(-0.25, 0.25),
        dy: randomBetween(-0.4, -0.1),
        alpha: randomBetween(0.2, 0.7),
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${accentRGB},${p.alpha})`;
        ctx.fill();

        p.x += p.dx;
        p.y += p.dy;
        if (p.y < -4)  p.y = H + 4;
        if (p.x < -4)  p.x = W + 4;
        if (p.x > W + 4) p.x = -4;
      });
      requestAnimationFrame(draw);
    }

    resize();
    createParticles();
    draw();
    window.addEventListener("resize", () => { resize(); createParticles(); }, { passive: true });
  })();

  /* ── Section label underline trigger ─────────────────── */
  document.querySelectorAll(".section-label").forEach((el) => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible-label");
          io.unobserve(el);
        }
      },
      { threshold: 0.5 }
    );
    io.observe(el);
  });

  /* ── About card stat glow trigger ────────────────────── */
  const aboutCardInner = document.querySelector(".about-card-inner");
  if (aboutCardInner) {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          aboutCardInner.classList.add("animated");
          io.unobserve(aboutCardInner);
        }
      },
      { threshold: 0.4 }
    );
    io.observe(aboutCardInner);
  }

  /* ── Skill badge pop trigger ─────────────────────────── */
  document.querySelectorAll(".skill-group").forEach((group) => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          group.classList.add("visible");
          io.unobserve(group);
        }
      },
      { threshold: 0.3 }
    );
    io.observe(group);
  });

  /* ── Scroll progress bar ─────────────────────────────── */
  const progressBar = document.getElementById("scroll-progress");

  function updateProgress() {
    if (!progressBar) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = pct + "%";
  }

  window.addEventListener("scroll", updateProgress, { passive: true });

  /* ── Back to top ──────────────────────────────────────── */
  const backToTop = document.getElementById("back-to-top");

  function updateBackToTop() {
    if (!backToTop) return;
    if (window.scrollY > 400) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }
  }

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  window.addEventListener("scroll", updateBackToTop, { passive: true });
  updateBackToTop();

  /* ── Typing animation ─────────────────────────────────── */
  const typingEl = document.getElementById("typing-text");
  const typingPhrases = [
    "Flutter Developer",
    "Mobile App Builder",
    "Cross-Platform Developer",
    "Dart Enthusiast",
  ];

  if (typingEl && !prefersReducedMotion) {
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingTimer;

    function type() {
      const current = typingPhrases[phraseIndex];

      if (isDeleting) {
        charIndex--;
      } else {
        charIndex++;
      }

      typingEl.textContent = current.slice(0, charIndex);

      let delay = isDeleting ? 55 : 90;

      if (!isDeleting && charIndex === current.length) {
        delay = 1800; // pause at end
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % typingPhrases.length;
        delay = 400; // pause before next phrase
      }

      typingTimer = setTimeout(type, delay);
    }

    // Start after a short delay so page renders first
    setTimeout(type, 800);
  } else if (typingEl) {
    // Reduced motion: just show static text
    typingEl.textContent = "Flutter Developer & Mathematics Graduate";
  }

  /* ── Keyboard trap for modal ─────────────────────────── */
  // (modal open/close is in projects.js; this adds focus trapping)
  document.addEventListener("keydown", (e) => {
    const overlay = document.getElementById("modal-overlay");
    if (!overlay || !overlay.classList.contains("open")) return;
    if (e.key !== "Tab") return;

    const focusable = overlay.querySelectorAll(
      'a[href], button:not([disabled]), textarea, input, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === first) {
        last.focus();
        e.preventDefault();
      }
    } else {
      if (document.activeElement === last) {
        first.focus();
        e.preventDefault();
      }
    }
  });
})();
