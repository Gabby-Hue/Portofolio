/* TEXT ANIMATION */
const words = [
  "Problem Solver",
  "Frontend Developer",
  "Creative Thinker"
];

const textEl = document.getElementById("animated-text");
let index = 0;

function animateText() {
  textEl.textContent = words[index];
  textEl.style.animation = "none";
  void textEl.offsetWidth;
  textEl.style.animation = "wipe 2.6s forwards";
  index = (index + 1) % words.length;
}

setInterval(animateText, 3000);
animateText();

/* NAVBAR SCROLL */
let lastScroll = 0;
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  const current = window.pageYOffset;
  if (current > lastScroll && current > 80) {
    navbar.classList.add("hide");
  } else {
    navbar.classList.remove("hide");
  }
  lastScroll = current;
});

/* BURGER */
const burger = document.querySelector(".burger");
const navLinks = document.querySelector(".nav-links");

burger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});
