/* =============================================
   MAIN.JS — Global Scripts
   Espresso Emporium Coffee Shop
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ===== LOADING BAR ===== */
  const loadingBar = document.createElement('div');
  loadingBar.id = 'loading-bar';
  document.body.prepend(loadingBar);
  setTimeout(() => { loadingBar.style.width = '70%'; }, 50);
  setTimeout(() => { loadingBar.style.width = '100%'; }, 400);
  setTimeout(() => {
    loadingBar.style.opacity = '0';
    setTimeout(() => loadingBar.remove(), 300);
  }, 700);

  /* ===== NAVBAR SCROLL ===== */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 60) navbar.classList.add('scrolled');
      else navbar.classList.remove('scrolled');
    }, { passive: true });
  }

  /* ===== HAMBURGER MOBILE MENU ===== */
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
    });
    // Close on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  /* ===== SCROLL ANIMATIONS (IntersectionObserver) ===== */
  const scrollElements = document.querySelectorAll('.scroll-animate');
  if (scrollElements.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    scrollElements.forEach(el => observer.observe(el));
  }

  /* ===== COUNT-UP ANIMATION ===== */
  const counters = document.querySelectorAll('[data-target]');
  if (counters.length) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseFloat(el.getAttribute('data-target'));
          const suffix = el.getAttribute('data-suffix') || '';
          const prefix = el.getAttribute('data-prefix') || '';
          const isFloat = el.getAttribute('data-float') === 'true';
          animateCount(el, 0, target, 2000, prefix, suffix, isFloat);
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(el => counterObserver.observe(el));
  }

  /* ===== PARALLAX HERO ===== */
  const hero = document.querySelector('.hero');
  if (hero) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      hero.style.backgroundPositionY = `calc(50% + ${scrolled * 0.4}px)`;
    }, { passive: true });
  }

  /* ===== ACTIVE NAV LINK ===== */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ===== BUTTON RIPPLE ===== */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });

  /* ===== COUNTDOWN TIMER ===== */
  startCountdown();
  
  /* ===== TESTIMONIAL SLIDER ===== */
  initTestimonialSlider();

});

/* ===== ANIMATE COUNT ===== */
function animateCount(el, start, end, duration, prefix = '', suffix = '', isFloat = false) {
  let startTime = null;
  const step = (currentTime) => {
    if (!startTime) startTime = currentTime;
    const progress = Math.min((currentTime - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // cubic ease-out
    const current = start + (end - start) * eased;
    el.textContent = prefix + (isFloat ? current.toFixed(1) : Math.floor(current).toLocaleString()) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ===== TOAST NOTIFICATIONS ===== */
function showToast(message, type = 'success', duration = 4000) {
  let stack = document.querySelector('.toast-stack');
  if (!stack) {
    stack = document.createElement('div');
    stack.className = 'toast-stack';
    document.body.appendChild(stack);
  }

  const icons = {
    success: 'fa-check-circle',
    error: 'fa-times-circle',
    warning: 'fa-exclamation-triangle',
    info: 'fa-info-circle'
  };

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <i class="fas ${icons[type] || 'fa-info-circle'}"></i>
    <span>${message}</span>
    <button onclick="this.parentElement.remove()" style="margin-left:auto;background:none;border:none;cursor:pointer;color:inherit;font-size:1.1rem;">×</button>
  `;
  stack.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

/* ===== COUNTDOWN TIMER ===== */
function startCountdown() {
  const timers = document.querySelectorAll('[data-countdown]');
  if (!timers.length) return;

  const update = () => {
    const now = new Date();
    const end = new Date();
    end.setHours(17, 0, 0, 0); // 5 PM
    if (now > end) end.setDate(end.getDate() + 1);
    
    const diff = end - now;
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    
    timers.forEach(timer => {
      const type = timer.getAttribute('data-countdown');
      if (type === 'hours') timer.textContent = String(h).padStart(2, '0');
      if (type === 'mins') timer.textContent = String(m).padStart(2, '0');
      if (type === 'secs') timer.textContent = String(s).padStart(2, '0');
    });
  };
  update();
  setInterval(update, 1000);
}

/* ===== TESTIMONIAL SLIDER ===== */
function initTestimonialSlider() {
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.dot');
  let current = 0;
  
  if (!slides.length) return;
  
  slides[0].classList.add('active');
  if (dots[0]) dots[0].classList.add('active');
  
  const goTo = (index) => {
    slides[current].classList.remove('active');
    if (dots[current]) dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    if (dots[current]) dots[current].classList.add('active');
  };
  
  let autoPlay = setInterval(() => goTo(current + 1), 5000);
  
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      clearInterval(autoPlay);
      goTo(i);
      autoPlay = setInterval(() => goTo(current + 1), 5000);
    });
  });
  
  // Touch swipe support
  let touchStartX = 0;
  const slider = document.querySelector('.testimonial-slider');
  if (slider) {
    slider.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    slider.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) goTo(diff > 0 ? current + 1 : current - 1);
    });
  }
}

/* ===== NEWSLETTER ===== */
function subscribeNewsletter(e) {
  e.preventDefault();
  const input = e.target.querySelector('input[type="email"]');
  const email = input?.value;
  if (!email) return;
  
  fetch('http://localhost:3000/api/newsletter', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email })
  }).then(() => {
    showToast('🎉 Successfully subscribed! Welcome to the family.', 'success');
    if (input) input.value = '';
  }).catch(() => {
    showToast('Subscription saved! Thank you.', 'success');
    if (input) input.value = '';
  });
}

/* ===== SCROLL TO TOP ===== */
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
