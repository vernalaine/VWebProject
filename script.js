// Dark mode, remembered on this device
const themeButton = document.getElementById('theme');
function setDark(on) {
  document.body.classList.toggle('dark', on);
  themeButton.textContent = on ? 'Light mode' : 'Dark mode';
}
let saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) {}
setDark(saved === 'dark');
themeButton.addEventListener('click', () => {
  const on = !document.body.classList.contains('dark');
  setDark(on);
  try { localStorage.setItem('theme', on ? 'dark' : 'light'); } catch (e) {}
});

// Highlight the current section in the menu, and show the back-to-top button
const links = document.querySelectorAll('nav a');
const topButton = document.getElementById('to-top');
function onScroll() {
  let current = '';
  links.forEach(link => {
    const section = document.querySelector(link.getAttribute('href'));
    if (section.getBoundingClientRect().top <= 120) current = link.getAttribute('href');
  });
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = '#contact';
  links.forEach(link => link.classList.toggle('active', link.getAttribute('href') === current));
  topButton.hidden = window.scrollY < 500;
}
window.addEventListener('scroll', onScroll);
topButton.addEventListener('click', () => window.scrollTo({ top: 0 }));
onScroll();
