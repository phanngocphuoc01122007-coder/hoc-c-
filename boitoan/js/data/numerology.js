/* ============================================================
   numerology.js — thần số học Pythagoras: 1-9 và 11, 22, 33
   ============================================================ */
const NUMEROLOGY = [
  {
    n: 1, title: "Người Tiên Phong", keywords: ["Lãnh đạo", "Độc lập", "Khởi đầu"],
    desc: "Số 1 là khởi nguồn. Bạn được sinh ra để mở đường, tự quyết và đứng mũi chịu sào khi người khác còn do dự.",
    manh: "Tự tin, ý chí mạnh, dám nghĩ dám làm và có sức hút tự nhiên khiến người khác đi theo.",
    thach: "Học cách lắng nghe và chia sẻ quyền quyết định — không phải lúc nào cũng cần một mình gánh cả con đường.",
    suNghiep: "Khởi nghiệp, quản lý, bán hàng, thể thao, lĩnh vực sáng tạo độc lập.",
    tinhYeu: "Bạn yêu nồng nhiệt nhưng cần không gian riêng. Người hợp với bạn là người ngưỡng mộ chí tiến thủ của bạn mà không cạnh tranh.",
    loiKhuyen: "Đi trước là bản năng, nhưng hãy nhớ ngoái lại để cùng đi."
  },
  {
    n: 2, title: "Người Kết Nối", keywords: ["Hoà giải", "Nhạy cảm", "Cộng tác"],
    desc: "Số 2 là chiếc cầu nối. Bạn cảm nhận được rung động của người khác và có tài biến xung đột thành đối thoại.",
    manh: "Khéo léo, kiên nhẫn, tinh tế và đáng tin — người ta thường tìm đến bạn khi cần được lắng nghe.",
    thach: "Đừng để nhu cầu của người khác lấn át nhu cầu của chính mình; nói 'không' cũng là một cách yêu thương.",
    suNghiep: "Tư vấn, nhân sự, chăm sóc khách hàng, ngoại giao, giáo dục, nghệ thuật.",
    tinhYeu: "Bạn là người yêu dịu dàng và hết lòng. Hãy chọn người biết đáp lại sự tinh tế của bạn thay vì xem đó là điều hiển nhiên.",
    loiKhuyen: "Sự dịu dàng của bạn là sức mạnh, nhưng cần có giới hạn để được trân trọng."
  },
  {
    n: 3, title: "Người Sáng Tạo", keywords: ["Biểu đạt", "Lạc quan", "Kết nối"],
    desc: "Số 3 là nụ cười của vũ trụ. Bạn có tài diễn đạt, truyền cảm hứng và làm mọi thứ xung quanh trở nên sống động hơn.",
    manh: "Hài hước, giao tiếp giỏi, giàu trí tưởng tượng và dễ tạo thiện cảm ở lần gặp đầu tiên.",
    thach: "Cảm hứng đến nhanh đi cũng nhanh — hãy tập trung vào một việc đến cùng trước khi mở việc mới.",
    suNghiep: "Viết lách, truyền thông, giải trí, thiết kế, dạy học, marketing.",
    tinhYeu: "Bạn yêu vui vẻ và cần được trò chuyện. Người yêu lý tưởng là người biết cười cùng bạn và không hiểu lầm sự thân thiện của bạn.",
    loiKhuyen: "Kể câu chuyện của mình, nhưng cũng hãy lắng nghe câu chuyện của người khác."
  },
  {
    n: 4, title: "Người Xây Nền", keywords: ["Kỷ luật", "Thực tế", "Bền vững"],
    desc: "Số 4 là nền móng. Bạn tin vào quy trình, sự chăm chỉ và những kết quả được đo đếm bằng thời gian.",
    manh: "Đáng tin, trách nhiệm, kiên trì và giỏi biến ý tưởng thành kế hoạch cụ thể.",
    thach: "Đôi khi bạn quá cứng nhắc với nguyên tắc của mình; hãy để cho sự linh hoạt và trực giác có chỗ đứng.",
    suNghiep: "Kế toán, kiến trúc, kỹ thuật, xây dựng, quản lý dự án, luật.",
    tinhYeu: "Bạn yêu bằng sự cam kết và những hành động thiết thực. Hãy nhớ rằng lãng mạn cũng cần được xây dựng mỗi ngày.",
    loiKhuyen: "Ngôi nhà bền nhất là ngôi nhà có cửa sổ để gió lùa vào."
  },
  {
    n: 5, title: "Người Tự Do", keywords: ["Tự do", "Trải nghiệm", "Thay đổi"],
    desc: "Số 5 là cơn gió. Bạn tò mò, thích trải nghiệm và học hỏi nhanh hơn hầu hết mọi người xung quanh.",
    manh: "Linh hoạt, can đảm, giao tiếp tốt và dễ thích nghi với hoàn cảnh mới.",
    thach: "Đừng đánh đổi sự ổn định dài hạn lấy cảm giác phấn khích ngắn hạn; hãy học cách gắn bó với điều mình đã chọn.",
    suNghiep: "Du lịch, kinh doanh, truyền thông, bán hàng, thể thao, công việc tự do.",
    tinhYeu: "Bạn yêu sôi nổi và ghét sự gò bó. Người đồng hành lý tưởng là người cùng bạn khám phá thế giới mà không trói buộc bạn.",
    loiKhuyen: "Tự do thật sự không phải là không ràng buộc, mà là chọn đúng điều để gắn bó."
  },
  {
    n: 6, title: "Người Che Chở", keywords: ["Yêu thương", "Trách nhiệm", "Gia đình"],
    desc: "Số 6 là vòng tay. Bạn quan tâm, chăm sóc và cảm thấy có trách nhiệm với hạnh phúc của những người mình yêu.",
    manh: "Ấm áp, tận tâm, có gu thẩm mỹ và tạo được cảm giác an toàn cho người khác.",
    thach: "Đừng bao bọc quá mức hay gánh vác thay người khác; buông tay đúng lúc cũng là một cách yêu.",
    suNghiep: "Giáo dục, y tế, tâm lý, ẩm thực, thiết kế nội thất, công tác xã hội.",
    tinhYeu: "Bạn yêu bằng sự chăm sóc. Hãy chọn người biết trân trọng và đáp lại, thay vì chỉ nhận.",
    loiKhuyen: "Chăm sóc bản thân trước, để vòng tay bạn không cạn năng lượng."
  },
  {
    n: 7, title: "Nhà Tư Tưởng", keywords: ["Chiêm nghiệm", "Trí tuệ", "Nội tâm"],
    desc: "Số 7 là người tìm kiếm sự thật. Bạn thích đào sâu, đặt câu hỏi và cảm thấy bình yên trong những khoảng lặng.",
    manh: "Sâu sắc, phân tích tốt, trực giác nhạy và có khả năng tập trung vào những điều người khác bỏ qua.",
    thach: "Đừng để sự kín đáo thành bức tường; hãy cho người thân cơ hội hiểu bạn.",
    suNghiep: "Nghiên cứu, khoa học, công nghệ, triết học, phân tích dữ liệu, tâm linh.",
    tinhYeu: "Bạn cần một người hiểu giá trị của sự yên tĩnh. Tình yêu của bạn sâu, chỉ là không ồn ào.",
    loiKhuyen: "Câu trả lời lớn nhất đôi khi nằm trong sự kết nối, không chỉ trong suy nghĩ một mình."
  },
  {
    n: 8, title: "Nhà Lãnh Đạo", keywords: ["Quyền lực", "Thành tựu", "Cân bằng"],
    desc: "Số 8 là biểu tượng của sự cân bằng giữa cho và nhận. Bạn có tham vọng, bản lĩnh và duyên với tiền bạc, quản trị.",
    manh: "Quyết đoán, giỏi tổ chức, chịu áp lực tốt và có tầm nhìn về kết quả.",
    thach: "Cẩn thận kẻo đặt giá trị bản thân vào thành tích; học cách tận hưởng mà không cần chứng minh.",
    suNghiep: "Kinh doanh, tài chính, quản trị, bất động sản, luật, lãnh đạo tổ chức.",
    tinhYeu: "Bạn yêu bằng sự che chở và trách nhiệm. Hãy nhớ rằng người yêu cần sự hiện diện của bạn hơn là những món quà.",
    loiKhuyen: "Thành công bền vững là thành công có người cùng chia sẻ."
  },
  {
    n: 9, title: "Người Nhân Ái", keywords: ["Bao dung", "Lý tưởng", "Cống hiến"],
    desc: "Số 9 là vòng tròn khép kín của lòng nhân ái. Bạn có tầm nhìn rộng, thương người và mong thế giới tốt đẹp hơn.",
    manh: "Vị tha, giàu lòng trắc ẩn, có sức truyền cảm hứng và khả năng nhìn thấy bức tranh lớn.",
    thach: "Đừng ôm quá nhiều nỗi buồn của người khác; cho đi cũng cần có chừng mực để bạn không cạn kiệt.",
    suNghiep: "Giáo dục, từ thiện, nghệ thuật, y tế, ngoại giao, tổ chức phi lợi nhuận.",
    tinhYeu: "Bạn yêu rộng lượng và bao dung. Người phù hợp là người cùng bạn san sẻ lý tưởng sống.",
    loiKhuyen: "Hãy là ánh sáng, nhưng đừng quên nạp dầu cho chính mình."
  },
  {
    n: 11, title: "Người Truyền Cảm Hứng", keywords: ["Trực giác", "Lý tưởng", "Tầm nhìn"], master: true,
    desc: "Số 11 là con số chủ đạo đặc biệt (1+1). Bạn có trực giác mạnh, sự nhạy cảm tinh tế và khả năng truyền cảm hứng cho tập thể.",
    manh: "Nhạy bén, có sức hút tinh thần, nhìn thấy tiềm năng ở người khác và ở tương lai.",
    thach: "Áp lực của sự nhạy cảm rất lớn — hãy học cách neo mình vào thực tại và bảo vệ năng lượng của bản thân.",
    suNghiep: "Truyền cảm hứng, giảng dạy, nghệ thuật, tâm lý, lãnh đạo tinh thần, sáng tạo.",
    tinhYeu: "Bạn yêu sâu sắc và cần sự đồng điệu tâm hồn. Một mối quan hệ hời hợt sẽ khiến bạn nhanh chóng kiệt sức.",
    loiKhuyen: "Trực giác là món quà, nhưng hành động mới là điều biến nó thành hiện thực."
  },
  {
    n: 22, title: "Kiến Trúc Sư Vĩ Đại", keywords: ["Tầm nhìn lớn", "Thực thi", "Di sản"], master: true,
    desc: "Số 22 là con số của người xây dựng những điều lớn lao. Bạn kết hợp được giấc mơ của 11 với đôi tay của 4.",
    manh: "Tầm nhìn xa, tổ chức giỏi, kiên định và có khả năng biến lý tưởng thành công trình cụ thể.",
    thach: "Đừng để quy mô ước mơ làm bạn tê liệt; hãy chia nhỏ thành từng viên gạch mỗi ngày.",
    suNghiep: "Kiến trúc, quản lý dự án lớn, kinh doanh, công nghệ, xây dựng cộng đồng.",
    tinhYeu: "Bạn yêu có trách nhiệm và hướng đến lâu dài. Hãy nhớ dành thời gian cho hiện tại, không chỉ cho kế hoạch.",
    loiKhuyen: "Bạn không cần xây cả thế giới — chỉ cần xây đúng một điều có ý nghĩa."
  },
  {
    n: 33, title: "Người Thầy Tâm Linh", keywords: ["Chữa lành", "Dạy dỗ", "Vị tha"], master: true,
    desc: "Số 33 là con số hiếm, kết hợp trái tim của 6 với trực giác của 11. Bạn sinh ra để chữa lành và nâng đỡ người khác.",
    manh: "Vị tha, thấu cảm sâu sắc, có khả năng dạy dỗ và truyền cảm hứng bằng chính cách sống của mình.",
    thach: "Học cách nhận lại và đặt ranh giới; sứ mệnh chăm sóc không có nghĩa là hy sinh bản thân.",
    suNghiep: "Giáo dục, tâm lý trị liệu, y tế, cộng đồng, nghệ thuật chữa lành.",
    tinhYeu: "Bạn yêu như chăm sóc một khu vườn. Hãy chọn người biết tưới lại cho khu vườn của bạn.",
    loiKhuyen: "Lòng tốt không cần được đền đáp, nhưng bạn cần được yêu thương."
  }
];
