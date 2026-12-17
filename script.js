document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle (Click + Touch safe)
  const menuBtn = document.getElementById('menuBtn');
  const closeMenuBtn = document.getElementById('closeMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  const openMenu = () => {
    if (!mobileMenu || !menuBtn) return;
    mobileMenu.classList.remove('closed');
    mobileMenu.classList.add('open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    if (!mobileMenu || !menuBtn) return;
    mobileMenu.classList.remove('open');
    mobileMenu.classList.add('closed');
    mobileMenu.setAttribute('aria-hidden', 'true');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  if (menuBtn) {
    menuBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const isOpen = mobileMenu && mobileMenu.classList.contains('open');
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  if (closeMenuBtn) {
    closeMenuBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      closeMenu();
    });
  }

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

  // 2. Smart Image Fallback (Agar image file repo mein na mile ya network slow ho to clean placeholder dikhe)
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

  // 3. Modal Windows (About Vanvaar & Copyright)
  const openModalButtons = document.querySelectorAll('[data-open-modal]');
  const closeModalButtons = document.querySelectorAll('[data-close-modal]');
  const modals = document.querySelectorAll('.modal-overlay');

  const openModal = (modalId) => {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = (modalId) => {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  };

  openModalButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = btn.getAttribute('data-open-modal');
      closeMenu();
      openModal(targetId);
    });
  });

  closeModalButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-close-modal');
      closeModal(targetId);
    });
  });

  modals.forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal(modal.id);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMenu();
      modals.forEach(modal => {
        if (!modal.classList.contains('hidden')) {
          closeModal(modal.id);
        }
      });
    }
  });

  // 4. Smooth Scroll for Anchor Links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        closeMenu();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // 5. Navbar Scroll Background Effect
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        navbar.classList.add('bg-black/90');
        navbar.classList.remove('bg-black/70');
      } else {
        navbar.classList.remove('bg-black/90');
        navbar.classList.add('bg-black/70');
      }
    }, { passive: true });
  }

  // 6. Contact Form AJAX Submission directly to mail@vanvaar.com via FormSubmit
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
