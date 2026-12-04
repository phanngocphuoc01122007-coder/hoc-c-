/* ============================================================
   tools/iching.js — gieo 3 đồng xu × 6 lần → quẻ Kinh Dịch
   ============================================================ */
(function () {
  const TRIGRAM_BY_BITS = {
    "111": "Qian", "110": "Dui", "101": "Li", "100": "Zhen",
    "011": "Xun", "010": "Kan", "001": "Gen", "000": "Kun"
  };
  const TRIGRAM_ORDER = ["Qian", "Dui", "Li", "Zhen", "Xun", "Kan", "Gen", "Kun"];

  /* hàng = thượng quái, cột = hạ quái; giá trị = số quẻ Văn Vương */
  const KING_WEN = [
    [1, 10, 13, 25, 44, 6, 33, 12],
    [43, 58, 49, 17, 28, 47, 31, 45],
    [14, 38, 30, 21, 50, 64, 56, 35],
    [34, 54, 55, 51, 32, 40, 62, 16],
    [9, 61, 37, 42, 57, 59, 53, 20],
    [5, 60, 63, 3, 48, 29, 39, 8],
    [26, 41, 22, 27, 18, 4, 52, 23],
    [11, 19, 36, 24, 46, 7, 15, 2]
  ];

  function tossLine() {
    let sum = 0;
    for (let i = 0; i < 3; i++) sum += Math.random() < 0.5 ? 3 : 2;
    return sum; // 6 âm động, 7 dương, 8 âm, 9 dương động
  }

  function kingWenOf(bits) {
    const lower = TRIGRAM_BY_BITS[bits.slice(0, 3).join("")];
    const upper = TRIGRAM_BY_BITS[bits.slice(3, 6).join("")];
    const row = TRIGRAM_ORDER.indexOf(upper);
    const col = TRIGRAM_ORDER.indexOf(lower);
    return KING_WEN[row][col];
  }

  function init() {
    const form = $("#iching-form");
    const box = $("#iching-result");
    const stage = $("#iching-lines");
    if (!form || !box || !stage) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const question = $("#iching-question").value.trim();

      const values = [];
      for (let i = 0; i < 6; i++) values.push(tossLine()); // từ dưới lên
      const bits = values.map((v) => (v === 7 || v === 9 ? 1 : 0));
      const number = kingWenOf(bits);
      const hex = HEXAGRAMS.find((item) => item.n === number);

      stage.innerHTML = "";
      stage.hidden = false;
      for (let i = 5; i >= 0; i--) { // hiển thị trên cùng trước
        const yang = bits[i] === 1;
        const moving = values[i] === 6 || values[i] === 9;
        const line = el("div", "line " + (yang ? "yang" : "yin"));
        line.appendChild(el("span", "bar"));
        if (!yang) line.appendChild(el("span", "bar"));
        if (moving) {
          const mark = el("span", "marker", values[i] === 9 ? "○" : "×");
          mark.title = values[i] === 9 ? "Hào dương động" : "Hào âm động";
          line.appendChild(mark);
        }
        stage.appendChild(line);
      }

      const movingIdx = [];
      values.forEach((v, i) => {
        if (v === 6 || v === 9) movingIdx.push("hào " + (i + 1) + (v === 9 ? " (dương động)" : " (âm động)"));
      });

      const labels = { good: "Cát — thuận lợi", mid: "Bình — cân bằng", care: "Cẩn trọng" };

      showResult(box, `
        ${question ? `<p class="res-sub">Câu hỏi: “${escapeHTML(question)}”</p>` : ""}
        <div class="hex-head">
          <div class="hex-glyph" aria-hidden="true">${hexagramGlyph(hex.n)}</div>
          <div>
            <h3 class="hex-title">${hex.vi}</h3>
            <div class="hex-han">Quẻ ${hex.n} · ${hex.han}</div>
            <span class="badge ${hex.level}">${labels[hex.level]}</span>
          </div>
        </div>
        <p class="hex-text">${hex.text}</p>
        <p class="res-note"><strong>Lời khuyên:</strong> ${hex.advice}</p>
        <p class="res-note">Hào động: ${movingIdx.length ? movingIdx.join(", ") : "không có — quẻ tĩnh, hãy đọc toàn quẻ"}.</p>
        <p class="res-note">Sáu lần gieo (từ dưới lên): ${values.join(" · ")} — 6/8 là âm, 7/9 là dương.</p>
      `);

      box.appendChild(askButton({
        tool: "iching",
        hexagram: { vi: hex.vi, text: hex.text }
      }));
      window.App.ctx = { tool: "iching" };
    });
  }

  window.App.tools.iching = { init: init };
})();
