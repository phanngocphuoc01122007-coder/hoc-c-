/* ============================================================
   tools/zodiac.js — nhập ngày sinh → cung + vận may hôm nay
   ============================================================ */
(function () {
  function pad(n) { return String(n).padStart(2, "0"); }
  function range(sign) {
    return pad(sign.start[1]) + "/" + pad(sign.start[0]) + " – " + pad(sign.end[1]) + "/" + pad(sign.end[0]);
  }

  function init() {
    const form = $("#zodiac-form");
    const box = $("#zodiac-result");
    if (!form || !box) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#z-name").value.trim();
      const dob = parseDMY($("#z-dob").value);
      if (!dob) {
        showResult(box, '<p class="form-error">Ngày sinh chưa đúng. Hãy nhập theo dạng <strong>dd/mm/yyyy</strong>, ví dụ 21/03/2005.</p>');
        return;
      }

      const sign = zodiacSignOf(dob);
      const iso = dob.y + "-" + pad(dob.m) + "-" + pad(dob.d);
      const daily = Oracle.daily({ name: name, dob: iso });

      showResult(box, `
        <div class="sign-head">
          <div class="sign-glyph" aria-hidden="true">${sign.glyph}</div>
          <div>
            <h3>${sign.vi} <span class="muted" style="font-size:.85rem;font-family:var(--font-body);font-weight:300">${sign.en}</span></h3>
            <p class="sign-meta">${range(sign)} · Nguyên tố ${sign.element} · Cai quản: ${sign.ruler}</p>
          </div>
        </div>
        <p class="hex-text">${sign.desc}</p>
        <div class="info-grid">
          <div class="info-block"><h4>Điểm mạnh</h4><p>${sign.manh.join(" · ")}</p></div>
          <div class="info-block"><h4>Tình yêu</h4><p>${sign.love}</p></div>
          <div class="info-block"><h4>Sự nghiệp</h4><p>${sign.career}</p></div>
        </div>
        <div class="tag-row">
          ${sign.manh.map((t) => `<span class="tag good">✦ ${t}</span>`).join("")}
          ${sign.yeu.map((t) => `<span class="tag warn">${t}</span>`).join("")}
        </div>
        <div class="luck-row">
          <div class="luck-item">Màu may mắn<b>${sign.colors.join(", ")}</b></div>
          <div class="luck-item">Đá hộ mệnh<b>${sign.stone}</b></div>
          <div class="luck-item">Con số<b>${sign.nums.join(" · ")}</b></div>
        </div>
        <div class="daily-panel">
          <h4>Vận may hôm nay${name ? " của " + escapeHTML(name) : ""}</h4>
          <div class="luck-row">
            <div class="luck-item">Điểm tổng<b>${daily.score}/10</b></div>
            <div class="luck-item">Số may mắn<b>${daily.luckyNumber}</b></div>
            <div class="luck-item">Màu may mắn<b>${daily.luckyColor}</b></div>
          </div>
        </div>
        <p class="res-note">Giờ tốt trong ngày: <strong>${daily.luckyHour}</strong> · ${daily.message}</p>
      `);

      const panel = box.querySelector(".daily-panel");
      panel.appendChild(meterList([
        { label: "Tình cảm", value: daily.love },
        { label: "Sự nghiệp", value: daily.career },
        { label: "Tài lộc", value: daily.money },
        { label: "Sức khỏe", value: daily.health }
      ]));

      box.appendChild(askButton({
        tool: "zodiac", name: name, dob: iso,
        zodiac: { sign: sign.vi, element: sign.element }
      }));
      window.App.ctx = { tool: "zodiac", name: name, dob: iso, zodiac: { sign: sign.vi, element: sign.element } };
    });

    form.addEventListener("reset", () => {
      box.hidden = true;
      box.innerHTML = "";
    });
  }

  window.App.tools.zodiac = { init: init };
})();
