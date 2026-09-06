const navbar = document.getElementById("navbar");
const progressBar = document.getElementById("progressBar");
const year = document.getElementById("year");
const menuBtn = document.getElementById("menuBtn");
const typingText = document.getElementById("typingText");

year.textContent = new Date().getFullYear();

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 30);

  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressBar.style.width = `${progress}%`;
});

menuBtn.addEventListener("click", () => {
  navbar.classList.toggle("menu-open");
  menuBtn.textContent = navbar.classList.contains("menu-open") ? "×" : "☰";
});

document.querySelectorAll(".navbar nav a").forEach(link => {
  link.addEventListener("click", () => {
    navbar.classList.remove("menu-open");
    menuBtn.textContent = "☰";
  });
});

// Scroll reveal
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add("visible"), index * 50);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal, .skill-row").forEach(el => revealObserver.observe(el));

// Typewriter effect
const roles = [
  "ENGINEERING STUDENT",
  "IOT ENTHUSIAST",
  "ROBOTICS BUILDER",
  "EMBEDDED EXPLORER",
  "RF DESIGNER"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeRole() {
  const current = roles[roleIndex];

  if (!deleting) {
    typingText.textContent = current.slice(0, ++charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeRole, 1300);
      return;
    }
  } else {
    typingText.textContent = current.slice(0, --charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeRole, deleting ? 45 : 80);
}

setTimeout(typeRole, 900);

// Magnetic hover effect for buttons/cards
document.querySelectorAll(".btn, .nav-cta, .project-card, .cert-card, .skill-cloud span").forEach(el => {
  el.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
  el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
});

// Custom cursor
const dot = document.querySelector(".cursor-dot");
const ring = document.querySelector(".cursor-ring");
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let ringX = mouseX;
let ringY = mouseY;

window.addEventListener("mousemove", e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  dot.style.left = `${mouseX}px`;
  dot.style.top = `${mouseY}px`;
});

function animateCursor() {
  ringX += (mouseX - ringX) * 0.16;
  ringY += (mouseY - ringY) * 0.16;
  ring.style.left = `${ringX}px`;
  ring.style.top = `${ringY}px`;
  requestAnimationFrame(animateCursor);
}

if (window.matchMedia("(pointer:fine)").matches) {
  animateCursor();
}

// Subtle 3D tilt on hero photo
const frame = document.querySelector(".photo-frame");

if (frame && window.matchMedia("(pointer:fine)").matches) {
  frame.addEventListener("mousemove", e => {
    const rect = frame.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    frame.style.transform =
      `perspective(900px) rotateY(${x * 8}deg) rotateX(${y * -8}deg) rotateZ(2deg)`;
  });

  frame.addEventListener("mouseleave", () => {
    frame.style.transform = "rotate(2deg)";
  });
}

// Close menu when resizing back to desktop
window.addEventListener("resize", () => {
  if (window.innerWidth > 900) {
    navbar.classList.remove("menu-open");
    menuBtn.textContent = "☰";
  }
});
