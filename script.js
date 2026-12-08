(function () {
  const root = document.documentElement;
  const saved = localStorage.getItem('fastsend_theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initial = saved || (prefersDark ? 'dark' : 'light');
  root.setAttribute('data-theme', initial);

  const toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) {
    const syncLabel = () => {
      const isDark = root.getAttribute('data-theme') === 'dark';
      toggleBtn.textContent = isDark ? 'Light Mode' : 'Dark Mode';
    };
    syncLabel();
    toggleBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('fastsend_theme', next);
      syncLabel();
    });
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
})();
