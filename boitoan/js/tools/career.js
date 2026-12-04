/* ============================================================
   tools/career.js — hồ sơ sự nghiệp theo số chủ đạo + vận 2026
   ============================================================ */
(function () {
  function pad(n) { return String(n).padStart(2, "0"); }

  function init() {
    const form = $("#career-form");
    const box = $("#career-result");
    if (!form || !box) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#c-name").value.trim();
      const dob = parseDMY($("#c-dob").value);
      const phaseId = $("#c-phase").value;
      const question = $("#c-question").value.trim();

      if (!dob) {
        showResult(box, '<p class="form-error">Ngày sinh chưa đúng. Hãy nhập theo dạng <strong>dd/mm/yyyy</strong>, ví dụ 21/03/2005.</p>');
        return;
      }

      const phase = careerPhaseOf(phaseId);
      const iso = dob.y + "-" + pad(dob.m) + "-" + pad(dob.d);
      const lifeN = window.NumCore ? NumCore.lifePathOf(dob) : 9;
      const path = careerPathOf(lifeN);
      const sign = zodiacSignOf(dob);

      const rng = Oracle.makeRng([norm(name), iso, "career", phase.id, todayISO()]);
      const roll = () => 4 + Math.floor(rng() * 6);
      const scores = { growth: roll(), money: roll(), people: roll(), balance: roll() };
      const avg = (scores.growth + scores.money + scores.people + scores.balance) / 4;
      const pool = avg >= 7.2 ? CAREER_OUTLOOK.good : avg >= 5.3 ? CAREER_OUTLOOK.mid : CAREER_OUTLOOK.care;
      const outlook = pool[Math.floor(rng() * pool.length)];
      const outlookLabel = avg >= 7.2 ? "Thuận lợi" : avg >= 5.3 ? "Ổn định" : "Cần thận trọng";

      showResult(box, `
        <div class="career-hero">
          <div class="num-orb" aria-hidden="true">${path.n}</div>
          <div class="num-main">
            <h3>${path.title}</h3>
            <p class="num-sub">Số chủ đạo ${path.n} · Cung ${sign.vi} · ${path.keywords.join(" · ")}</p>
            <div class="tag-row career-tags">
              ${path.fields.map((f) => `<span class="tag good">✦ ${f}</span>`).join("")}
            </div>
          </div>
          <span class="badge mid career-phase-badge">${phase.label}</span>
        </div>
        <p class="hex-text">${path.desc}</p>
        <div class="num-blocks">
          <div class="num-block"><h4>Thế mạnh</h4><p>${path.strengths}</p></div>
          <div class="num-block"><h4>Điểm mù</h4><p>${path.blind}</p></div>
          <div class="num-block"><h4>Phong cách làm việc</h4><p>${path.style}</p></div>
          <div class="num-block"><h4>Chuyện tiền bạc</h4><p>${path.money}</p></div>
        </div>
        <div class="daily-panel career-outlook">
          <h4>Lộ trình sự nghiệp 2026 <span class="outlook-tag">${outlookLabel}</span></h4>
          <p class="hex-text">${outlook}</p>
        </div>
        <div class="career-phase">
          <span class="career-eyebrow">✦ Giai đoạn hiện tại</span>
          <h4>${phase.label}</h4>
          <p class="hex-text">${phase.focus}</p>
          <p class="hex-text">${phase.advice}</p>
          <ol class="career-steps">
            ${phase.steps.map((s) => `<li>${s}</li>`).join("")}
          </ol>
        </div>
        <div class="career-next">
          <span class="career-eyebrow">✦ Bước tiếp theo</span>
          <p>${path.step}</p>
        </div>
        <div>
          <p class="res-sub">✦ Hanaka luận giải</p>
          <div class="typed"></div>
        </div>
      `);

      box.querySelector(".career-outlook").appendChild(meterList([
        { label: "Thăng tiến", value: scores.growth },
        { label: "Tài chính", value: scores.money },
        { label: "Quan hệ", value: scores.people },
        { label: "Cân bằng", value: scores.balance }
      ]));

      const careerCtx = {
        path: path.title,
        fields: path.fields.slice(0, 2).join(", "),
        phase: phase.label,
        outlook: outlookLabel
      };

      const sentences = Oracle.reading({
        name: name, dob: iso, topic: "career", question: question, career: careerCtx
      });
      const typed = box.querySelector(".typed");
      const typing = typeLines(typed, sentences, { speed: 10, step: 3 });
      box.addEventListener("click", () => typing.skip());

      box.appendChild(askButton({ tool: "career", name: name, dob: iso, career: careerCtx }));
      window.App.ctx = { tool: "career", name: name, dob: iso, career: careerCtx };
    });

    form.addEventListener("reset", () => {
      box.hidden = true;
      box.innerHTML = "";
    });
  }

  window.App.tools.career = { init: init };
})();
