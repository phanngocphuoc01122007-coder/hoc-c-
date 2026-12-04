/* ============================================================
   career.js — hồ sơ sự nghiệp theo số chủ đạo, giai đoạn, vận 2026
   ============================================================ */
const CAREER_PATHS = [
  {
    n: 1, title: "Người Mở Đường",
    keywords: ["Tiên phong", "Tự chủ", "Quyết đoán"],
    desc: "Sự nghiệp của bạn không hợp với việc chờ người khác vạch sẵn đường. Bạn phát triển nhanh nhất khi được giao một vùng đất trống và đủ quyền tự quyết trong đó.",
    strengths: "Biến ý tưởng thành hành động nhanh, dám nhận trách nhiệm, có khả năng kéo người khác cùng tin vào hướng đi của mình.",
    blind: "Dễ chán khi mọi thứ đi vào khuôn khổ, và có thể vô tình bỏ qua người chậm hơn mình.",
    style: "Bạn làm việc tốt nhất với mục tiêu rõ ràng và quyền tự quyết cao; họp nhiều nhưng không đi đến đâu sẽ rút cạn bạn.",
    money: "Thu nhập của bạn thường gắn với kết quả và mức độ dám chịu rủi ro, không phải với số giờ ngồi văn phòng.",
    step: "Chọn một dự án nhỏ có thể hoàn thành trong 30 ngày và biến nó thành bằng chứng năng lực của bạn.",
    fields: ["Khởi nghiệp", "Quản lý dự án", "Kinh doanh", "Sáng tạo độc lập"]
  },
  {
    n: 2, title: "Người Kết Nối",
    keywords: ["Đồng cảm", "Cộng tác", "Tinh tế"],
    desc: "Bạn là người khiến một tập thể vận hành trơn tru mà ít ai để ý. Sự nghiệp bền nhất của bạn đến từ các mối quan hệ được xây bằng sự tin cậy, không phải bằng phô trương.",
    strengths: "Lắng nghe tốt, đọc được cảm xúc của người khác, giỏi hoà giải và biến một nhóm rời rạc thành một đội.",
    blind: "Ngại va chạm nên có thể im lặng quá lâu, rồi ôm bực bội vào người.",
    style: "Bạn cần môi trường hợp tác và một người đồng hành đủ tin cậy; cạnh tranh nội bộ độc hại sẽ làm bạn kiệt sức.",
    money: "Giá trị của bạn nằm ở sự ổn định và lòng tin — thu nhập tăng khi bạn được giao những việc cần giữ người, giữ khách.",
    step: "Trong tuần này, hãy chủ động nói ra một điều bạn đã giữ trong lòng với đồng nghiệp hoặc cấp trên.",
    fields: ["Nhân sự", "Tư vấn", "Chăm sóc khách hàng", "Giáo dục"]
  },
  {
    n: 3, title: "Người Truyền Lửa",
    keywords: ["Biểu đạt", "Sáng tạo", "Kết nối"],
    desc: "Bạn có thứ mà nhiều người phải học rất lâu: khả năng khiến một ý tưởng bình thường trở nên hấp dẫn. Sự nghiệp của bạn lớn lên mỗi khi bạn được nói, được viết, được tạo ra.",
    strengths: "Giao tiếp cuốn hút, giàu ý tưởng, biết kể câu chuyện và tạo không khí tích cực cho cả nhóm.",
    blind: "Cảm hứng đến nhanh đi cũng nhanh; bạn dễ mở nhiều việc hơn số việc mình đóng lại.",
    style: "Bạn cần sự đa dạng và những dự án có khán giả; công việc lặp lại không có câu chuyện sẽ bào mòn bạn.",
    money: "Thu nhập của bạn gắn với khả năng lan toả: nội dung, thương hiệu, khách hàng và những gì bạn truyền cảm hứng.",
    step: "Chọn một ý tưởng đang dang dở, đặt hạn chót 2 tuần và công khai nó với một người sẽ nhắc bạn.",
    fields: ["Marketing", "Truyền thông", "Viết & nội dung", "Thiết kế"]
  },
  {
    n: 4, title: "Người Xây Nền",
    keywords: ["Kỷ luật", "Bền bỉ", "Đáng tin"],
    desc: "Bạn là người biến ý tưởng thành hệ thống. Những nơi cần sự chính xác, trách nhiệm và kết quả đo được sẽ là nơi bạn toả sáng.",
    strengths: "Tổ chức tốt, giữ cam kết, nhìn ra lỗ hổng trong kế hoạch và xây được nền móng cho người khác làm tiếp.",
    blind: "Có thể bám vào cách làm cũ quá lâu, hoặc tự đặt tiêu chuẩn cao đến mức không ai theo kịp.",
    style: "Bạn phát triển trong môi trường có quy trình rõ ràng; hỗn loạn kéo dài sẽ khiến bạn mất kiên nhẫn.",
    money: "Bạn kiếm tiền bằng sự ổn định và chuyên môn sâu — thu nhập tăng đều nhưng bền hơn nhiều kiểu may mắn.",
    step: "Hãy biến một việc bạn làm lặp lại mỗi tuần thành checklist hoặc công cụ nhỏ, để bớt đi một phần gánh nặng.",
    fields: ["Kỹ thuật", "Tài chính – kế toán", "Vận hành", "Kiến trúc – xây dựng"]
  },
  {
    n: 5, title: "Người Tự Do",
    keywords: ["Linh hoạt", "Tò mò", "Chuyển động"],
    desc: "Bạn học nhanh hơn khi được trải nghiệm, và sự nghiệp của bạn hiếm khi đi theo một đường thẳng. Đó không phải điểm yếu — đó là cách bạn tích luỹ lợi thế.",
    strengths: "Thích nghi cực nhanh, giao tiếp rộng, dám thử điều mới và có khiếu bán hàng hoặc thuyết phục tự nhiên.",
    blind: "Dễ bỏ dở khi hết hứng, và có thể nhảy việc để trốn một vấn đề mà lẽ ra nên học cách xử lý.",
    style: "Bạn cần sự đa dạng, di chuyển và quyền thử nghiệm; ghế văn phòng cố định quá lâu sẽ làm bạn mất năng lượng.",
    money: "Thu nhập của bạn thường đến từ nhiều nguồn và giai đoạn bùng nổ; hãy học cách giữ lại phần dư cho mùa ít việc.",
    step: "Chọn một kỹ năng bạn đã bắt đầu học dở và cam kết 20 phút mỗi ngày trong 21 ngày tới.",
    fields: ["Kinh doanh – bán hàng", "Du lịch – sự kiện", "Truyền thông", "Công việc tự do"]
  },
  {
    n: 6, title: "Người Che Chở",
    keywords: ["Trách nhiệm", "Tận tâm", "Thẩm mỹ"],
    desc: "Bạn làm việc bằng cảm giác có ích. Công việc chỉ thật sự nuôi dưỡng bạn khi bạn thấy mình đang làm điều tốt cho ai đó, không chỉ hoàn thành chỉ tiêu.",
    strengths: "Tận tâm, đáng tin, có gu thẩm mỹ và tạo được cảm giác an toàn cho khách hàng hay đồng nghiệp.",
    blind: "Ôm đồm vì sợ người khác thất vọng, rồi đến lúc kiệt sức mới nhận ra mình chưa từng nói không.",
    style: "Bạn cần môi trường tôn trọng con người và có ý nghĩa; văn hoá chỉ nhìn số liệu sẽ làm bạn lạc lõng.",
    money: "Thu nhập của bạn gắn với sự tận tâm và chất lượng; đừng định giá thấp điều bạn làm chỉ vì nó trông nhẹ nhàng.",
    step: "Hãy liệt kê ba việc bạn đang gánh cho người khác, và chọn một việc để trả lại hoặc đàm phán lại.",
    fields: ["Giáo dục", "Y tế – chăm sóc", "Dịch vụ – nhà hàng", "Thiết kế nội thất"]
  },
  {
    n: 7, title: "Người Phân Tích",
    keywords: ["Chiều sâu", "Nghiên cứu", "Trực giác"],
    desc: "Bạn không cần ồn ào để chứng minh năng lực. Giá trị của bạn nằm ở những kết luận sâu mà người khác không đủ kiên nhẫn để tìm ra.",
    strengths: "Tư duy logic, tập trung sâu, đặt câu hỏi đúng và nhìn thấy quy luật phía sau dữ liệu.",
    blind: "Cầu toàn và kín đáo; bạn có thể giữ ý tưởng quá lâu vì sợ nó chưa đủ hoàn hảo.",
    style: "Bạn cần thời gian tập trung không bị ngắt quãng và sự tự do trong cách giải quyết vấn đề.",
    money: "Thu nhập của bạn đến từ chuyên môn hiếm và khả năng giải quyết vấn đề khó; càng đào sâu, bạn càng khó thay thế.",
    step: "Chia sẻ một ý tưởng đang ấp ủ với một người tin cậy trong tuần này — phản hồi sẽ giúp nó trưởng thành.",
    fields: ["Nghiên cứu", "Công nghệ – dữ liệu", "Phân tích", "Viết chuyên sâu"]
  },
  {
    n: 8, title: "Người Điều Hành",
    keywords: ["Tham vọng", "Quản trị", "Kết quả"],
    desc: "Bạn có bản năng nhìn ra nguồn lực, con số và cánh cửa cần mở. Sự nghiệp của bạn lớn lên khi bạn được trao quyền điều hành, không phải chỉ làm theo.",
    strengths: "Tư duy chiến lược, quyết đoán, biết cân đối lợi ích và có sức chịu áp lực cao.",
    blind: "Dễ đặt kết quả lên trên con người, và có thể tự tạo áp lực đến mức quên mất mình cũng cần được nghỉ.",
    style: "Bạn cần mục tiêu lớn, thước đo rõ ràng và quyền ra quyết định; công việc không có đường tiến sẽ nhanh chóng làm bạn chán.",
    money: "Thu nhập của bạn thường gắn với trách nhiệm và quy mô ảnh hưởng; đừng đánh đổi sức khoẻ dài hạn cho một mùa bùng nổ.",
    step: "Chọn một mục tiêu 90 ngày có số liệu đo được, rồi chia nó thành ba cột mốc 30 ngày.",
    fields: ["Quản trị", "Tài chính – đầu tư", "Kinh doanh", "Bất động sản"]
  },
  {
    n: 9, title: "Người Cống Hiến",
    keywords: ["Tầm nhìn", "Nhân ái", "Rộng lượng"],
    desc: "Bạn làm việc tốt nhất khi kết quả có thể chạm đến con người. Ý nghĩa với bạn không phải phần thưởng thêm, mà là nhiên liệu chính của sự nghiệp.",
    strengths: "Nhìn xa, giàu lòng trắc ẩn, truyền được cảm hứng và giỏi kết nối những người cùng lý tưởng.",
    blind: "Khó nói không, dễ nhận việc không thuộc về mình và cho đi nhiều hơn khả năng hồi phục.",
    style: "Bạn cần công việc có ý nghĩa xã hội và đội nhóm tôn trọng giá trị con người.",
    money: "Thu nhập của bạn thường đến từ những nơi coi trọng tác động dài hạn; hãy học cách định giá công sức của mình công bằng.",
    step: "Đặt một giới hạn rõ ràng cho công việc thiện nguyện hoặc việc giúp người, để bạn còn năng lượng cho con đường chính.",
    fields: ["Giáo dục", "Phi lợi nhuận – cộng đồng", "Nghệ thuật", "Tư vấn – huấn luyện"]
  },
  {
    n: 11, title: "Người Truyền Cảm Hứng",
    keywords: ["Trực giác", "Ảnh hưởng", "Nhạy cảm"],
    desc: "Số 11 mang năng lượng của người soi sáng đường đi cho người khác. Bạn nhạy với những điều chưa nói ra, và chính sự nhạy cảm đó là vũ khí nghề nghiệp của bạn.",
    strengths: "Trực giác mạnh, khả năng truyền cảm hứng, nhìn ra tiềm năng của người khác trước khi họ thấy.",
    blind: "Nhạy cảm quá mức với đánh giá bên ngoài; bạn có thể nghi ngờ chính mình ngay trước một bước tiến lớn.",
    style: "Bạn cần môi trường cho phép thử nghiệm ý tưởng và tôn trọng yếu tố cảm xúc trong công việc.",
    money: "Thu nhập của bạn gắn với uy tín cá nhân và khả năng truyền đạt; hãy xây thương hiệu của mình một cách bền bỉ.",
    step: "Ghi lại ba lần trong quá khứ trực giác của bạn đúng, và dùng nó làm bằng chứng khi bạn bắt đầu tự nghi ngờ.",
    fields: ["Diễn giả – huấn luyện", "Tâm lý", "Sáng tạo nội dung", "Giáo dục truyền cảm hứng"]
  },
  {
    n: 22, title: "Người Kiến Tạo",
    keywords: ["Tầm vóc", "Hệ thống", "Di sản"],
    desc: "Số 22 là người xây những thứ lớn hơn một dự án cá nhân. Bạn có thể vừa mơ lớn vừa đủ thực tế để biến giấc mơ thành hệ thống.",
    strengths: "Tư duy hệ thống, khả năng tổ chức quy mô lớn, biến tầm nhìn thành kế hoạch nhiều tầng.",
    blind: "Tự tạo áp lực phải làm điều gì đó thật lớn, rồi trì hoãn vì sợ nó chưa đủ tầm.",
    style: "Bạn cần những dự án dài hơi có ý nghĩa và đội ngũ đủ giỏi để cùng xây.",
    money: "Thu nhập của bạn đến từ quy mô và độ bền của hệ thống bạn tạo ra; hãy nghĩ theo tài sản, không chỉ theo lương.",
    step: "Chọn một dự án dài hạn và viết ra phiên bản nhỏ nhất có thể hoàn thành trong 90 ngày.",
    fields: ["Kiến trúc – quy hoạch", "Quản lý dự án lớn", "Công nghệ", "Tổ chức – vận hành"]
  },
  {
    n: 33, title: "Người Chữa Lành",
    keywords: ["Nuôi dưỡng", "Cống hiến", "Truyền đạt"],
    desc: "Số 33 là năng lượng của người thầy và người chữa lành. Sự nghiệp của bạn có sức nặng nhất khi bạn giúp người khác trưởng thành hoặc cảm thấy được hiểu.",
    strengths: "Kiên nhẫn, giàu lòng thương, giỏi truyền đạt và tạo được không gian an toàn cho người khác.",
    blind: "Dễ hy sinh bản thân quá mức và nhận về ít hơn những gì mình xứng đáng.",
    style: "Bạn cần công việc có chiều sâu con người và văn hoá biết ghi nhận sự tận tâm.",
    money: "Thu nhập của bạn gắn với sự tin cậy và tác động đến con người; hãy xây các dịch vụ có giá trị rõ ràng thay vì cho đi vô điều kiện.",
    step: "Hãy tính đúng chi phí công sức cho một việc bạn thường làm miễn phí, và thử đề xuất mức giá công bằng cho nó.",
    fields: ["Giáo dục – đào tạo", "Y tế – chăm sóc", "Công tác cộng đồng", "Trị liệu nghệ thuật"]
  }
];

