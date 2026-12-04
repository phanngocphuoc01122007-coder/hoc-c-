/* ============================================================
   tools/conGiap.js — năm sinh → con giáp + vận hạn Bính Ngọ 2026
   ============================================================ */
(function () {
  function init() {
    const form = $("#giap-form");
    const box = $("#giap-result");
    if (!form || !box) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#g-name").value.trim();
      const raw = $("#g-year").value.trim();
      const year = Number(raw);

      if (!/^\d{4}$/.test(raw) || year < 1900 || year > 2100) {
        showResult(box, '<p class="form-error">Năm sinh chưa đúng. Hãy nhập bốn chữ số trong khoảng 1900 – 2100.</p>');
        return;
      }

      const animal = animalOfYear(year);
      const canChi = canChiOfYear(year);
      const f = animal.f2026;

      showResult(box, `
        <div class="giap-head">
          <div class="giap-glyph" aria-hidden="true">${animal.glyph}</div>
          <div>
            <h3>${animal.con} — tuổi ${animal.vi}<span class="year-badge">${canChi}</span></h3>
            <p class="giap-meta">Sinh năm ${year} · Địa chi ${animal.glyph} · ${animal.traits.join(" · ")}</p>
          </div>
        </div>
        <div class="info-grid">
          <div class="info-block"><h4>Tính cách</h4><p>${animal.traits.join(", ")}.</p></div>
          <div class="info-block"><h4>Điểm mạnh</h4><p>${animal.manh}</p></div>
          <div class="info-block"><h4>Cần chú ý</h4><p>${animal.yeu}</p></div>
        </div>
        <div class="tag-row">
          ${animal.hop.map((t) => `<span class="tag good">Hợp: ${t}</span>`).join("")}
          ${animal.ky.map((t) => `<span class="tag warn">Kỵ: ${t}</span>`).join("")}
        </div>
        <div class="luck-row">
          <div class="luck-item">Màu hợp<b>${animal.colors.join(", ")}</b></div>
          <div class="luck-item">Con số may mắn<b>${animal.nums.join(" · ")}</b></div>
          <div class="luck-item">Tuổi hợp<b>${animal.hop.join(", ")}</b></div>
        </div>
        <div class="daily-panel">
          <h4>Vận hạn năm Bính Ngọ 2026${name ? " của " + escapeHTML(name) : ""}</h4>
          <p class="hex-text">${f.text}</p>
        </div>
        <p class="res-note">${year === 2026 ? "Bạn đang ở đúng năm bản mệnh trong lá số này — hãy đọc kỹ phần thận trọng." : "Vận hạn được xem theo tuổi con giáp của bạn trong năm 2026."}</p>
      `);

      box.querySelector(".daily-panel").appendChild(meterList([
        { label: "Tổng quan", value: f.tong },
        { label: "Tình cảm", value: f.tinh },
        { label: "Sự nghiệp", value: f.suNghiep },
        { label: "Tiền bạc", value: f.tien }
      ]));

      box.appendChild(askButton({ tool: "congiap", name: name }));
      window.App.ctx = { tool: "congiap", name: name };
    });

    form.addEventListener("reset", () => {
      box.hidden = true;
      box.innerHTML = "";
    });
  }

  window.App.tools.congiap = { init: init };
})();
