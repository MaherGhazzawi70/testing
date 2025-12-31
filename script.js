// --- Elemente holen ---
const befor = document.getElementById("befor");
const next = document.getElementById("next");
const slides = document.querySelectorAll(".part-container");
const form = document.getElementById("form");
const plus = document.getElementById("plus");
const minus = document.getElementById("minus");
const choice = document.getElementById("Choice");
const number = document.getElementById("number");

// --- Slider-Logik (bleibt gleich) ---
let currentIndex = 0;
function hidesAllSlides() {
  slides.forEach(slide => slide.style.display = "none");
}
function showSlide(index) {
  hidesAllSlides();
  slides[index].style.display = "block";
}
showSlide(currentIndex);

next.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % slides.length;
  showSlide(currentIndex);
});
befor.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  showSlide(currentIndex);
});

// --- Counter-Logik ---
let counter = 0;
let step = 1; // Standard-Schrittweite

// Formular: Schrittweite setzen
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const inputValue = parseInt(number.value, 10);
  if (isNaN(inputValue) || inputValue <= 0) {
    choice.textContent = "Bitte eine positive Zahl eingeben!";
    return;
  }
  number.value = "";
  step = inputValue;
  counter = step; // oder 0, je nach Wunsch
  choice.textContent = counter;
});

// Plus-Button: um step erhöhen
plus.addEventListener("click", () => {
  counter += step;
  choice.textContent = counter;
});

// Minus-Button: um step verringern (optional)
minus.addEventListener("click", () => {
  counter -= step;
  choice.textContent = counter;
});