const CAREER_PHASES = [
  {
    id: "tim-viec", label: "Đang tìm việc",
    focus: "Bạn đang ở giai đoạn gieo hạt — điều quan trọng không phải là nộp thật nhiều, mà là để đúng người nhìn thấy bạn.",
    advice: "Hãy thu hẹp mục tiêu vào một loại công việc và một câu chuyện nghề nghiệp rõ ràng. Nhà tuyển dụng không cần biết mọi thứ bạn từng làm; họ cần thấy bạn phù hợp với vấn đề của họ.",
    steps: [
      "Viết lại CV theo kết quả, không chỉ liệt kê nhiệm vụ.",
      "Mỗi tuần chủ động nhắn hai người trong ngành, không chờ tin tuyển dụng.",
      "Luyện một câu trả lời 60 giây về điều bạn muốn làm tiếp theo."
    ]
  },
  {
    id: "dang-lam", label: "Đang đi làm",
    focus: "Bạn đã có chỗ đứng — bây giờ là lúc chuyển từ 'làm tốt việc được giao' sang 'được nhìn thấy giá trị mình tạo ra'.",
    advice: "Đừng chờ đến kỳ đánh giá để nói về đóng góp của mình. Hãy ghi lại kết quả, chủ động nhận một việc quan trọng và giữ ranh giới để không bị cuốn vào việc của người khác.",
    steps: [
      "Mỗi tuần ghi lại một kết quả cụ thể bạn đã tạo ra.",
      "Chọn một người có thể nâng đỡ bạn và xây quan hệ đều đặn.",
      "Đàm phán lại một ranh giới công việc đang làm bạn kiệt sức."
    ]
  },
  {
    id: "chuyen-huong", label: "Muốn chuyển hướng",
    focus: "Bạn không cần vứt bỏ quá khứ để bắt đầu lại. Mọi kỹ năng bạn đã có đều có thể trở thành cầu nối nếu bạn đặt nó đúng chỗ.",
    advice: "Hãy thử hướng mới ở quy mô nhỏ trước khi nhảy hẳn: một dự án phụ, một khoá học, một cuộc trò chuyện với người đang làm nghề đó. Bằng chứng nhỏ sẽ giảm nỗi sợ rất nhiều.",
    steps: [
      "Liệt kê ba kỹ năng cũ có thể chuyển sang hướng mới.",
      "Dành 30 ngày thử một dự án nhỏ trong lĩnh vực mới.",
      "Nói chuyện với hai người đã chuyển hướng thành công trước khi quyết định."
    ]
  },
  {
    id: "khoi-nghiep", label: "Ấp ủ khởi nghiệp",
    focus: "Ý tưởng của bạn đang cần được thử với người thật, không phải được hoàn thiện thêm trong đầu bạn.",
    advice: "Hãy tìm một khách hàng đầu tiên trước khi xây mọi thứ. Dòng tiền và phản hồi thật sẽ dạy bạn nhiều hơn một kế hoạch kinh doanh hoàn hảo.",
    steps: [
      "Nói chuyện với năm người có thể gặp đúng vấn đề bạn giải quyết.",
      "Bán một phiên bản tối giản trước khi hoàn thiện sản phẩm.",
      "Tính chi phí sống tối thiểu cho 6 tháng và tách nó khỏi tiền kinh doanh."
    ]
  }
];

