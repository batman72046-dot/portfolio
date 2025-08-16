// Animated Typewriter Effect
const typeTexts = ["Hi, I'm UDAY KUMAR.","Welcome to my Space-themed Portfolio!"];
let charIndex = 0, twCurrent = 0;

function typeWriter() {
  const twElem = document.querySelector('.typewriter');
  if(charIndex < typeTexts[twCurrent].length){
    twElem.textContent += typeTexts[twCurrent].charAt(charIndex);
    charIndex++;
    setTimeout(typeWriter, 90);
  }
}
window.addEventListener('DOMContentLoaded', ()=>{ typeWriter(); });

// Demo contact form message
function demoMessage(e){
  e.preventDefault();
  document.getElementById('demo-message').textContent =
    "Thank you for your message. I'll reach out to you soon! (demo form)";
  return false;
}

// Certificates click effect (zoom/flip)
document.querySelectorAll('.certificate-card').forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('active-flip');
    if (card.classList.contains('active-flip')) {
      card.style.transform = "scale(1.18) rotateY(180deg)";
      setTimeout(() => { card.style.transform = ""; card.classList.remove('active-flip'); }, 900);
    }
  });
});

// Smooth scroll nav
document.querySelectorAll('nav .nav-right a').forEach(link => {
  link.addEventListener('click', function(e){
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target.scrollIntoView({behavior: "smooth"});
  });
});

// Fade-in animations for all glass-section
document.querySelectorAll('.glass-section').forEach((sec,i)=> {
  sec.style.opacity = "0";
  setTimeout(()=>{ sec.style.opacity = "1";}, 400 + i*350);
});

// Hamburger toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});
