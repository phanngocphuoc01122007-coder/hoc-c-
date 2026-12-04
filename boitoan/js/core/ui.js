/* ============================================================
   ui.js — tiện ích dùng chung: DOM, ngày tháng, đánh máy chữ
   ============================================================ */
window.App = window.App || { tools: {}, ctx: null };

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function escapeHTML(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* Bỏ dấu + chữ thường — CHỈ dùng để so khớp và tạo seed, không để hiển thị */
function norm(value) {
  return String(value == null ? "" : value)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .trim();
}

/* Nhận dd/mm/yyyy (cho phép dấu -, .) → {d, m, y, dt} hoặc null */
function parseDMY(value) {
  const m = String(value || "").trim().match(/^(\d{1,2})\s*[\/\-.]\s*(\d{1,2})\s*[\/\-.]\s*(\d{4})$/);
  if (!m) return null;
  const d = +m[1], mo = +m[2], y = +m[3];
  if (y < 1900 || y > 2100 || mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  const dt = new Date(y, mo - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return null;
  return { d, m: mo, y, dt };
}

function todayISO(date) {
  const d = date || new Date();
  return d.getFullYear() + "-" +
    String(d.getMonth() + 1).padStart(2, "0") + "-" +
    String(d.getDate()).padStart(2, "0");
}

function fmtDateVN(dt) {
  return dt.getDate() + "/" + (dt.getMonth() + 1) + "/" + dt.getFullYear();
}

function clamp(n, min, max) { return Math.max(min, Math.min(max, n)); }

function pct(part, total) { return Math.round((part / total) * 100); }

/* ---------- hiệu ứng đánh máy chữ ---------- */
function typeInto(target, text, opts = {}) {
  const speed = opts.speed || 14;
  const step = opts.step || 2;
  let i = 0;
  let stopped = false;
  target.textContent = "";
  target.classList.add("typing");

  const finish = () => {
    if (stopped) return;
    stopped = true;
    clearInterval(timer);
    target.textContent = text;
    target.classList.remove("typing");
    if (opts.onDone) opts.onDone();
  };

  const timer = setInterval(() => {
    i = Math.min(text.length, i + step);
    target.textContent = text.slice(0, i);
    if (i >= text.length) finish();
  }, speed);

  return { skip: finish, get done() { return stopped; } };
}

/* Đánh máy nhiều đoạn văn nối tiếp trong container */
function typeLines(container, lines, opts = {}) {
  container.textContent = "";
  const nodes = lines.map((line) => {
    const p = el("p");
    container.appendChild(p);
    return p;
  });
  let idx = 0;
  let cancelled = false;
  let current = null;
  let finished = false;

  const done = () => {
    if (finished) return;
    finished = true;
    if (opts.onDone) opts.onDone();
  };

  const next = () => {
    if (cancelled) return;
    if (idx >= nodes.length) { done(); return; }
    current = typeInto(nodes[idx], lines[idx], {
      speed: opts.speed || 12,
      step: opts.step || 3,
      onDone: () => {
        idx += 1;
        if (cancelled) return;
        setTimeout(next, opts.gap == null ? 180 : opts.gap);
      }
    });
  };
  next();

  return {
    skip() {
      cancelled = true;
      if (current) current.skip();
      nodes.forEach((p, i) => { p.textContent = lines[i]; });
      done();
    }
  };
}

/* Nút mở khung chat AI với ngữ cảnh của công cụ hiện tại */
function askButton(ctx, label) {
  const btn = el("button", "btn btn-ghost ask-ai", label || "✦ Hỏi thầy bói AI thêm");
  btn.type = "button";
  btn.addEventListener("click", () => {
    if (window.OracleReader) window.OracleReader.open(ctx);
  });
  return btn;
}

/* Gắn thanh điểm 1-10 vào container */
function meterList(scores) {
  const wrap = el("div", "meter-list");
  scores.forEach((item) => {
    const row = el("div", "meter");
    row.appendChild(el("span", "meter-label", item.label));
    const track = el("span", "meter-track");
    const fill = el("span", "meter-fill");
    fill.style.width = "0%";
    track.appendChild(fill);
    row.appendChild(track);
    row.appendChild(el("span", "meter-val", String(item.value)));
    wrap.appendChild(row);
    requestAnimationFrame(() => {
      setTimeout(() => { fill.style.width = clamp(item.value, 0, 10) * 10 + "%"; }, 60);
    });
  });
  return wrap;
}

/* Điền HTML kết quả + hiện khối, trả về container để gắn thêm nút */
function showResult(container, html) {
  const isError = html.indexOf("form-error") !== -1;
  const note = isError ? "" : '<p class="res-note res-disclaimer">' + Oracle.DISCLAIMER + "</p>";
  container.innerHTML = html + note;
  container.hidden = false;
  container.classList.remove("is-visible");
  void container.offsetWidth;
  return container;
}
