// -----------------------------
// Menu mobile
// -----------------------------
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

// -----------------------------
// Tema claro/escuro
// -----------------------------
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.querySelector(".theme-icon");
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
  document.body.classList.add("light-theme");
  if (themeIcon) themeIcon.textContent = "☀️";
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    const isLight = document.body.classList.contains("light-theme");

    localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
    if (themeIcon) themeIcon.textContent = isLight ? "☀️" : "🌙";
  });
}

// -----------------------------
// Texto digitando
// -----------------------------
const typedText = document.getElementById("typedText");
const phrases = [
  "Desenvolvedor Full-Stack",
  "Especialista em Automação",
  "Criador de Soluções Web",
  "Integrador de Sistemas",
  "Resolvedor profissional de pepinos tech"
];

let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  if (!typedText) return;

  const currentPhrase = phrases[phraseIndex];
  const currentText = currentPhrase.substring(0, charIndex);
  typedText.textContent = currentText;

  if (!deleting && charIndex < currentPhrase.length) {
    charIndex++;
    setTimeout(typeEffect, 70);
  } else if (deleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeEffect, 35);
  } else {
    deleting = !deleting;

    if (!deleting) {
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }

    setTimeout(typeEffect, deleting ? 1200 : 350);
  }
}

typeEffect();

// -----------------------------
// Reveal on scroll
// -----------------------------
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12
  }
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});

// -----------------------------
// Contadores animados
// -----------------------------
const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = +counter.getAttribute("data-target");
        let current = 0;
        const increment = Math.max(1, Math.ceil(target / 45));

        const updateCounter = () => {
          current += increment;

          if (current >= target) {
            counter.textContent = target;
          } else {
            counter.textContent = current;
            requestAnimationFrame(updateCounter);
          }
        };

        updateCounter();
        counterObserver.unobserve(counter);
      }
    });
  },
  { threshold: 0.5 }
);

counters.forEach((counter) => counterObserver.observe(counter));

// -----------------------------
// Filtro da stack
// -----------------------------
const filterButtons = document.querySelectorAll(".filter-btn");
const skillCards = document.querySelectorAll(".skill-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;

    skillCards.forEach((card) => {
      const category = card.dataset.category;

      if (filter === "all" || category === filter) {
        card.classList.remove("hidden-skill");
      } else {
        card.classList.add("hidden-skill");
      }
    });
  });
});

// -----------------------------
// Formulário de contato
// -----------------------------
const contactForm = document.getElementById("contactForm");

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

    window.location.href = `mailto:${destinatario}?subject=${subject}&body=${body}`;
  });
}