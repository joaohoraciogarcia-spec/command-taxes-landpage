/* ── SCROLL REVEAL ─────────────────────────────────────── */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
);

document.querySelectorAll(".animate").forEach((el) => observer.observe(el));

/* ── NAV SCROLL EFFECT ─────────────────────────────────── */
const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {
  if (window.scrollY > 40) {
    nav.style.background = "rgba(7,8,15,0.95)";
  } else {
    nav.style.background = "rgba(7,8,15,0.82)";
  }
});

/* ── SMOOTH SCROLL PARA LINKS INTERNOS ─────────────────── */
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

/* ── FAQ ACCORDION ──────────────────────────────────────── */
document.querySelectorAll(".faq-item").forEach((item) => {
  const answer = item.querySelector(".faq-a");
  if (!answer) return;

  // Guardar altura original
  const originalHeight = answer.scrollHeight + "px";

  item.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");

    // Fechar todos
    document.querySelectorAll(".faq-item.open").forEach((open) => {
      open.classList.remove("open");
      open.querySelector(".faq-a").style.maxHeight = null;
    });

    // Abrir o clicado se estava fechado
    if (!isOpen) {
      item.classList.add("open");
      answer.style.maxHeight = originalHeight;
    }
  });
});
