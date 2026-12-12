(() => {
  const links = document.querySelectorAll('.station-nav a[href^="#"]');
  function markCurrentSection() {
    const current = [...links].find(link => link.hash === location.hash) || links[0];
    for (const link of links) {
      if (link === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  window.addEventListener('hashchange', markCurrentSection);
  markCurrentSection();
})();
