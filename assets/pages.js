function updateSize(val) {
  document.documentElement.style.setProperty('--ar-size', val + 'px');
  const el = document.getElementById('sizeVal');
  if (el) el.textContent = val + 'px';
}
function toggleTheme() {
  const isDark = document.body.getAttribute('data-theme') === 'dark';
  document.body.setAttribute('data-theme', isDark ? 'light' : 'dark');
  const btn = document.getElementById('themeBtn');
  if (btn) btn.textContent = isDark ? 'Dark Mode' : 'Light Mode';
}
function toggleWbw(btn) {
  const container = document.getElementById('mushafContainer');
  if (!container) return;
  const hidden = container.classList.toggle('wbw-hidden');
  btn.textContent = hidden ? 'Word-by-Word Breakdown: OFF' : 'Word-by-Word Breakdown: ON';
  btn.classList.toggle('active', !hidden);
}
function toggleMalay(btn) {
  const container = document.getElementById('mushafContainer');
  if (!container) return;
  const showMs = container.classList.toggle('show-malay');
  btn.textContent = showMs ? 'Malay Translation: ON' : 'Malay Translation: OFF';
  btn.classList.toggle('active', showMs);
}
