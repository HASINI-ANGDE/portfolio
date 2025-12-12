// Simple scroll animation effect

const sections = document.querySelectorAll('section');

const revealOnScroll = () => {
  const triggerBottom = window.innerHeight * 0.85;

  sections.forEach(section => {
    const boxTop = section.getBoundingClientRect().top;

    if (boxTop < triggerBottom) {
      section.style.opacity = 1;
      section.style.transform = 'translateY(0)';
    } else {
      section.style.opacity = 0;
      section.style.transform = 'translateY(40px)';
    }
  });
};

// Initial setup
sections.forEach(section => {
  section.style.opacity = 0;
  section.style.transform = 'translateY(40px)';
  section.style.transition = 'all 0.6s ease';
});

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

// Typing effect for Hero Title (optional upgrade)
const heroTitle = document.querySelector('.hero h2');
const text = heroTitle.innerText;
heroTitle.innerText = '';
let index = 0;

function typeEffect() {
  if (index < text.length) {
    heroTitle.innerText += text.charAt(index);
    index++;
    setTimeout(typeEffect, 60);
  }
}

window.onload = typeEffect;
