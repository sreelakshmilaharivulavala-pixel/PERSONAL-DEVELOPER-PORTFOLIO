"use strict";

document.documentElement.classList.add("js");

const menuToggle = document.querySelector(".menu-toggle");
const navList = document.querySelector(".nav-links");
const navLinks = document.querySelectorAll(".nav-links a");

function closeMenu() {
  if (!menuToggle || !navList) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  navList.classList.remove("is-open");
}

if (menuToggle && navList) {
  menuToggle.addEventListener("click", () => {
    const opening = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(opening));
    menuToggle.setAttribute("aria-label", opening ? "Close navigation menu" : "Open navigation menu");
    navList.classList.toggle("is-open", opening);
  });
  navLinks.forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
  document.addEventListener("click", (event) => {
    if (!navList.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
  });
}

const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());

const form = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
if (form && formStatus) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    formStatus.textContent = "Your details look good, but this portfolio cannot send messages yet. Connect a backend or email service to enable delivery.";
  });
}

const backToTop = document.querySelector(".back-to-top");
if (backToTop) {
  const toggleBackToTop = () => backToTop.classList.toggle("is-visible", window.scrollY > 560);
  window.addEventListener("scroll", toggleBackToTop, { passive: true });
  toggleBackToTop();
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

const revealElements = document.querySelectorAll(".reveal");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if ("IntersectionObserver" in window && !reduceMotion) {
  revealElements.forEach((element, index) => {
    if (element.matches(".skill-card, .achievement-card")) {
      element.style.setProperty("--reveal-delay", `${(index % 4) * 55}ms`);
    }
  });
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const sectionObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        if (link.hash === `#${entry.target.id}`) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" })
  : null;
if (sectionObserver) {
  document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));
}

const typedText = document.querySelector(".typed-text");
const phrases = ["Developer in Progress", "AI & ML Enthusiast", "Creative Thinker", "Problem Solver"];
if (typedText && !reduceMotion) {
  let phraseIndex = 0;
  let characterIndex = phrases[0].length;
  let deleting = true;
  const typeNext = () => {
    const phrase = phrases[phraseIndex];
    characterIndex += deleting ? -1 : 1;
    typedText.textContent = phrase.slice(0, characterIndex);
    let delay = deleting ? 48 : 78;
    if (characterIndex <= 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 350;
    } else if (characterIndex >= phrases[phraseIndex].length) {
      deleting = true;
      delay = 1500;
    }
    window.setTimeout(typeNext, delay);
  };
  window.setTimeout(typeNext, 1800);
}

const pointerGlow = document.querySelector(".pointer-glow");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
if (pointerGlow && finePointer && !reduceMotion) {
  window.addEventListener("pointermove", (event) => {
    pointerGlow.style.left = `${event.clientX}px`;
    pointerGlow.style.top = `${event.clientY}px`;
    pointerGlow.classList.add("is-active");
  }, { passive: true });
  document.addEventListener("pointerleave", () => pointerGlow.classList.remove("is-active"));
}

const glowCards = document.querySelectorAll("[data-card-glow]");
if (finePointer) {
  glowCards.forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const bounds = card.getBoundingClientRect();
      card.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
      card.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
    }, { passive: true });
  });
}

const canvas = document.querySelector(".particle-canvas");
const context = canvas && canvas.getContext("2d");
if (canvas && context) {
  const particles = [];
  let width = 0;
  let height = 0;
  let animationFrame = 0;
  const particleCount = window.innerWidth < 700 ? 22 : 42;
  const resizeCanvas = () => {
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * pixelRatio);
    canvas.height = Math.floor(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    if (!particles.length) {
      for (let index = 0; index < particleCount; index += 1) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.25 + .35,
          speed: Math.random() * .16 + .035,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }
  };
  const drawParticles = (time) => {
    context.clearRect(0, 0, width, height);
    particles.forEach((particle) => {
      const shimmer = .22 + (Math.sin(time * .0007 + particle.phase) + 1) * .17;
      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fillStyle = `rgba(199,181,255,${shimmer})`;
      context.fill();
      if (!reduceMotion) {
        particle.y -= particle.speed;
        if (particle.y < -3) {
          particle.y = height + 3;
          particle.x = Math.random() * width;
        }
      }
    });
    if (!reduceMotion) animationFrame = window.requestAnimationFrame(drawParticles);
  };
  resizeCanvas();
  if (reduceMotion) drawParticles(0);
  else animationFrame = window.requestAnimationFrame(drawParticles);
  window.addEventListener("resize", resizeCanvas, { passive: true });
  window.addEventListener("pagehide", () => window.cancelAnimationFrame(animationFrame), { once: true });
}

const preloader = document.querySelector(".preloader");
if (preloader) {
  window.addEventListener("load", () => {
    window.setTimeout(() => preloader.classList.add("is-hidden"), 220);
  }, { once: true });
  window.setTimeout(() => preloader.classList.add("is-hidden"), 2500);
}
