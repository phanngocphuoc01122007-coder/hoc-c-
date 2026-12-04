/* ============================================================
   tools/numerology.js — số chủ đạo từ ngày sinh + số từ họ tên
   ============================================================ */
(function () {
  function reduceNum(n) {
    while (n > 9 && n !== 11 && n !== 22 && n !== 33) {
      n = String(n).split("").reduce((sum, ch) => sum + (+ch), 0);
    }
    return n;
  }

  function lifePathOf(dob) {
    const digits = String(dob.d) + String(dob.m) + String(dob.y);
    return reduceNum(digits.split("").reduce((sum, ch) => sum + (+ch), 0));
  }

  function nameNumberOf(fullName) {
    const letters = norm(fullName).replace(/[^a-z]/g, "");
    let sum = 0;
    for (let i = 0; i < letters.length; i++) {
      sum += ((letters.charCodeAt(i) - 97) % 9) + 1; // A=1 … I=9, J=1 …
    }
    return reduceNum(sum);
  }

  function entryOf(n) {
    return NUMEROLOGY.find((item) => item.n === n) ||
      NUMEROLOGY.find((item) => item.n === 9);
  }

  window.NumCore = { reduceNum, lifePathOf, nameNumberOf, entryOf };

  function init() {
    const form = $("#num-form");
    const box = $("#num-result");
    if (!form || !box) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#n-name").value.trim();
      const dob = parseDMY($("#n-dob").value);
      if (!name) {
        showResult(box, '<p class="form-error">Hãy nhập họ tên của bạn để tính con số từ tên.</p>');
        return;
      }
      if (!dob) {
        showResult(box, '<p class="form-error">Ngày sinh chưa đúng. Hãy nhập theo dạng <strong>dd/mm/yyyy</strong>.</p>');
        return;
      }

      const lifeN = lifePathOf(dob);
      const nameN = nameNumberOf(name);
      const life = entryOf(lifeN);
      const byName = entryOf(nameN);
      const iso = dob.y + "-" + String(dob.m).padStart(2, "0") + "-" + String(dob.d).padStart(2, "0");

      showResult(box, `
        <div class="num-hero">
          <div class="num-orb" aria-hidden="true">${life.n}</div>
          <div class="num-main">
            <h3>${life.title}</h3>
            <p class="num-sub">Số chủ đạo từ ngày sinh · ${life.keywords.join(" · ")}</p>
          </div>
        </div>
        <p class="hex-text">${life.desc}</p>
        <div class="num-blocks">
          <div class="num-block"><h4>Điểm mạnh</h4><p>${life.manh}</p></div>
          <div class="num-block"><h4>Thử thách</h4><p>${life.thach}</p></div>
          <div class="num-block"><h4>Sự nghiệp</h4><p>${life.suNghiep}</p></div>
          <div class="num-block"><h4>Tình yêu</h4><p>${life.tinhYeu}</p></div>
        </div>
        <div class="num-hero">
          <div class="num-orb small" aria-hidden="true">${byName.n}</div>
          <div class="num-main">
            <h3 style="font-size:1.35rem">Số từ họ tên: ${byName.title}</h3>
            <p class="num-sub">${byName.desc}</p>
          </div>
        </div>
        <p class="res-note"><strong>Lời khuyên:</strong> ${life.loiKhuyen}</p>
      `);

      box.appendChild(askButton({
        tool: "numerology", name: name, dob: iso,
        number: { n: life.n, title: life.title, manh: life.manh, loiKhuyen: life.loiKhuyen }
      }));
      window.App.ctx = { tool: "numerology", name: name, dob: iso };
    });

    form.addEventListener("reset", () => {
      box.hidden = true;
      box.innerHTML = "";
    });
  }

  window.App.tools.numerology = { init: init };
})();
