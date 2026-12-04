/* ============================================================
   oracle.js — "Thầy bói AI" offline: seed, phân loại câu hỏi,
   ghép lời bói từ kho câu mẫu. Không gọi mạng.
   ============================================================ */
const Oracle = (function () {
  /* ---------- ngẫu nhiên có seed ---------- */
  function hashString(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function makeRng(parts) {
    return mulberry32(hashString(parts.join("|")));
  }

  function pick(pool, rng) {
    return pool[Math.floor(rng() * pool.length)];
  }

  function take(pool, rng, used) {
    const avail = pool.filter((item) => !used.has(item));
    const item = pick(avail.length ? avail : pool, rng);
    used.add(item);
    return item;
  }

  function trimDot(s) {
    return String(s || "").replace(/\s*[.]\s*$/, "");
  }

  function fill(template, vars) {
    return template.replace(/\{(\w+)\}/g, (all, key) => (vars[key] != null ? vars[key] : all));
  }

  /* ---------- phân loại câu hỏi ---------- */
  const TOPICS = [
    { id: "love", words: ["tinh yeu", "yeu duong", "nguoi yeu", "nguoi ay", "crush", "chia tay", "hen ho", "ket hon", "hon nhan", "ban trai", "ban gai", "duyen", "thuong nho", "yeu", "hop voi", "co hop", "tuong hop", "nguoi sinh", "sinh nam", "sinh nu", "nguoi do", "nguoi kia", "moi quan he", "quan he tinh cam", "thich mot nguoi", "dam me"] },
    { id: "money", words: ["tai chinh", "tai loc", "tien bac", "dau tu", "tiet kiem", "luong", "kinh doanh", "cho vay", "no", "tien"] },
    { id: "career", words: ["su nghiep", "cong viec", "viec lam", "thang tien", "sep", "dong nghiep", "phong van", "tuyen dung", "nghe nghiep", "cong ty"] },
    { id: "health", words: ["suc khoe", "benh", "met moi", "mat ngu", "tap luyen", "an uong", "tinh than"] },
    { id: "study", words: ["hoc hanh", "ky thi", "truong", "dai hoc", "diem so", "on thi", "kien thuc", "hoc"] }
  ];

  function topicOf(question) {
    const s = norm(question || "");
    if (!s) return "general";
    let best = "general";
    let bestLen = 0;
    TOPICS.forEach((topic) => {
      topic.words.forEach((word) => {
        if (s.includes(word) && word.length > bestLen) {
          best = topic.id;
          bestLen = word.length;
        }
      });
    });
    return best;
  }

  /* ---------- kho câu ---------- */
  const GREET = [
    "Chào {name}, mình vừa trải bài và thấy vũ trụ hôm nay đang rất chú ý đến bạn.",
    "{name} ơi, mình ngồi xuống bên những vì sao và đã nghe được vài điều dành cho bạn.",
    "Chào {name}. Nến đã thắp, bài đã mở — mình sẽ kể bạn nghe điều mình thấy.",
    "{name}, hôm nay năng lượng của bạn khá đặc biệt; mình sẽ nói thật những gì trải bài cho thấy.",
    "Mình đã lắng nghe câu hỏi của {name}. Ngồi xuống nhé, mình kể bạn nghe."
  ];

  const TOPIC_OPEN = {
    love: [
      "Chuyện tình cảm của bạn đang ở một khúc quanh nhẹ, nơi cảm xúc thật và nỗi sợ cùng xuất hiện.",
      "Về chuyện yêu đương, mình thấy một sợi chỉ đỏ đang được kéo căng — không đứt, nhưng cần được giữ.",
      "Trái tim bạn đang có một câu hỏi chưa được trả lời, và vũ trụ muốn bạn chậm lại để nghe nó.",
      "Duyên phận của bạn không ồn ào lúc này; nó đang lặng lẽ lớn lên ở một góc rất riêng."
    ],
    money: [
      "Chuyện tiền bạc của bạn đang có dấu hiệu chuyển động, nhưng cần sự tỉnh táo hơn là may mắn.",
      "Về tài lộc, mình thấy một cánh cửa hé mở — đi vào hay không là lựa chọn của bạn.",
      "Dòng tiền của bạn sắp có một nhịp mới; điều quan trọng là giữ được cái đầu lạnh."
    ],
    career: [
      "Sự nghiệp của bạn đang đứng trước một ngưỡng cửa, và bạn cảm nhận được điều đó rõ hơn ai hết.",
      "Về công việc, mình thấy bạn đang gánh nhiều hơn mức người khác nhìn thấy.",
      "Con đường sự nghiệp của bạn có một khúc rẽ, nhưng nó không xấu — chỉ là khác với kế hoạch."
    ],
    health: [
      "Sức khỏe của bạn đang gửi tín hiệu, và tín hiệu ấy nhẹ thôi nhưng đáng để nghe.",
      "Về cơ thể và tinh thần, mình thấy bạn cần được nghỉ nhiều hơn bạn cho phép mình."
    ],
    study: [
      "Việc học của bạn đang ở giai đoạn tích lũy, và sự kiên trì sẽ được đền đáp.",
      "Về chuyện học hành, mình thấy một kết quả đang đến gần nếu bạn giữ nhịp."
    ],
    general: [
      "Mình thấy năng lượng của bạn đang được sắp xếp lại, theo cách mà lúc này bạn chưa nhận ra.",
      "Câu hỏi của bạn chạm vào một điều khá sâu, nên mình sẽ nói thẳng như những gì mình thấy.",
      "Hôm nay vũ trụ không trả lời bằng 'có' hay 'không', mà bằng một hướng đi."
    ]
  };

  const BODY = {
    love: [
      "Điều đang níu bạn lại không phải là người kia, mà là một kỳ vọng bạn đặt vào họ từ rất lâu.",
      "Một cuộc trò chuyện thật lòng có thể làm tan đi nhiều thứ mà sự im lặng đã làm rối.",
      "Bạn xứng đáng với một tình cảm không bắt bạn phải thu nhỏ chính mình.",
      "Người đang ở gần bạn có thể chưa nói ra, nhưng họ đang quan sát sự chân thành của bạn.",
      "Đừng vội kết luận từ một ngày im lặng; có những điều đang được sắp xếp ở phía sau.",
      "Bạn có xu hướng cho đi trước, nên hãy học cách nhận lại mà không thấy áy náy."
    ],
    money: [
      "Một khoản chi nhỏ lặp lại nhiều lần đang âm thầm lấy đi nhiều hơn bạn nghĩ.",
      "Cơ hội tài chính sắp tới nằm gần một mối quan hệ cũ hơn là một nơi hoàn toàn mới.",
      "Đừng quyết định chuyện tiền bạc trong lúc cảm xúc đang cao; hãy để một đêm trôi qua.",
      "Bạn đang có nhiều hơn những gì bạn thừa nhận, chỉ là nó chưa nằm ở dạng bạn mong muốn.",
      "Sự hào phóng của bạn là điểm đẹp, nhưng cần một giới hạn để không thành gánh nặng."
    ],
    career: [
      "Có một việc bạn đang làm tốt hơn mức bạn tự công nhận; hãy để người khác thấy điều đó.",
      "Điều khiến bạn mệt không phải là công việc, mà là cảm giác công sức chưa được nhìn thấy.",
      "Một cơ hội nhỏ trong tuần này có thể mở ra hướng đi lớn hơn bạn tưởng.",
      "Bạn không cần giỏi mọi thứ; chỉ cần giỏi đúng điều bạn muốn theo đuổi.",
      "Hãy học cách nói 'việc này tôi cần thêm thời gian' — đó là kỹ năng của người bền bỉ."
    ],
    health: [
      "Cơ thể bạn đang đòi một giấc ngủ đủ hơn là một ly cà phê thêm.",
      "Hãy để ý những căng thẳng nhỏ ở vai và cổ; chúng thường là nơi bạn giữ điều chưa nói ra.",
      "Một chút vận động nhẹ mỗi ngày hiệu quả hơn một lần cố gắng lớn cuối tuần.",
      "Đừng chờ đến khi kiệt sức mới nghỉ; nghỉ sớm là cách đi xa.",
      "Uống đủ nước và ăn đúng bữa nghe đơn giản, nhưng đó là nền của mọi thứ khác."
    ],
    study: [
      "Có một chỗ bạn hiểu chưa sâu nhưng ngại hỏi; chính chỗ đó đang giữ kết quả của bạn.",
      "Học đều mỗi ngày sẽ thắng học dồn, kể cả khi bạn thấy mình chậm.",
      "Kết quả sắp tới sẽ phản ánh sự kiên trì nhiều hơn là may mắn.",
      "Đừng so mình với người đi nhanh hơn; hãy so với chính mình tuần trước.",
      "Một người bạn học cùng sẽ giúp bạn tiến nhanh hơn một mình cố gắng gấp đôi."
    ],
    general: [
      "Điều bạn đang tìm không nằm ở một nơi mới, mà ở một góc cũ bạn chưa nhìn kỹ.",
      "Bạn đã mạnh hơn bạn nghĩ, chỉ là bạn đang đo mình bằng thước của người khác.",
      "Sẽ có một lúc bạn nhận ra mọi chuyện đã diễn ra đúng thời điểm của nó.",
      "Người ta thường sợ sự thay đổi hơn là sợ điều đang diễn ra; hãy nhìn thẳng vào điều thứ hai.",
      "Có một quyết định nhỏ bạn đang trì hoãn, và nó đang lớn dần lên mỗi ngày.",
      "Vũ trụ đang dành cho bạn một khoảng lặng để bạn nghe rõ điều mình muốn."
    ]
  };

  const ADVICE = {
    love: [
      "Tuần này, hãy nói một câu thật lòng mà bạn đã giữ trong lòng quá lâu.",
      "Đừng chờ đối phương đọc được suy nghĩ của bạn; hãy nói ra, nhẹ nhàng thôi.",
      "Cho bản thân một giới hạn rõ ràng: điều gì bạn chấp nhận, điều gì bạn không."
    ],
    money: [
      "Ghi lại mọi khoản chi trong bảy ngày tới — bạn sẽ thấy điều mình chưa từng thấy.",
      "Trước khi mua một món lớn, hãy chờ 48 giờ; cảm xúc sẽ tự trả lời.",
      "Đừng cho vay số tiền mà bạn không sẵn lòng mất."
    ],
    career: [
      "Hãy chọn một việc quan trọng nhất trong tuần và bảo vệ thời gian cho nó.",
      "Nói ra mong muốn của bạn với người có thể giúp, đừng chỉ chờ được nhìn thấy.",
      "Học một kỹ năng nhỏ mỗi tuần; một năm sau bạn sẽ không còn là chính mình hôm nay."
    ],
    health: [
      "Đặt một giờ đi ngủ cố định trong ba ngày tới và giữ đúng nó.",
      "Mỗi ngày dành mười phút đi bộ không điện thoại.",
      "Hãy uống một cốc nước trước khi bạn nghĩ mình cần thêm cà phê."
    ],
    study: [
      "Chia việc học thành khối 25 phút và nghỉ 5 phút; bạn sẽ thấy khác.",
      "Hãy hỏi người đi trước một câu mà bạn đang ngại hỏi.",
      "Ôn lại bài cũ mười phút mỗi ngày còn hơn ba giờ trước kỳ thi."
    ],
    general: [
      "Hãy làm điều bạn đang trì hoãn trong mười phút đầu tiên — chỉ mười phút thôi.",
      "Viết ra ba điều bạn biết ơn hôm nay; tâm trí cần được nhắc về điều tốt.",
      "Dành cho mình một buổi tối không màn hình, và xem điều gì nổi lên.",
      "Nếu phân vân, hãy chọn điều khiến bạn tự hào về chính mình vào ngày mai."
    ]
  };

  const CLOSE = [
    "Nhưng nhớ rằng, lá bài chỉ là tấm gương — người quyết định vẫn là bạn.",
    "Mình nói những gì mình thấy; còn con đường thì luôn có nhiều lối.",
    "Đừng để lời bói thay bạn sống. Hãy để nó giúp bạn sống tỉnh táo hơn.",
    "Vũ trụ gợi ý, bạn chọn — và bạn chọn giỏi hơn bạn tưởng."
  ];

  const CARD_WEAVE = [
    "Lá {card} ở vị trí {pos} nói rằng {meaning}.",
    "Ở vị trí {pos}, {card} mở ra rằng {meaning}.",
    "{card} — lá bài của {pos} — mang theo thông điệp rằng {meaning}."
  ];

  const HEX_WEAVE = [
    "Quẻ {hex} mở ra hướng đi như sau: {text}.",
    "{hex} là quẻ bạn nhận được, và nó nhắc rằng {text}."
  ];

  const ZODIAC_WEAVE = [
    "Dưới năng lượng {element} của cung {sign}, bạn vừa nhạy cảm vừa mạnh mẽ hơn bạn tưởng.",
    "Cung {sign} vốn không thích bị ép, nên hãy để mọi thứ diễn ra theo nhịp của bạn."
  ];

  const NUM_WEAVE = [
    "Con số {n} — {title} — nhắc bạn rằng {advice}.",
    "Năng lượng của số {n} cho thấy {manh}."
  ];

  const LOVE_WEAVE = [
    "Điểm hợp nhau {score}% cho thấy đây là mối duyên {tier}.",
    "Hai cung {a} và {b} gặp nhau ở {score}% — mình thấy {tier}."
  ];

  const CAREER_WEAVE = [
    "Hồ sơ {path} cho thấy bạn phát triển tốt nhất trong môi trường {fields}.",
    "Bạn đang ở giai đoạn {phase}, nên hãy ưu tiên những bước nhỏ nhưng chứng minh được kết quả.",
    "Năm 2026 được đánh dấu {outlook} với bạn — hãy đọc đó như một lời nhắc về nhịp độ, không phải một lời hứa."
  ];

  const DAILY_GOOD = [
    "Hôm nay là một ngày thuận để bắt đầu điều nhỏ mà bạn đã ấp ủ.",
    "Năng lượng hôm nay khá sáng: một cuộc trò chuyện có thể mở ra hướng mới.",
    "Hôm nay vũ trụ ủng hộ những quyết định nhẹ nhàng và chân thành.",
    "Một tin tốt nhỏ có thể đến từ nơi bạn không ngờ tới."
  ];
  const DAILY_MID = [
    "Hôm nay là ngày của những bước đều, không cần nhanh, chỉ cần đúng hướng.",
    "Mọi thứ ở mức ổn — hãy dành năng lượng cho điều thật sự quan trọng.",
    "Hôm nay nên quan sát nhiều hơn hành động; câu trả lời sẽ tự hiện ra.",
    "Một ngày bình thường nhưng có thể chứa một chi tiết đáng nhớ."
  ];
  const DAILY_CARE = [
    "Hôm nay hãy giữ nhịp chậm và tránh quyết định lớn khi cảm xúc chưa lắng.",
    "Một ngày cần sự cẩn trọng: hãy bảo vệ thời gian và năng lượng của mình.",
    "Đừng cố giải quyết mọi việc hôm nay; có những thứ cần thêm một ngày.",
    "Hôm nay hãy tử tế với chính mình trước khi tử tế với cả thế giới."
  ];

  const COLORS = ["vàng kim", "tím oải hương", "xanh ngọc", "trắng ngà", "hồng san hô", "xanh đêm", "đỏ rượu", "bạc"];
  const HOURS = ["7–9 giờ", "9–11 giờ", "11–13 giờ", "13–15 giờ", "15–17 giờ", "19–21 giờ", "21–23 giờ"];

  /* ---------- vận may trong ngày ---------- */
  function daily(opts) {
    opts = opts || {};
    const name = (opts.name || "").trim();
    const date = todayISO();
    const rng = makeRng([norm(name), opts.dob || "", date, "daily"]);
    const score = 3 + Math.floor(rng() * 8); // 3..10
    const pool = score >= 7 ? DAILY_GOOD : score >= 5 ? DAILY_MID : DAILY_CARE;
    return {
      date,
      score,
      love: 2 + Math.floor(rng() * 9),
      career: 2 + Math.floor(rng() * 9),
      money: 2 + Math.floor(rng() * 9),
      health: 2 + Math.floor(rng() * 9),
      luckyNumber: 1 + Math.floor(rng() * 99),
      luckyColor: pick(COLORS, rng),
      luckyHour: pick(HOURS, rng),
      message: pick(pool, rng)
    };
  }

  /* ---------- lời bói tổng hợp ---------- */
  function reading(opts) {
    opts = opts || {};
    const name = (opts.name || "").trim() || "bạn";
    const date = todayISO();
    const topic = opts.topic || topicOf(opts.question);
    const rng = makeRng([
      norm(name), opts.dob || "", date, topic,
      norm(opts.question || ""), String(opts.salt || 0)
    ]);
    const used = new Set();
    const out = [];

    out.push(fill(take(GREET, rng, used), { name }));
    out.push(take(TOPIC_OPEN[topic], rng, used));

    if (opts.cards && opts.cards.length) {
      const count = Math.min(opts.cards.length, rng() > 0.55 ? 3 : 2);
      opts.cards.slice(0, count).forEach((item) => {
        const card = item.card;
        const meaning = trimDot(item.reversed ? card.rev : card.up);
        out.push(fill(pick(CARD_WEAVE, rng), {
          card: card.vi,
          pos: item.pos,
          meaning: (item.reversed ? "khi lật ngược, điều này muốn nói rằng " : "") + meaning
        }));
      });
    }

    if (opts.hexagram) {
      out.push(fill(pick(HEX_WEAVE, rng), {
        hex: opts.hexagram.vi,
        text: trimDot(opts.hexagram.text)
      }));
    }

    if (opts.zodiac) {
      out.push(fill(pick(ZODIAC_WEAVE, rng), {
        sign: opts.zodiac.sign,
        element: opts.zodiac.element
      }));
    }

    if (opts.number) {
      const num = opts.number;
      out.push(fill(pick(NUM_WEAVE, rng), {
        n: num.n, title: num.title, advice: trimDot(num.loiKhuyen), manh: trimDot(num.manh)
      }));
    }

    if (opts.love) {
      out.push(fill(pick(LOVE_WEAVE, rng), {
        score: opts.love.score, tier: opts.love.tier, a: opts.love.a, b: opts.love.b
      }));
    }

    if (opts.career) {
      out.push(fill(pick(CAREER_WEAVE, rng), {
        path: opts.career.path || "người làm nghề tự do",
        fields: opts.career.fields || "những việc cần sự tập trung",
        phase: opts.career.phase || "hiện tại",
        outlook: opts.career.outlook || "ổn định"
      }));
    }

    const bodyCount = rng() > 0.5 ? 3 : 2;
    for (let i = 0; i < bodyCount; i++) {
      out.push(take(BODY[topic], rng, used));
    }

    out.push(take(ADVICE[topic], rng, used));
    out.push(take(CLOSE, rng, used));
    return out;
  }

  return {
    hashString, mulberry32, makeRng, pick, take,
    topicOf, daily, reading,
    DISCLAIMER: "✦ Nội dung mang tính giải trí, không thay thế lời khuyên chuyên môn."
  };
})();
