console.log("Script loaded");

// ========== FILTER FUNCTIONALITY WITH ACCESSIBILITY ==========
const buttons = document.querySelectorAll('nav button');
const cards = document.querySelectorAll('.video-card');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;

    // ✅ update video cards
    cards.forEach(card => {
      card.style.display = (filter === 'all' || card.dataset.category === filter) 
        ? 'block' 
        : 'none';
    });

    // ✅ update accessibility states
    buttons.forEach(btn => btn.setAttribute('aria-pressed', 'false'));
    button.setAttribute('aria-pressed', 'true');
  });
});

document.addEventListener('DOMContentLoaded', () => {
  // ========= HERO + FILTERING =========
  const buttons = document.querySelectorAll('nav button');
  const cards = document.querySelectorAll('.video-card');
  const heroSection = document.querySelector('.hero');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;

      // Show/hide hero section
      if(filter === 'all'){
        heroSection.style.display = 'block';
      } else {
        heroSection.style.display = 'none';
      }

      // Update video cards
      cards.forEach(card => {
        card.style.display = (filter === 'all' || card.dataset.category === filter) 
          ? 'block' 
          : 'none';
      });

      // Update accessibility states
      buttons.forEach(btn => btn.setAttribute('aria-pressed', 'false'));
      button.setAttribute('aria-pressed', 'true');
    });
  });
  
  const closeButtons = document.querySelectorAll('.close-btn');

  // Hide individual cards
  closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.video-card');
      if (card) card.style.display = 'none';
    });
  });

  const lightbox = document.getElementById('lightbox');
  const lightboxVideo = lightbox.querySelector('video');
  const closeBtn = document.getElementById('closeBtn');

  // Open lightbox
  cards.forEach(card => {
    const video = card.querySelector('video');
    if (video && !video.closest('#lightbox')) {
      video.addEventListener('click', () => {
        lightboxVideo.src = video.src;
        lightboxVideo.currentTime = 0;
        lightbox.classList.add('visible');
        lightboxVideo.play();
      });
    }
  });

  // Close lightbox function
  function closeLightbox() {
    lightbox.classList.remove('visible');
    lightboxVideo.pause();
    lightboxVideo.removeAttribute('src');
    lightboxVideo.load();
  }

  // Close on background click
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Close on ❌ click
  closeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    closeLightbox();
  });

  // Close on Esc key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('visible')) {
      closeLightbox();
    }
  });
});



// ========== MENU TOGGLE ==========
document.getElementById('menuToggle').addEventListener('click', () => {
  document.getElementById('navMenu').classList.toggle('active');
});

// ========== CUSTOM CURSOR ==========
const cursor = document.querySelector('.cursor');
document.addEventListener('mousemove', e => {
  cursor.style.left = `${e.clientX}px`;
  cursor.style.top = `${e.clientY}px`;
});

document.querySelectorAll('button, a, video').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.style.transform = 'scale(1.5)');
  el.addEventListener('mouseleave', () => cursor.style.transform = 'scale(1)');
});

// ========== TESTIMONIAL SLIDER ==========
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial');

setInterval(() => {
  testimonials[currentTestimonial].classList.remove('active');
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
  testimonials[currentTestimonial].classList.add('active');
}, 4000);

// ========== GSAP ANIMATIONS ==========
gsap.registerPlugin(ScrollTrigger);

gsap.from(".hero h1", {
  y: 50,
  opacity: 0,
  duration: 1,
  ease: "power2.out"
});

gsap.from(".hero-content", {
  scrollTrigger: ".hero-content",
  y: 50,
  opacity: 0,
  duration: 1.5,
  ease: "power2.out"
});

gsap.from(".testimonials", {
  scrollTrigger: ".testimonials",
  x: -100,
  opacity: 0,
  duration: 1.2
});

// ========== SCROLL FADE-IN ANIMATIONS ==========
const fadeElements = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
});

fadeElements.forEach(el => observer.observe(el));

// ========== SPLASH SCREEN ==========
window.addEventListener("load", () => {
  document.getElementById("splash").style.display = "none";
});
function doPost(e) {
  var ss = SpreadsheetApp.openByUrl("https://script.google.com/macros/s/AKfycbwAR707t_82LWX4Prz5k1WT3D_gRig9jtkqCmFGfAlkVZSMrkEbm6rnjq8qN8vFRztE/exec"); // <--- Your Google Sheet URL
  var sheet = ss.getSheetByName("Sheet1"); // Change if your sheet name is different
  var data = JSON.parse(e.postData.contents);

  // Example: if your form has name, email, message
  sheet.appendRow([data.name, data.email, data.message, new Date()]);

  return ContentService.createTextOutput(JSON.stringify({status: 'success'}))
                        .setMimeType(ContentService.MimeType.JSON);
}
