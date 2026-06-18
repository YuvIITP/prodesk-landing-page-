// ── HAMBURGER MENU ──
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// ── DARK / LIGHT MODE TOGGLE ──
// Step 1: Add a toggle button in your navbar HTML with id="themeToggle"
// Step 2: Write the logic here:

const themeToggle = document.getElementById('themeToggle');

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark'); // toggles a CSS class on <body>
});

// Then in style.css, add:
// body.dark { background: #fff; color: #000; }   ← light mode overridesS