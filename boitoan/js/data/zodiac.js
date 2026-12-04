/* ============================================================
   zodiac.js — 12 cung hoàng đạo (dương lịch)
   ============================================================ */
const ZODIAC = [
  {
    id: "bach-duong", vi: "Bạch Dương", en: "Aries", glyph: "♈",
    start: [3, 21], end: [4, 19], element: "Lửa", ruler: "Sao Hỏa",
    desc: "Bạch Dương là ngọn lửa đầu tiên của vòng hoàng đạo: thẳng thắn, nhanh nhạy và luôn muốn là người mở đường.",
    manh: ["Dũng cảm", "Nhiệt huyết", "Quyết đoán", "Trung thực"],
    yeu: ["Nóng vội", "Thiếu kiên nhẫn", "Dễ chán"],
    love: "Yêu là lao về phía trước. Bạn cần người biết trân trọng sự chân thành và đừng bắt bạn phải đoán ý.",
    career: "Hợp với môi trường cạnh tranh, khởi nghiệp, thể thao, bán hàng — nơi bạn được tự quyết và thấy kết quả ngay.",
    colors: ["Đỏ", "Cam"], stone: "Thạch anh đỏ", nums: [1, 9]
  },
  {
    id: "kim-nguu", vi: "Kim Ngưu", en: "Taurus", glyph: "♉",
    start: [4, 20], end: [5, 20], element: "Đất", ruler: "Sao Kim",
    desc: "Kim Ngưu sống chậm mà chắc. Bạn xây dựng bằng đôi tay và giữ gìn bằng sự bền bỉ, yêu cái đẹp và những gì chạm vào được.",
    manh: ["Kiên định", "Đáng tin", "Tinh tế", "Giỏi tích lũy"],
    yeu: ["Bướng bỉnh", "Ngại thay đổi", "Dễ chiếm hữu"],
    love: "Bạn yêu bằng sự hiện diện: những bữa ăn, những buổi tối yên tĩnh, những lời hứa được giữ trọn.",
    career: "Phù hợp tài chính, nấu ăn, thiết kế, bất động sản, nghệ thuật thủ công — nơi giá trị được vun đắp lâu dài.",
    colors: ["Xanh lục", "Hồng đất"], stone: "Ngọc lục bảo", nums: [2, 6]
  },
  {
    id: "song-tu", vi: "Song Tử", en: "Gemini", glyph: "♊",
    start: [5, 21], end: [6, 20], element: "Khí", ruler: "Sao Thủy",
    desc: "Song Tử là người kể chuyện bẩm sinh: tò mò, nhanh trí, yêu ngôn từ và luôn có thêm một ý tưởng mới trong túi.",
    manh: ["Thông minh", "Hài hước", "Giao tiếp giỏi", "Linh hoạt"],
    yeu: ["Thiếu tập trung", "Hay thay đổi", "Khó đi sâu"],
    love: "Trái tim bạn cần được trò chuyện mỗi ngày. Sự im lặng kéo dài còn đáng sợ hơn một cuộc tranh luận.",
    career: "Mạnh ở viết lách, truyền thông, dạy học, công nghệ, du lịch — bất cứ đâu cần học nhanh và nói giỏi.",
    colors: ["Vàng", "Xanh cyan"], stone: "Thạch anh vàng", nums: [3, 5]
  },
  {
    id: "cu-giai", vi: "Cự Giải", en: "Cancer", glyph: "♋",
    start: [6, 21], end: [7, 22], element: "Nước", ruler: "Mặt Trăng",
    desc: "Cự Giải mang theo cả một ngôi nhà trong tim. Bạn nhạy cảm, bao dung và nhớ rất lâu những điều người khác vô tình quên.",
    manh: ["Giàu cảm xúc", "Trung thành", "Chu đáo", "Biết chăm sóc"],
    yeu: ["Dễ tổn thương", "Hay giữ trong lòng", "Phòng thủ"],
    love: "Bạn yêu bằng cách ghi nhớ từng chi tiết nhỏ. Điều bạn cần nhất là một nơi an toàn để được yếu lòng.",
    career: "Hợp với giáo dục, chăm sóc sức khỏe, tâm lý, ẩm thực, công việc gia đình — nơi sự thấu cảm là nghề.",
    colors: ["Trắng ngà", "Bạc"], stone: "Ngọc trai", nums: [2, 7]
  },
  {
    id: "su-tu", vi: "Sư Tử", en: "Leo", glyph: "♌",
    start: [7, 23], end: [8, 22], element: "Lửa", ruler: "Mặt Trời",
    desc: "Sư Tử bước vào phòng là cả căn phòng sáng lên. Bạn hào phóng, tự hào và có khả năng truyền lửa cho người khác.",
    manh: ["Tự tin", "Hào phóng", "Lãnh đạo", "Sáng tạo"],
    yeu: ["Kiêu ngạo", "Thích được khen", "Khó nhận sai"],
    love: "Bạn yêu nồng nhiệt và cần được tôn trọng. Một lời công nhận đúng lúc có thể chữa lành cả ngày dài.",
    career: "Tỏa sáng ở sân khấu, lãnh đạo, sự kiện, thời trang, giải trí — nơi bạn được nhìn thấy và dẫn dắt.",
    colors: ["Vàng kim", "Cam đất"], stone: "Hổ phách", nums: [1, 4]
  },
  {
    id: "xu-nu", vi: "Xử Nữ", en: "Virgo", glyph: "♍",
    start: [8, 23], end: [9, 22], element: "Đất", ruler: "Sao Thủy",
    desc: "Xử Nữ nhìn thấy chi tiết mà người khác bỏ qua. Bạn cẩn thận, thực tế và luôn muốn mọi thứ tốt hơn một chút.",
    manh: ["Tỉ mỉ", "Kỷ luật", "Phân tích tốt", "Hay giúp người"],
    yeu: ["Cầu toàn", "Hay lo", "Tự phê bình"],
    love: "Bạn thể hiện tình cảm bằng hành động cụ thể. Hãy học cách nói ra, vì không phải ai cũng đọc được sự quan tâm thầm lặng.",
    career: "Phù hợp y khoa, biên tập, phân tích dữ liệu, kế toán, nghiên cứu — nơi độ chính xác là tiền tệ.",
    colors: ["Xanh rêu", "Be"], stone: "Ngọc bích", nums: [5, 7]
  },
  {
    id: "thien-binh", vi: "Thiên Bình", en: "Libra", glyph: "♎",
    start: [9, 23], end: [10, 22], element: "Khí", ruler: "Sao Kim",
    desc: "Thiên Bình sinh ra để tìm sự cân bằng. Bạn duyên dáng, công bằng và nhìn được cả hai phía của mọi câu chuyện.",
    manh: ["Khéo léo", "Công bằng", "Thẩm mỹ tốt", "Biết lắng nghe"],
    yeu: ["Do dự", "Sợ xung đột", "Dễ chiều lòng người"],
    love: "Bạn yêu cái đẹp và sự hoà hợp. Điều khó nhất với bạn là nói ra điều mình thật sự muốn.",
    career: "Hợp với luật, ngoại giao, thiết kế, thời trang, quan hệ công chúng — nơi sự tinh tế và công bằng có giá trị.",
    colors: ["Hồng phấn", "Xanh nhạt"], stone: "Opal", nums: [6, 9]
  },
  {
    id: "bo-cap", vi: "Bọ Cạp", en: "Scorpio", glyph: "♏",
    start: [10, 23], end: [11, 21], element: "Nước", ruler: "Sao Diêm Vương",
    desc: "Bọ Cạp đi sâu vào mọi thứ. Bạn kín đáo, mãnh liệt và có trực giác gần như đọc được suy nghĩ của người khác.",
    manh: ["Quyết tâm", "Trực giác mạnh", "Trung thành tuyệt đối", "Tái sinh giỏi"],
    yeu: ["Ghen tuông", "Bí ẩn quá mức", "Khó tha thứ"],
    love: "Bạn yêu tất cả hoặc không yêu gì. Sự tin tưởng với bạn là cánh cửa chỉ mở một lần.",
    career: "Mạnh ở nghiên cứu, tâm lý, điều tra, y học, tài chính — nơi cần đào sâu và giữ bí mật.",
    colors: ["Đen", "Đỏ rượu"], stone: "Thạch anh khói", nums: [4, 8]
  },
  {
    id: "nhan-ma", vi: "Nhân Mã", en: "Sagittarius", glyph: "♐",
    start: [11, 22], end: [12, 21], element: "Lửa", ruler: "Sao Mộc",
    desc: "Nhân Mã là người lữ hành của vòng hoàng đạo. Bạn lạc quan, ham học hỏi và luôn tin rằng chân trời tiếp theo đẹp hơn.",
    manh: ["Lạc quan", "Rộng lượng", "Yêu tự do", "Tầm nhìn xa"],
    yeu: ["Thiếu tế nhị", "Mau chán", "Hứa nhiều hơn làm"],
    love: "Bạn cần người cùng đi chứ không phải người giữ bạn lại. Tình yêu với bạn là một cuộc phiêu lưu chung.",
    career: "Hợp với du lịch, giáo dục, xuất bản, ngoại ngữ, khởi nghiệp xã hội — nơi được học và được đi.",
    colors: ["Tím", "Xanh biển"], stone: "Ngọc lam", nums: [3, 9]
  },
  {
    id: "ma-ket", vi: "Ma Kết", en: "Capricorn", glyph: "♑",
    start: [12, 22], end: [1, 19], element: "Đất", ruler: "Sao Thổ",
    desc: "Ma Kết leo núi từng bước một. Bạn nghiêm túc, bền bỉ và tin rằng thời gian là đồng minh của người kiên trì.",
    manh: ["Kỷ luật", "Trách nhiệm", "Thực tế", "Bền bỉ"],
    yeu: ["Lạnh lùng bề ngoài", "Quá nghiêm túc", "Khó mở lòng"],
    love: "Bạn yêu chậm nhưng lâu. Một khi đã chọn, bạn xây dựng như xây nhà: chắc, bền và có thể ở cả đời.",
    career: "Phù hợp quản lý, kinh doanh, kỹ thuật, kiến trúc, nhà nước — nơi thâm niên và uy tín được đền đáp.",
    colors: ["Nâu đất", "Xám đá"], stone: "Hồng ngọc", nums: [4, 8]
  },
  {
    id: "bao-binh", vi: "Bảo Bình", en: "Aquarius", glyph: "♒",
    start: [1, 20], end: [2, 18], element: "Khí", ruler: "Sao Thiên Vương",
    desc: "Bảo Bình nhìn thế giới bằng con mắt của tương lai. Bạn độc lập, sáng tạo và quan tâm đến cộng đồng hơn là đám đông.",
    manh: ["Sáng tạo", "Độc lập", "Công bằng", "Tư duy khác biệt"],
    yeu: ["Xa cách", "Cố chấp lý trí", "Ngại ràng buộc"],
    love: "Bạn cần một người bạn tri kỷ trước khi là người yêu. Tự do không phải điều bạn đánh đổi, mà là điều bạn mang theo.",
    career: "Tỏa sáng ở công nghệ, khoa học, thiết kế, hoạt động xã hội, khởi nghiệp — nơi ý tưởng lạ được chào đón.",
    colors: ["Xanh điện", "Bạc"], stone: "Thạch anh tím", nums: [4, 7]
  },
  {
    id: "song-ngu", vi: "Song Ngư", en: "Pisces", glyph: "♓",
    start: [2, 19], end: [3, 20], element: "Nước", ruler: "Sao Hải Vương",
    desc: "Song Ngư là giấc mơ hoá thành người. Bạn giàu trí tưởng tượng, thấu cảm và cảm nhận được những điều người khác không nói ra.",
    manh: ["Thấu cảm", "Sáng tạo", "Bao dung", "Trực giác nhạy"],
    yeu: ["Dễ mơ mộng", "Khó nói không", "Hay trốn tránh"],
    love: "Bạn yêu bằng cả linh hồn. Hãy nhớ rằng một tình yêu đẹp cũng cần bờ bến, không chỉ là biển mộng.",
    career: "Hợp với nghệ thuật, âm nhạc, viết lách, tâm lý, chăm sóc, phim ảnh — nơi cảm xúc là nguyên liệu chính.",
    colors: ["Xanh ngọc", "Tím nhạt"], stone: "Ngọc mắt mèo", nums: [2, 7]
  }
];

const ZODIAC_BY_START = ZODIAC.slice().sort((a, b) =>
  (a.start[0] * 100 + a.start[1]) - (b.start[0] * 100 + b.start[1])
);

/* Nhận {d, m, y} từ parseDMY() → cung hoàng đạo tương ứng */
function zodiacSignOf(dob) {
  const key = dob.m * 100 + dob.d;
  let found = null;
  ZODIAC_BY_START.forEach((sign) => {
    if (key >= sign.start[0] * 100 + sign.start[1]) found = sign;
  });
  return found || ZODIAC.find((sign) => sign.id === "ma-ket");
}
