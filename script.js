const scrollIndicator = document.getElementById('scroll-indicator');

scrollIndicator.addEventListener('click', () => {
  window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
});

function checkScroll() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const nearBottom = window.scrollY >= scrollable - 40;

  if (scrollable > 60 && !nearBottom) {
    scrollIndicator.classList.add('visible');
  } else {
    scrollIndicator.classList.remove('visible');
  }
}

function showPage(id) {
  window.scrollTo({ top: 0, behavior: 'instant' });
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-links button').forEach(b => b.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.getElementById('nav-' + id).classList.add('active');
  setTimeout(checkScroll, 50);
}

window.addEventListener('scroll', checkScroll);
window.addEventListener('resize', checkScroll);
setTimeout(checkScroll, 50);