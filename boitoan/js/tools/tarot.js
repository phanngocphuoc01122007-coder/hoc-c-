/* ============================================================
   tools/tarot.js — rút 3 lá: Quá khứ · Hiện tại · Tương lai
   ============================================================ */
(function () {
  const POSITIONS = ["Quá khứ", "Hiện tại", "Tương lai"];
  let drawCount = 0;

  function pickThree(rng) {
    const idx = TAROT.map((_, i) => i);
    for (let i = idx.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = idx[i]; idx[i] = idx[j]; idx[j] = tmp;
    }
    return idx.slice(0, 3);
  }

  function init() {
    const form = $("#tarot-form");
    const stage = $("#tarot-cards");
    const result = $("#tarot-result");
    if (!form || !stage || !result) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#tarot-name").value.trim();
      const question = $("#tarot-question").value.trim();

      const rng = Oracle.makeRng([norm(name), todayISO(), norm(question), "tarot", String(drawCount++)]);
      const ids = pickThree(rng);
      const draws = ids.map((id, i) => ({
        card: TAROT[id],
        pos: POSITIONS[i],
        reversed: rng() < 0.3
      }));

      stage.innerHTML = draws.map((d) => `
        <div class="flip">
          <div class="flip-frame">
            <div class="flip-inner">
              <div class="flip-face face-back" aria-hidden="true">
                <span class="back-glyph">☾</span>
                <span class="back-star">✦ ✦ ✦</span>
              </div>
              <div class="flip-face face-front">
                <span class="card-num">${d.card.num}</span>
                <span class="card-glyph" aria-hidden="true">${d.card.glyph}</span>
                <span class="card-name">${d.card.vi}</span>
                <span class="card-en">${d.card.en}${d.reversed ? " · ngược" : ""}</span>
              </div>
            </div>
          </div>
          <span class="card-pos">${d.pos}</span>
        </div>
      `).join("");

      Array.from(stage.children).forEach((node, i) => {
        setTimeout(() => node.classList.add("is-flipped"), 300 + i * 320);
      });

      const meanings = draws.map((d) => `
        <div class="tarot-item">
          <span class="ti-pos">${d.pos} · lá ${d.card.num}${d.reversed ? " · lật ngược" : ""}</span>
          <h4>${d.card.vi} <span class="muted" style="font-size:.78rem;font-family:var(--font-body);font-weight:300">${d.card.en}</span></h4>
          <p>${d.reversed ? d.card.rev : d.card.up}</p>
          <p class="ti-advice">✦ ${d.card.advice}</p>
        </div>
      `).join("");

      const sentences = Oracle.reading({ name: name, question: question, cards: draws });

      showResult(result, `
        <p class="res-title">Lời bói cho ${escapeHTML(name || "bạn")}</p>
        <p class="res-sub">Ba lá bài nói về ${draws.map((d) => d.card.vi).join(" · ")}.</p>
        <div class="tarot-list">${meanings}</div>
        <div>
          <p class="res-sub">✦ Thầy bói AI luận giải</p>
          <div class="typed"></div>
        </div>
      `);

      const typed = result.querySelector(".typed");
      const typing = typeLines(typed, sentences, { speed: 10, step: 3 });
      result.addEventListener("click", () => typing.skip());

      result.appendChild(askButton({
        tool: "tarot", name: name, cards: draws, question: question
      }));
      window.App.ctx = { tool: "tarot", name: name, cards: draws };
    });

    form.addEventListener("reset", () => {
      stage.innerHTML = "";
      result.hidden = true;
      result.innerHTML = "";
    });
  }

  window.App.tools.tarot = { init: init };
})();
