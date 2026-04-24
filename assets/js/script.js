const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.querySelector(".theme-icon");
const scrollProgress = document.getElementById("scrollProgress");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function setMenuOpen(isOpen) {
  if (!menuToggle || !navLinks) return;

  menuToggle.classList.toggle("open", isOpen);
  navLinks.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    setMenuOpen(!navLinks.classList.contains("open"));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("click", (event) => {
    const clickedOutside =
      !navLinks.contains(event.target) && !menuToggle.contains(event.target);

    if (clickedOutside) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuOpen(false);
    }
  });
}

function applyTheme(theme) {
  const isLight = theme === "light";
  document.body.classList.toggle("light-theme", isLight);

  if (themeIcon) {
    themeIcon.textContent = isLight ? "☾" : "☀";
  }

  if (themeToggle) {
    themeToggle.setAttribute("aria-label", isLight ? "Usar tema escuro" : "Usar tema claro");
  }
}

const savedTheme = localStorage.getItem("portfolio-theme");
applyTheme(savedTheme === "light" ? "light" : "dark");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("light-theme") ? "dark" : "light";
    localStorage.setItem("portfolio-theme", nextTheme);
    applyTheme(nextTheme);
  });
}

const typedText = document.getElementById("typedText");
const phrases = [
  "Desenvolvedor Full-Stack",
  "Especialista em Automação",
  "Criador de Soluções Web",
  "Integrador de Sistemas",
  "Construtor de Dashboards"
];

let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  if (!typedText || prefersReducedMotion) return;

  const currentPhrase = phrases[phraseIndex];
  typedText.textContent = currentPhrase.slice(0, charIndex);

  if (!deleting && charIndex < currentPhrase.length) {
    charIndex += 1;
    window.setTimeout(typeEffect, 68);
    return;
  }

  if (deleting && charIndex > 0) {
    charIndex -= 1;
    window.setTimeout(typeEffect, 34);
    return;
  }

  deleting = !deleting;

  if (!deleting) {
    phraseIndex = (phraseIndex + 1) % phrases.length;
  }

  window.setTimeout(typeEffect, deleting ? 1150 : 360);
}

if (typedText && prefersReducedMotion) {
  typedText.textContent = phrases[0];
} else {
  typeEffect();
}

document.querySelectorAll("[data-stagger]").forEach((group) => {
  Array.from(group.children).forEach((child, index) => {
    child.style.setProperty("--reveal-delay", `${Math.min(index * 85, 420)}ms`);
  });
});

const revealTargets = document.querySelectorAll("[data-reveal], .timeline");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.14,
      rootMargin: "0px 0px -8% 0px"
    }
  );

  revealTargets.forEach((element) => revealObserver.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add("is-visible"));
}

const counters = document.querySelectorAll(".counter");

function animateCounter(counter) {
  const target = Number(counter.dataset.target || 0);
  const suffix = counter.dataset.suffix || "";
  const duration = 1200;
  const startTime = performance.now();

  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(target * easedProgress);

    counter.textContent = `${value}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

if ("IntersectionObserver" in window) {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.55 }
  );

  counters.forEach((counter) => counterObserver.observe(counter));
} else {
  counters.forEach((counter) => {
    counter.textContent = `${counter.dataset.target || 0}${counter.dataset.suffix || ""}`;
  });
}

const filterButtons = document.querySelectorAll(".filter-btn");
const skillCards = document.querySelectorAll(".skill-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });

    skillCards.forEach((card) => {
      const shouldShow = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

const sections = Array.from(document.querySelectorAll("main section[id]"));
const navAnchors = navLinks ? Array.from(navLinks.querySelectorAll("a[href^='#']")) : [];
const parallaxElements = Array.from(document.querySelectorAll("[data-parallax]"));

function updateActiveNav() {
  let activeId = "";

  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();

    if (rect.top <= 150 && rect.bottom >= 150) {
      activeId = section.id;
    }
  });

  navAnchors.forEach((anchor) => {
    const isActive = anchor.getAttribute("href") === `#${activeId}`;

    if (isActive) {
      anchor.setAttribute("aria-current", "true");
    } else {
      anchor.removeAttribute("aria-current");
    }
  });
}

function updateScrollProgress() {
  if (!scrollProgress) return;

  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  scrollProgress.style.transform = `scaleX(${Math.min(Math.max(progress, 0), 1)})`;
}

function updateParallax() {
  if (prefersReducedMotion) return;

  parallaxElements.forEach((element) => {
    const speed = Number(element.dataset.parallax || 0);
    const rect = element.getBoundingClientRect();
    const viewportCenter = window.innerHeight / 2;
    const elementCenter = rect.top + rect.height / 2;
    const offset = (viewportCenter - elementCenter) * speed;
    const limitedOffset = Math.max(Math.min(offset, 34), -34);

    element.style.setProperty("--parallax-y", `${limitedOffset.toFixed(2)}px`);
  });
}

let ticking = false;

function updateScrollState() {
  document.body.classList.toggle("is-scrolled", window.scrollY > 12);
  updateScrollProgress();
  updateActiveNav();
  updateParallax();
}

function requestScrollUpdate() {
  if (ticking) return;

  ticking = true;
  requestAnimationFrame(() => {
    updateScrollState();
    ticking = false;
  });
}

window.addEventListener("scroll", requestScrollUpdate, { passive: true });
window.addEventListener("resize", requestScrollUpdate);
window.addEventListener("load", updateScrollState);
updateScrollState();

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const assunto = document.getElementById("assunto").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    const destinatario = "roger.konnexa@gmail.com";
    const subject = encodeURIComponent(`[Contato via Portfólio] ${assunto}`);
    const body = encodeURIComponent(
      `Olá Roger,\n\nMeu nome é ${nome}.\n\n${mensagem}\n\n---\nMensagem enviada através do seu portfólio.`
    );

    if (formStatus) {
      formStatus.textContent = "Abrindo seu cliente de e-mail...";
    }

    window.location.href = `mailto:${destinatario}?subject=${subject}&body=${body}`;
  });
}