const CAREER_OUTLOOK = {
  good: [
    "Năm 2026 mở ra một cửa sổ thuận lợi cho bạn: những việc từng bị trì hoãn có thể được đẩy về phía trước nếu bạn chủ động đề xuất.",
    "Năng lượng năm nay nghiêng về phát triển — một lời mời hợp tác hoặc một dự án mới có thể đến từ nơi bạn quen biết.",
    "Đây là năm bạn dễ được nhìn thấy hơn bạn nghĩ, nên hãy chuẩn bị sẵn một câu chuyện nghề nghiệp rõ ràng.",
    "Vận sự nghiệp năm 2026 khá sáng: hãy chọn một mục tiêu lớn và tiến đều, thay vì mở quá nhiều hướng cùng lúc."
  ],
  mid: [
    "Năm 2026 là năm của những bước đều. Không có cú nhảy thần kỳ, nhưng mỗi tháng đi đúng một bước sẽ tạo khác biệt rõ rệt.",
    "Vận sự nghiệp năm nay ở mức ổn: hãy dùng thời gian này để củng cố nền tảng và dọn dẹp những việc còn treo.",
    "2026 không đòi bạn phải nhanh, chỉ đòi bạn kiên định. Một kỹ năng được luyện đều sẽ mở cửa vào cuối năm.",
    "Năm nay phù hợp để tái cấu trúc cách làm việc hơn là lao vào dự án mới; hãy tối ưu trước khi mở rộng."
  ],
  care: [
    "Năm 2026 cần sự thận trọng: đừng quyết định nhảy việc hay đầu tư lớn trong lúc cảm xúc đang bất ổn.",
    "Vận sự nghiệp năm nay có vài đoạn gập ghềnh — hãy đọc kỹ hợp đồng, giữ tiền dự phòng và tránh hứa quá nhiều.",
    "Đây là năm nên bảo vệ năng lượng. Một công việc không tệ, nhưng bạn cần học cách nói không với những việc không thuộc về mình.",
    "Năm 2026 nhắc bạn phân biệt giữa mệt mỏi và mất phương hướng; hãy nghỉ đủ trước khi đưa ra quyết định lớn."
  ]
};

function careerPathOf(n) {
  return CAREER_PATHS.find((item) => item.n === n) ||
    CAREER_PATHS.find((item) => item.n === 9);
}

function careerPhaseOf(id) {
  return CAREER_PHASES.find((item) => item.id === id) || CAREER_PHASES[1];
}
