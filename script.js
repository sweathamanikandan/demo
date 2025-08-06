
let slideIndex = 0;
const slides = document.querySelectorAll(".slide-image");

function showSlides() {
  slides.forEach((slide, i) => {
    slide.style.display = "none";
  });

  slideIndex++;
  if (slideIndex > slides.length) slideIndex = 1;
  slides[slideIndex - 1].style.display = "block";
  setTimeout(showSlides, 2000); // Change image every 3 seconds
}

document.addEventListener("DOMContentLoaded", showSlides);
// script.js
document.getElementById("backToTop").addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

  // Show button when scrolled down 300px
  const topBtn = document.getElementById("backToTop");

  window.onscroll = () => {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
      topBtn.style.display = "block";
    } else {
      topBtn.style.display = "none";
    }
  };

  // Scroll to top when clicked
  topBtn.onclick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

