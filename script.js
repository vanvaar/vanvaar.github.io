document.getElementById('year').textContent = new Date().getFullYear();

const emailToggle = document.getElementById('emailToggle');
const emailStrip = document.getElementById('emailStrip');

emailToggle.addEventListener('click', () => {
  emailStrip.classList.toggle('open');
}
);
