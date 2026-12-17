document.addEventListener('DOMContentLoaded', () => {
  // Vanvaar Brand Links & Contact Config
  const vanvaarConfig = {
    email: 'mail@vanvaar.com',
    socials: {
      x: 'https://x.com/vanvaarofficial',
      facebook: 'https://facebook.com/vanvaarofficial',
      youtube: 'https://youtube.com/@vanvaar',
      telegram: 'https://t.me/vanvaar',
      instagram: 'https://instagram.com/vanvaarofficial'
    }
  };

  // 1. Mobile Menu Toggle
  const menuBtn = document.getElementById('menuBtn');
  const closeMenuBtn = document.getElementById('closeMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  const openMenu = () => {
    mobileMenu.classList.remove('-translate-y-full');
    mobileMenu.classList.add('translate-y-0');
    mobileMenu.setAttribute('aria-hidden', 'false');
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    mobileMenu.classList.remove('translate-y-0');
    mobileMenu.classList.add('-translate-y-full');
    mobileMenu.setAttribute('aria-hidden', 'true');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', openMenu);
  }

  if (closeMenuBtn) {
    closeMenuBtn.addEventListener('click', closeMenu);
  }

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // 2. Smooth Scroll for Anchor Links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // 3. Navbar Scroll Background Effect
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('bg-black/80', 'border-white/10');
        navbar.classList.remove('bg-white/[0.02]', 'border-white/5');
      } else {
        navbar.classList.remove('bg-black/80', 'border-white/10');
        navbar.classList.add('bg-white/[0.02]', 'border-white/5');
      }
    });
  }

  // 4. Contact Form Handler (opens mailto with mail@vanvaar.com and shows confirmation)
  const contactForm = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');

  if (contactForm && formMessage) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const inputs = contactForm.querySelectorAll('input, textarea');
      const name = inputs[0]?.value.trim() || '';
      const senderEmail = inputs[1]?.value.trim() || '';
      const message = inputs[2]?.value.trim() || '';

      const subject = encodeURIComponent(`New Message from ${name} - Vanvaar Website`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`);
      window.location.href = `mailto:${vanvaarConfig.email}?subject=${subject}&body=${body}`;

      formMessage.textContent = `Thank you! Your message is ready to send to ${vanvaarConfig.email}.`;
      formMessage.classList.remove('hidden');
      contactForm.reset();

      setTimeout(() => {
        formMessage.classList.add('hidden');
      }, 5000);
    });
  }
});
