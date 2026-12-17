// Global Menu & Modal Helpers (Instant response on click/tap)
function openVanvaarMenu() {
  const mobileMenu = document.getElementById('mobileMenu');
  const menuBtn = document.getElementById('menuBtn');
  if (!mobileMenu) return;
  mobileMenu.setAttribute('data-open', 'true');
  mobileMenu.setAttribute('aria-hidden', 'false');
  if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeVanvaarMenu() {
  const mobileMenu = document.getElementById('mobileMenu');
  const menuBtn = document.getElementById('menuBtn');
  if (!mobileMenu) return;
  mobileMenu.setAttribute('data-open', 'false');
  mobileMenu.setAttribute('aria-hidden', 'true');
  if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

function toggleVanvaarMenu() {
  const mobileMenu = document.getElementById('mobileMenu');
  if (!mobileMenu) return;
  const isOpen = mobileMenu.getAttribute('data-open') === 'true';
  if (isOpen) {
    closeVanvaarMenu();
  } else {
    openVanvaarMenu();
  }
}

function openVanvaarModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeVanvaarModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.add('hidden');
  const mobileMenu = document.getElementById('mobileMenu');
  if (!mobileMenu || mobileMenu.getAttribute('data-open') !== 'true') {
    document.body.style.overflow = '';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // Low-data / Save-Data respect for Hero Video
  const heroVideo = document.getElementById('heroVideo');
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (heroVideo && connection && connection.saveData) {
    heroVideo.removeAttribute('autoplay');
    heroVideo.pause();
  }

  // Image fallback if any photo fails to load
  const makeFallbackDataUri = (label) => {
    const safeLabel = encodeURIComponent(label || 'Vanvaar');
    return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%25" stop-color="%23181818"/><stop offset="100%25" stop-color="%23261220"/></linearGradient></defs><rect width="800" height="450" fill="url(%23g)"/><text x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill="%23a3a3a3" font-family="sans-serif" font-size="22">${safeLabel}</text></svg>`;
  };

  document.querySelectorAll('img.site-photo').forEach(img => {
    img.addEventListener('error', function handleImgError() {
      if (this.dataset.fallbackApplied === 'true') return;
      this.dataset.fallbackApplied = 'true';
      this.src = makeFallbackDataUri(this.alt || 'Vanvaar');
    });
  });

  // Close modal on backdrop click
  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeVanvaarModal(modal.id);
      }
    });
  });

  // Escape key closes menu & modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeVanvaarMenu();
      document.querySelectorAll('.modal-overlay').forEach(modal => {
        if (!modal.classList.contains('hidden')) {
          closeVanvaarModal(modal.id);
        }
      });
    }
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        closeVanvaarMenu();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Navbar scroll effect
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        navbar.classList.add('bg-black/95');
        navbar.classList.remove('bg-black/75');
      } else {
        navbar.classList.remove('bg-black/95');
        navbar.classList.add('bg-black/75');
      }
    }, { passive: true });
  }

  // Contact form AJAX submission to mail@vanvaar.com via FormSubmit
  const contactForm = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');
  const submitBtn = document.getElementById('submitBtn');

  if (contactForm && formMessage && submitBtn) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const originalBtnText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
      formMessage.classList.add('hidden');

      try {
        const formData = new FormData(contactForm);
        const response = await fetch('https://formsubmit.co/ajax/mail@vanvaar.com', {
          method: 'POST',
          headers: {
            'Accept': 'application/json'
          },
          body: formData
        });

        if (response.ok) {
          formMessage.textContent = 'Thank you! Your message has been sent directly to mail@vanvaar.com.';
          formMessage.className = 'text-sm text-accent2 mt-2';
          contactForm.reset();
        } else {
          throw new Error('Submission failed');
        }
      } catch (error) {
        formMessage.textContent = 'Could not send message right now. Please try emailing mail@vanvaar.com directly.';
        formMessage.className = 'text-sm text-pink-400 mt-2';
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
        formMessage.classList.remove('hidden');

        setTimeout(() => {
          formMessage.classList.add('hidden');
        }, 6000);
      }
    });
  }
});
      
