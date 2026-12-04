/* ============================================================
   animals.js — 12 con giáp (chi) + vận hạn năm Bính Ngọ 2026
   ============================================================ */
const ANIMALS = [
  {
    id: "ty", vi: "Tý", con: "Chuột", glyph: "子", chi: 0,
    traits: ["Nhanh nhạy", "Tiết kiệm", "Khéo léo", "Tháo vát"],
    manh: "Giỏi nắm bắt cơ hội, giao thiệp rộng và xoay xở trong hoàn cảnh khó khăn.",
    yeu: "Hay lo xa, đôi khi tính toán quá nhiều và dễ bỏ lỡ niềm vui hiện tại.",
    hop: ["Thìn", "Thân", "Sửu"], ky: ["Ngọ", "Mão"],
    colors: ["Xanh dương", "Vàng"], nums: [2, 3],
    f2026: {
      tong: 5, tinh: 5, suNghiep: 6, tien: 6,
      text: "Năm Ngọ xung với tuổi Tý nên đây là năm của di chuyển và thay đổi. Hãy giữ mọi việc giấy tờ rõ ràng, tránh quyết định lớn vào lúc cảm xúc dâng cao; cơ hội tài chính đến từ những mối quan hệ cũ."
    }
  },
  {
    id: "suu", vi: "Sửu", con: "Trâu", glyph: "丑", chi: 1,
    traits: ["Bền bỉ", "Thật thà", "Chịu khó", "Đáng tin"],
    manh: "Sức chịu đựng và sự kiên trì giúp bạn đi đến nơi mà người khác bỏ cuộc.",
    yeu: "Bướng bỉnh, chậm tiếp nhận cái mới và dễ tự gánh vác một mình.",
    hop: ["Tỵ", "Dậu", "Tý"], ky: ["Mùi", "Tuất", "Ngọ"],
    colors: ["Vàng đất", "Trắng"], nums: [1, 4],
    f2026: {
      tong: 6, tinh: 6, suNghiep: 7, tien: 7,
      text: "Năm nay bạn gặt hái nhờ sự chăm chỉ đã tích lũy. Tuy vậy Ngọ và Sửu có chút xung khắc, nên tránh tranh cãi với cấp trên và giữ sức khỏe đường tiêu hóa. Tình cảm êm đềm nếu bạn chịu mở lời."
    }
  },
  {
    id: "dan", vi: "Dần", con: "Hổ", glyph: "寅", chi: 2,
    traits: ["Dũng cảm", "Nhiệt huyết", "Tự tin", "Nghĩa khí"],
    manh: "Bản lĩnh dẫn đầu và tinh thần không ngại va chạm giúp bạn vượt qua thử thách lớn.",
    yeu: "Nóng nảy, thích kiểm soát và đôi khi nói lời khó nghe.",
    hop: ["Ngọ", "Tuất", "Hợi"], ky: ["Thân", "Tỵ"],
    colors: ["Cam", "Vàng kim"], nums: [3, 7],
    f2026: {
      tong: 8, tinh: 8, suNghiep: 9, tien: 7,
      text: "Dần thuộc tam hợp với Ngọ — năm nay là năm của bạn. Công việc mở rộng, được giao việc quan trọng và có quý nhân phù trợ. Điều cần giữ là sự điềm tĩnh: đừng để thành công đến sớm làm bạn nóng vội."
    }
  },
  {
    id: "mao", vi: "Mão", con: "Mèo", glyph: "卯", chi: 3,
    traits: ["Dịu dàng", "Tinh tế", "Thận trọng", "Yêu cái đẹp"],
    manh: "Khéo léo trong giao tiếp, có con mắt thẩm mỹ và biết cách giữ hòa khí.",
    yeu: "Nhạy cảm, hay suy nghĩ nhiều và ngại đối đầu trực diện.",
    hop: ["Hợi", "Mùi", "Tuất"], ky: ["Dậu", "Tý", "Ngọ"],
    colors: ["Hồng", "Xanh lá nhạt"], nums: [3, 6],
    f2026: {
      tong: 6, tinh: 7, suNghiep: 6, tien: 5,
      text: "Năm Ngọ mang chút biến động tới tuổi Mão, chủ yếu trong kế hoạch cá nhân. Nên lùi một bước ở chỗ đông người, giữ tiền mặt dự phòng và chăm sóc sức khỏe tinh thần. Tình duyên có tín hiệu ấm áp vào cuối năm."
    }
  },
  {
    id: "thin", vi: "Thìn", con: "Rồng", glyph: "辰", chi: 4,
    traits: ["Tham vọng", "Tự tin", "Hào phóng", "Có tầm nhìn"],
    manh: "Khí chất lãnh đạo, dám nghĩ lớn và có khả năng quy tụ người khác quanh mình.",
    yeu: "Kiêu ngạo, khó chấp nhận phê bình và đôi khi hứa nhiều hơn sức làm.",
    hop: ["Tý", "Thân", "Dậu"], ky: ["Tuất", "Mão"],
    colors: ["Vàng kim", "Tím"], nums: [1, 6],
    f2026: {
      tong: 7, tinh: 7, suNghiep: 8, tien: 7,
      text: "Sự nghiệp là điểm sáng lớn nhất năm nay: có cơ hội thăng tiến hoặc mở rộng quy mô. Hãy chia sẻ thành quả với đồng đội để tránh bị hiểu lầm. Chuyện tình cảm cần sự kiên nhẫn hơn là thuyết phục."
    }
  },
  {
    id: "ty-snake", vi: "Tỵ", con: "Rắn", glyph: "巳", chi: 5,
    traits: ["Sâu sắc", "Bí ẩn", "Khôn ngoan", "Quyết đoán"],
    manh: "Trực giác tốt, giỏi phân tích và biết nắm thời cơ đúng lúc.",
    yeu: "Kín đáo quá mức, dễ nghi ngờ và khó tha thứ.",
    hop: ["Sửu", "Dậu", "Thân"], ky: ["Hợi", "Dần"],
    colors: ["Đỏ", "Đen"], nums: [2, 8],
    f2026: {
      tong: 7, tinh: 6, suNghiep: 8, tien: 8,
      text: "Năm Bính Ngọ hợp mệnh Hỏa với Tỵ, tài lộc khá. Bạn sẽ thu được kết quả từ những kế hoạch âm thầm đã chuẩn bị. Cẩn thận lời ăn tiếng nói trong công việc, và đừng để sự đa nghi làm mờ tình cảm."
    }
  },
  {
    id: "ngo", vi: "Ngọ", con: "Ngựa", glyph: "午", chi: 6,
    traits: ["Tự do", "Nhiệt tình", "Thẳng thắn", "Năng động"],
    manh: "Tinh thần tiến về phía trước, giao tiếp cởi mở và có sức lan tỏa năng lượng.",
    yeu: "Nông nổi, thiếu kiên nhẫn và khó ngồi yên một chỗ.",
    hop: ["Dần", "Tuất", "Mùi"], ky: ["Tý", "Sửu"],
    colors: ["Đỏ", "Trắng"], nums: [2, 7],
    f2026: {
      tong: 6, tinh: 6, suNghiep: 7, tien: 5,
      text: "Bạn bước vào năm bản mệnh (Thái Tuế) — nhiều cơ hội nhưng cũng lắm thử thách. Nên khiêm nhường, tránh đầu tư mạo hiểm và giữ gìn sức khỏe. Đây là năm để học cách chậm lại, và chính sự chậm rãi đó sẽ cứu bạn."
    }
  },
  {
    id: "mui", vi: "Mùi", con: "Dê", glyph: "未", chi: 7,
    traits: ["Hiền hòa", "Sáng tạo", "Kiên nhẫn", "Giàu tình cảm"],
    manh: "Sự mềm mỏng và óc thẩm mỹ giúp bạn được yêu mến và làm việc nhóm hiệu quả.",
    yeu: "Hay do dự, dễ bị ảnh hưởng cảm xúc và ngại từ chối.",
    hop: ["Hợi", "Mão", "Ngọ"], ky: ["Sửu", "Tuất"],
    colors: ["Xanh lá", "Nâu nhạt"], nums: [3, 5],
    f2026: {
      tong: 8, tinh: 9, suNghiep: 7, tien: 7,
      text: "Mùi và Ngọ lục hợp — năm nay duyên lành, quý nhân xuất hiện đúng lúc. Tình cảm có nhiều khởi sắc, công việc thuận theo sự khéo léo của bạn. Chỉ cần đừng nhận lời giúp người khác quá nhiều."
    }
  },
  {
    id: "than", vi: "Thân", con: "Khỉ", glyph: "申", chi: 8,
    traits: ["Thông minh", "Nhanh trí", "Hài hước", "Linh hoạt"],
    manh: "Đầu óc xoay chuyển nhanh, giỏi giải quyết vấn đề và tạo không khí vui vẻ.",
    yeu: "Hay thay đổi, dễ chán và đôi khi đùa quá trớn.",
    hop: ["Tý", "Thìn", "Tỵ"], ky: ["Dần", "Hợi"],
    colors: ["Trắng", "Xanh dương"], nums: [1, 5],
    f2026: {
      tong: 6, tinh: 6, suNghiep: 7, tien: 6,
      text: "Năm nay bạn nên tập trung vào một mục tiêu thay vì mở nhiều hướng. Có thể phát sinh chi phí ngoài dự kiến, hãy lập quỹ dự phòng. Cơ hội học hỏi và mở rộng kỹ năng rất tốt — đầu tư vào bản thân là khoản lời nhất."
    }
  },
  {
    id: "dau", vi: "Dậu", con: "Gà", glyph: "酉", chi: 9,
    traits: ["Chỉn chu", "Thẳng thắn", "Chăm chỉ", "Tự trọng"],
    manh: "Tính kỷ luật và sự tỉ mỉ giúp bạn hoàn thành công việc với chất lượng cao.",
    yeu: "Cầu toàn, hay phê bình và đôi khi quá thẳng khiến người khác tự ái.",
    hop: ["Sửu", "Tỵ", "Thìn"], ky: ["Mão", "Tuất"],
    colors: ["Vàng", "Trắng bạc"], nums: [5, 8],
    f2026: {
      tong: 6, tinh: 6, suNghiep: 7, tien: 6,
      text: "Đây là năm để bạn sắp xếp lại công việc và tài chính. Nỗ lực của bạn sẽ được ghi nhận, nhưng hãy mềm mỏng hơn với đồng nghiệp. Tình cảm cần sự lắng nghe thay vì sửa lỗi cho nhau."
    }
  },
  {
    id: "tuat", vi: "Tuất", con: "Chó", glyph: "戌", chi: 10,
    traits: ["Trung thành", "Chính trực", "Tận tụy", "Bảo vệ"],
    manh: "Sự đáng tin và tinh thần trách nhiệm khiến bạn trở thành chỗ dựa của tập thể.",
    yeu: "Hay lo, đôi khi cứng nhắc và dễ bị tổn thương khi lòng tốt không được đền đáp.",
    hop: ["Dần", "Ngọ", "Mão"], ky: ["Thìn", "Dậu", "Mùi"],
    colors: ["Đỏ đất", "Vàng"], nums: [3, 6],
    f2026: {
      tong: 8, tinh: 8, suNghiep: 8, tien: 6,
      text: "Tuất tam hợp với Ngọ, năm nay vận khí hanh thông, đặc biệt về giao thiệp và tình cảm. Có người sẵn lòng giúp bạn vượt qua khó khăn. Tiền bạc nên chi tiêu kế hoạch, tránh cho vay mượn lớn."
    }
  },
  {
    id: "hoi", vi: "Hợi", con: "Heo", glyph: "亥", chi: 11,
    traits: ["Chân thành", "Hào phóng", "Dễ gần", "Bao dung"],
    manh: "Sự thật thà và lòng tốt tự nhiên mang lại cho bạn nhiều mối quan hệ bền vững.",
    yeu: "Dễ tin người, ngại va chạm và đôi khi buông xuôi trước khó khăn.",
    hop: ["Mão", "Mùi", "Dần"], ky: ["Tỵ", "Thân"],
    colors: ["Hồng", "Xanh ngọc"], nums: [2, 5],
    f2026: {
      tong: 7, tinh: 7, suNghiep: 7, tien: 7,
      text: "Năm nay khá cân bằng với tuổi Hợi: công việc ổn định, tài chính có tích lũy và tình cảm dễ chịu. Lời khuyên là đừng quá dễ dãi trong chuyện tiền bạc và hãy học cách nói lời từ chối một cách khéo léo."
    }
  }
];

const STEMS = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];

function animalOfYear(year) {
  return ANIMALS[((year - 4) % 12 + 12) % 12];
}

function canChiOfYear(year) {
  const stem = STEMS[((year - 4) % 10 + 10) % 10];
  return stem + " " + animalOfYear(year).vi;
}
