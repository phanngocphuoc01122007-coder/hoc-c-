/* ============================================================
   main.js — khởi động trang, khung chat Thầy Bói AI, vận may hôm nay
   ============================================================ */
(function () {
  /* ---------- khung chat ---------- */
  const OracleReader = (function () {
    let drawer, log, input, form;
    let ctx = null;
    let greeted = false;
    let lastTool = null;
    let currentTyping = null;

    function ensure() {
      drawer = drawer || $("#oracle-drawer");
      log = log || $("#chat-log");
      input = input || $("#chat-input");
      form = form || $("#chat-form");
    }

    function scrollDown() { if (log) log.scrollTop = log.scrollHeight; }

    function addMsg(role, text) {
      const msg = el("div", "msg " + role);
      if (role !== "user") {
        const img = document.createElement("img");
        img.className = "avatar";
        img.src = "assets/images/mascot.png";
        img.alt = "";
        msg.appendChild(img);
      }
      const bubble = el("div", "bubble", text || "");
      msg.appendChild(bubble);
      log.appendChild(msg);
      scrollDown();
      return bubble;
    }

    function typeBot(bubble, text, onDone) {
      if (currentTyping) currentTyping.skip();
      currentTyping = typeInto(bubble, text, {
        speed: 12, step: 3,
        onDone: () => {
          currentTyping = null;
          scrollDown();
          if (onDone) onDone();
        }
      });
    }

    function sleepLine(text) {
      const bubble = addMsg("bot", "");
      typeBot(bubble, text);
    }

    function open(context) {
      ensure();
      if (!drawer) return;
      if (context) ctx = context;
      window.App.ctx = ctx || window.App.ctx;

      drawer.hidden = false;
      requestAnimationFrame(() => {
        if (input) input.focus({ preventScroll: true });
      });

      const tool = ctx && ctx.tool ? ctx.tool : "general";
      if (!greeted) {
        greeted = true;
        lastTool = tool;
        const name = (ctx && ctx.name) || "";
        const hello = name
          ? "Chào " + name + ", mình là Hanaka — người điều phối cảm xúc của bạn qua từng suy nghĩ. Mình đã xem kết quả bạn vừa nhận, có điều gì muốn hỏi thêm không?"
          : "Chào bạn, mình là Hanaka — người điều phối cảm xúc của bạn qua từng suy nghĩ. Hãy kể mình nghe bạn đang băn khoăn điều gì — tình cảm, công việc, hay một ngã rẽ nào đó?";
        sleepLine(hello);
      } else if (ctx && tool !== lastTool) {
        lastTool = tool;
        sleepLine("Mình đã ghi nhận kết quả bạn vừa xem. Bạn muốn Hanaka đào sâu điều gì?");
      }
      scrollDown();
    }

    function ask(question) {
      ensure();
      const q = String(question || "").trim();
      if (!q) return;
      if (!drawer || drawer.hidden) open(ctx);

      addMsg("user", q);
      if (input) input.value = "";

      const opts = Object.assign({}, ctx || {}, { question: q });
      const sentences = Oracle.reading(opts);
      sentences.shift(); // lời chào đã có ở đầu cuộc trò chuyện
      const text = sentences.join(" ") + "\n\n" + Oracle.DISCLAIMER;

      const bubble = addMsg("bot", "");
      typeBot(bubble, text);
    }

    function close() {
      ensure();
      if (drawer) drawer.hidden = true;
      if (currentTyping) currentTyping.skip();
    }

    function bind() {
      ensure();
      const closeBtn = $("#drawer-close");
      if (closeBtn) closeBtn.addEventListener("click", close);

      if (log) log.addEventListener("click", () => {
        if (currentTyping) currentTyping.skip();
      });

      if (form) {
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          ask(input.value);
        });
      }

      $$("#chat-chips .chip").forEach((chip) => {
        chip.addEventListener("click", () => ask(chip.textContent));
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && drawer && !drawer.hidden) close();
      });

      const openBtn = $("#open-oracle");
      const heroBtn = $("#hero-ask");
      const cardBtn = $("#card-oracle");
      const aboutBtn = $("#about-ask");
      [openBtn, heroBtn, cardBtn, aboutBtn].forEach((btn) => {
        if (btn) btn.addEventListener("click", () => open({ tool: "general" }));
      });
    }

    return { open: open, ask: ask, close: close, bind: bind };
  })();

  window.OracleReader = OracleReader;

  /* ---------- vận may hôm nay ở hero ---------- */
  function initDaily() {
    const node = $("#daily");
    if (!node) return;
    const fortune = Oracle.daily({});
    const text = node.querySelector(".daily-text");
    const label = node.querySelector(".daily-label");
    const today = new Date().toLocaleDateString("vi-VN", { weekday: "long", day: "2-digit", month: "2-digit" });
    if (label) label.textContent = "✦ " + today;
    if (text) {
      text.innerHTML =
        '<span><b>' + fortune.score + '/10</b> năng lượng</span>' +
        '<span class="daily-sep">·</span><span>Số <b>' + fortune.luckyNumber + '</b></span>' +
        '<span class="daily-sep">·</span><span>Màu <b>' + fortune.luckyColor + '</b></span>' +
        '<span class="daily-sep">·</span><span>Giờ tốt <b>' + fortune.luckyHour + '</b></span>';
      node.title = fortune.message;
    }
  }

  /* ---------- khởi động ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    Effects.initStars();
    Effects.initReveal();
    Effects.initScrollProgress();
    Effects.initPointerGlow();
    Effects.initRouter();
    initDaily();
    OracleReader.bind();

    Object.keys(App.tools).forEach((key) => {
      try {
        App.tools[key].init();
      } catch (err) {
        console.error("Không khởi tạo được công cụ:", key, err);
      }
    });

    const year = $("#year");
    if (year) year.textContent = new Date().getFullYear();
  });
})();
