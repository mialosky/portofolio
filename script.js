// ========== FADE IN ON SCROLL EFFECT ==========
const fadeElements = document.querySelectorAll('.hero, .skills-grid, .project-grid, .funzone, #tentang, .footer, .form-section');

function checkFade() {
  fadeElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    if (rect.top < windowHeight - 100) {
      el.classList.add('visible');
    }
  });
}

// Tambah class fade-up ke elemen yang mau dianimasi
fadeElements.forEach(el => {
  el.classList.add('fade-up');
});

// Jalankan saat scroll dan saat halaman dimuat
window.addEventListener('scroll', checkFade);
window.addEventListener('load', checkFade);

// ========== SMOOTH SCROLL UNTUK NAVIGASI ==========
document.querySelectorAll('.nav-links a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ========== TYPING ANIMATION LOOP (DESKTOP ONLY) ==========
const typingElement = document.querySelector('.typing');
if (typingElement && window.innerWidth > 750) {
  const originalText = typingElement.innerText;
  let i = 0;
  typingElement.style.width = '0';
  typingElement.style.whiteSpace = 'nowrap';
  
  function typeWriter() {
    if (i < originalText.length) {
      typingElement.style.width = (i + 1) * 1.2 + 'ch';
      i++;
      setTimeout(typeWriter, 80);
    } else {
      setTimeout(() => {
        typingElement.style.width = '0';
        i = 0;
        setTimeout(typeWriter, 300);
      }, 2000);
    }
  }
  typeWriter();
}