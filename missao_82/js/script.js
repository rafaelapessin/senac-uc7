let slideIndex = 0;
const slides = document.querySelector('.carousel-slide');
const dots = document.querySelectorAll('.dot');

function showSlides(index) {
  // Ajusta o índice caso passe dos limites
  if (index >= dots.length) slideIndex = 0;
  if (index < 0) slideIndex = dots.length - 1;

  // Move o carrossel
  slides.style.transform = `translateX(${-slideIndex * 100}%)`;

  // Atualiza a bolinha ativa
  dots.forEach(dot => dot.classList.remove('active'));
  dots[slideIndex].classList.add('active');
}

function moveSlide(n) {
  showSlides(slideIndex += n);
}

function currentSlide(n) {
  showSlides(slideIndex = n);
}