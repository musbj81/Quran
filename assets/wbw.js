function updateSize(val) {
    document.documentElement.style.setProperty('--ar-size', val + 'px');
    document.getElementById('sizeVal').textContent = val + 'px';
  }
  function toggleTheme() {
    const isDark = document.body.getAttribute('data-theme') === 'dark';
    document.body.setAttribute('data-theme', isDark ? 'light' : 'dark');
    document.getElementById('themeBtn').textContent = isDark ? 'Dark Mode' : 'Light Mode';
  }
  function filterCategory(group, btn) {
    document.querySelectorAll('.filter-group .btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('#formsTableBody tr, .chip, .form-section').forEach(el => {
      if (group === 'all' || el.dataset.group === group) {
        el.classList.remove('hidden');
      } else {
        el.classList.add('hidden');
      }
    });
  }
  function jumpToForm(id) {
    const target = document.getElementById(id);
    if (target) {
      target.classList.remove('hidden');
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
