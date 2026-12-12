// Opens and closes the menu on mobile
const btn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
btn.addEventListener('click', () => nav.classList.toggle('open'));
