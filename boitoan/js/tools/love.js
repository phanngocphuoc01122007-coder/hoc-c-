/* ============================================================
   tools/love.js — độ hợp tình duyên giữa hai người
   ============================================================ */
(function () {
  function init() {
    const form = $("#love-form");
    const box = $("#love-result");
    if (!form || !box) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const n1 = $("#l-name1").value.trim();
      const n2 = $("#l-name2").value.trim();
      const d1 = parseDMY($("#l-dob1").value);
      const d2 = parseDMY($("#l-dob2").value);

      if (!d1 || !d2) {
        showResult(box, '<p class="form-error">Có ngày sinh chưa đúng. Hãy nhập cả hai theo dạng <strong>dd/mm/yyyy</strong>.</p>');
        return;
      }

      const a = zodiacSignOf(d1);
      const b = zodiacSignOf(d2);
      const iso1 = d1.y + "-" + String(d1.m).padStart(2, "0") + "-" + String(d1.d).padStart(2, "0");
      const iso2 = d2.y + "-" + String(d2.m).padStart(2, "0") + "-" + String(d2.d).padStart(2, "0");

      const rng = Oracle.makeRng([norm(n1), iso1, norm(n2), iso2, "love"]);
      const jitter = Math.round(rng() * 6) - 3;
      const score = clamp(loveScore(a, b) + jitter, 25, 98);
      const tier = loveTier(score);

      showResult(box, `
        <div class="love-head">
          <div class="love-pair">
            <div class="sign-chip">
              <span class="g" aria-hidden="true">${a.glyph}</span>
              <div><b>${escapeHTML(n1 || "Bạn")} — ${a.vi}</b><span>${d1.d}/${d1.m}/${d1.y} · Nguyên tố ${a.element}</span></div>
            </div>
            <div class="sign-chip">
              <span class="g" aria-hidden="true">${b.glyph}</span>
              <div><b>${escapeHTML(n2 || "Người ấy")} — ${b.vi}</b><span>${d2.d}/${d2.m}/${d2.y} · Nguyên tố ${b.element}</span></div>
            </div>
          </div>
          <div class="love-score" style="--pct:${score}">
            <div class="love-score-inner">
              <strong>${score}%</strong>
              <small>HÒA HỢP</small>
            </div>
          </div>
        </div>
        <div>
          <h3 class="love-tier">${tier.title}</h3>
          <p class="hex-text" style="margin-top:8px">${tier.text}</p>
        </div>
        <div class="info-grid" style="grid-template-columns:repeat(2,1fr)">
          <div class="info-block"><h4>Điểm mạnh của cặp đôi</h4><p>${a.vi} mang nguyên tố ${a.element} với ${a.manh.slice(0, 2).join(" và ").toLowerCase()}; ${b.vi} mang ${b.element} với ${b.manh.slice(0, 2).join(" và ").toLowerCase()}.</p></div>
          <div class="info-block"><h4>Lời khuyên</h4><p>${tier.advice}</p></div>
        </div>
        <p class="res-note">Điểm được tính từ góc hợp giữa hai cung và tương quan ngũ hành, chỉ mang tính tham khảo.</p>
      `);

      box.appendChild(askButton({
        tool: "love", name: n1 || "bạn",
        love: { score: score, tier: tier.title, a: a.vi, b: b.vi }
      }));
      window.App.ctx = { tool: "love", name: n1 || "bạn" };
    });

    form.addEventListener("reset", () => {
      box.hidden = true;
      box.innerHTML = "";
    });
  }

  window.App.tools.love = { init: init };
})();
