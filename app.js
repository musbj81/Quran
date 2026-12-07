/* Shared UI & Rendering Script for Qur'anic WBW Study Library */
(function () {
  function syncThemeLabel() {
    const themeBtn = document.getElementById("themeToggle");
    if (!themeBtn) return;
    themeBtn.textContent = document.body.classList.contains("dark") ? "Light Mode" : "Dark Mode";
  }

  function applySavedTheme() {
    try {
      if (localStorage.getItem("wbw_theme") === "dark") {
        document.body.classList.add("dark");
      }
    } catch (e) {}
    syncThemeLabel();
  }

  function toggleTheme() {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    try {
      localStorage.setItem("wbw_theme", isDark ? "dark" : "light");
    } catch (e) {}
    syncThemeLabel();
  }

  document.addEventListener("click", (event) => {
    const btn = event.target.closest("#themeToggle");
    if (btn) {
      event.preventDefault();
      toggleTheme();
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applySavedTheme);
  } else {
    applySavedTheme();
  }

  function initSlider() {
    const fontSlider = document.getElementById("fontSlider");
    const fontVal = document.getElementById("fontVal");
    if (fontSlider) {
      fontSlider.addEventListener("input", (e) => {
        const px = e.target.value + "px";
        if (fontVal) fontVal.textContent = px;
        document.documentElement.style.setProperty("--arabic-size", px);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSlider);
  } else {
    initSlider();
  }

  window.renderRootForms = function (formsData, filter = "all") {
    const tableBody = document.getElementById("tableBody");
    const cardsContainer = document.getElementById("cardsContainer");
    const chipsWrap = document.getElementById("chipsWrap");
    if (!tableBody || !cardsContainer || !chipsWrap) return;

    tableBody.innerHTML = "";
    cardsContainer.innerHTML = "";
    chipsWrap.innerHTML = '<span class="chips-label">Quick Jump:</span>';

    formsData.forEach((item) => {
      if (filter !== "all" && item.type !== filter) return;

      const chip = document.createElement("a");
      chip.href = `#${item.id}`;
      chip.className = "chip";
      chip.innerHTML = `<span class="ar">${item.arabic}</span><span class="cnt">${item.count.toLocaleString()}</span>`;
      chipsWrap.appendChild(chip);

      const tr = document.createElement("tr");
      tr.onclick = () => {
        const el = document.getElementById(item.id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      };
      const badgeClass = item.type === "noun" ? "badge-noun" : "badge-verb";
      tr.innerHTML = `
        <td class="ar ar-cell">${item.arabic}</td>
        <td><strong>${item.translit}</strong></td>
        <td><span class="badge ${badgeClass}">${item.category}</span></td>
        <td>${item.gloss}</td>
        <td class="freq-cell">${item.count.toLocaleString()}</td>
      `;
      tableBody.appendChild(tr);

      const card = document.createElement("section");
      card.className = "form-card";
      card.id = item.id;
      const examplesHtml = item.examples.map((ex) => `
        <div class="example-box">
          <div class="example-ar ar">${ex.ar}</div>
          <div>
            <div class="example-ref">${ex.ref}</div>
            <div class="example-en">${ex.en}</div>
          </div>
        </div>
      `).join("");
      card.innerHTML = `
        <div class="form-card-header">
          <div class="form-card-title">
            <span class="ar">${item.arabic}</span>
            <div class="form-card-meta">
              <span class="translit">${item.translit} — <span class="badge ${badgeClass}">${item.category}</span></span>
              <span class="gloss">${item.gloss}</span>
            </div>
          </div>
          <span class="count-pill">${item.count.toLocaleString()} occurrence${item.count > 1 ? "s" : ""}</span>
        </div>
        <div class="examples-grid">${examplesHtml}</div>
      `;
      cardsContainer.appendChild(card);
    });
  };

  window.renderAyatList = function (ayatArr, containerEl) {
    if (!containerEl) return;
    containerEl.innerHTML = "";
    ayatArr.forEach((a) => {
      const row = document.createElement("div");
      row.className = "ayah-row";
      const wordsHtml = a.words.map((w) => {
        const inner = `
          <span class="w-ar ar">${w.ar}</span>
          <span class="w-en">${w.en}</span>
          <span class="w-my">${w.my}</span>
          <span class="w-sub">${w.sub}</span>
        `;
        if (w.href) {
          return `<a href="${w.href}" class="w-link" title="Open ${w.href}">${inner}</a>`;
        }
        return `<span class="w-particle">${inner}</span>`;
      }).join("");
      const vNum = a.num.split(":")[1] || a.num;
      row.innerHTML = `
        <div class="ayah-meta-top">
          <span class="ayah-badge">Ayah ${a.num}</span>
          <span class="ayah-en">${a.en}</span>
        </div>
        <div class="ayah-words">
          ${wordsHtml}
          <span class="ayah-end ar">﴿${vNum}﴾</span>
        </div>
      `;
      containerEl.appendChild(row);
    });
  };
})();
