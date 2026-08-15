const modal = document.getElementById("letterModal");
const openLetter = document.getElementById("openLetter");
const hearts = document.getElementById("hearts");
const celebrate = document.getElementById("celebrate");

function openModal() {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

openLetter.addEventListener("click", openModal);

document.querySelectorAll("[data-close]").forEach((el) => {
  el.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

function createHeart() {
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.textContent = Math.random() > 0.35 ? "❤️" : "🌷";
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${16 + Math.random() * 18}px`;
  heart.style.animationDuration = `${3.5 + Math.random() * 3}s`;
  hearts.appendChild(heart);

  setTimeout(() => heart.remove(), 7000);
}

function celebration(amount = 26) {
  let created = 0;
  const timer = setInterval(() => {
    createHeart();
    created++;
    if (created >= amount) clearInterval(timer);
  }, 90);
}

celebrate.addEventListener("click", () => celebration(35));

setTimeout(() => celebration(10), 600);
