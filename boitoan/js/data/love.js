/* ============================================================
   love.js — quy tắc hợp nhau giữa 12 cung + 5 mức kết quả
   ============================================================ */
const ANGLE_BONUS = { 0: 6, 30: 0, 60: 14, 90: -12, 120: 18, 150: -4, 180: 9 };

const ELEMENT_BONUS = {
  "Lửa|Khí": 6, "Đất|Nước": 6,
  "Lửa|Nước": -8, "Đất|Khí": -3,
  "Lửa|Đất": -2, "Khí|Nước": -4
};

const LOVE_TIERS = [
  {
    min: 90, title: "Tri kỷ trời sinh",
    text: "Hai bạn như hai mảnh ghép hiểu nhau trước cả khi nói ra. Sự đồng điệu này hiếm, nhưng cũng cần được chăm sóc để không thành điều hiển nhiên.",
    advice: "Hãy nói lời biết ơn mỗi ngày — điều dễ mất nhất là thứ ta tưởng không thể mất."
  },
  {
    min: 80, title: "Rất hợp nhau",
    text: "Nền tảng cảm xúc vững, hai bạn bổ sung cho nhau ở đúng những chỗ còn thiếu. Một mối quan hệ có thể đi đường dài nếu cả hai cùng giữ nhịp.",
    advice: "Đừng chỉ mơ về tương lai, hãy cùng nhau làm một việc nhỏ mỗi ngày."
  },
  {
    min: 65, title: "Khá hợp",
    text: "Có sức hút, có tiếng nói chung, nhưng cũng có những khác biệt cần dung hoà. Đây là kiểu duyên cần cả hai cùng vun mới nở hoa.",
    advice: "Học cách tranh luận mà không làm đau nhau — đó là kỹ năng của mọi tình yêu bền."
  },
  {
    min: 50, title: "Cần vun đắp",
    text: "Hai bạn khá khác nhau về nhịp sống và cách yêu. Không phải không thể, nhưng sẽ cần nhiều lắng nghe và một chút kiên nhẫn.",
    advice: "Hãy tìm một sở thích chung nhỏ để bắt đầu — cầu nối thường được xây từ viên gạch nhỏ nhất."
  },
  {
    min: 0, title: "Thử thách lớn",
    text: "Hai đường tròn này lệch pha khá nhiều. Sự khác biệt có thể là gia vị, nhưng cũng có thể là mỏi mệt nếu thiếu thấu hiểu.",
    advice: "Trước khi thay đổi người kia, hãy hiểu vì sao bạn yêu họ. Đôi khi câu trả lời nằm ở đó."
  }
];

function elementBonus(a, b) {
  if (a === b) return 5;
  if (ELEMENT_BONUS[a + "|" + b] != null) return ELEMENT_BONUS[a + "|" + b];
  if (ELEMENT_BONUS[b + "|" + a] != null) return ELEMENT_BONUS[b + "|" + a];
  return 2;
}

/* Điểm hợp nhau cơ bản (chưa cộng nhiễu theo tên) */
function loveScore(signA, signB) {
  const ia = ZODIAC.indexOf(signA);
  const ib = ZODIAC.indexOf(signB);
  if (ia < 0 || ib < 0) return 60;
  const dist = Math.abs(ia - ib);
  const angle = Math.min(dist, 12 - dist) * 30;
  const bonus = ANGLE_BONUS[angle] || 0;
  return clamp(Math.round(62 + bonus + elementBonus(signA.element, signB.element) * 1.4), 28, 98);
}

function loveTier(score) {
  return LOVE_TIERS.find((t) => score >= t.min) || LOVE_TIERS[LOVE_TIERS.length - 1];
}
