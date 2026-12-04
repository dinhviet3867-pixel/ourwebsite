/* ====== SỬA NỘI DUNG Ở ĐÂY (dùng chung cho index.html và member.html) ====== */
const DATA = {
  teamName: "Nhóm 9",
  teamAlias: "The Flexperts",
  tagline: "Giao thông · Nhóm 9 · Kỹ năng mềm",
  headline: ["Mũ Chất", "Lái Chuẩn"],
  about: "Nhóm 9 gồm 5 bạn được giao cho sứ mệnh quan trọng là mang đến hiểu biết, nâng cao nhận thức cho mọi người về tầm quan trọng của AN TOÀN GIAO THÔNG.",
  facts: [
    { k: "Tên nhóm", v: "Nhóm 09 · The Flexperts" },
    { k: "Học phần", v: "Kỹ năng mềm · Lớp 26C03" },
    { k: "Số thành viên", v: "5 bạn, 1 nhóm trưởng" },
    { k: "Lịch họp", v: "Thứ Sáu hằng tuần trên Discord" },
    { k: "Kênh thông báo", v: "Zalo, phản hồi trong 24 giờ" },
    { k: "Đề tài", v: "An toàn giao thông" }
  ],
  values: ["Trách nhiệm", "Năng nổ", "Đoàn kết", "Chủ động chia sẻ", "Hòa đồng, vui vẻ"],

  members: [
    {
      id: "phan-quoc-viet", name: "Phan Quốc Việt", mssv: "26127505", email: "pqviet2611@clc.fitus.edu.vn",
      img: "assets/members/phan-quoc-viet.jpg", photo: "assets/members/phan-quoc-viet-full.jpg", role: "Nhóm trưởng",
      nickname: "Người truyền lửa",
      traits: ["Quyết đoán", "Có trách nhiệm", "Truyền cảm hứng", "Bao quát"],
      bio: "Việt là người giữ nhịp cho cả nhóm: luôn nắm rõ tiến độ, chia việc rõ ràng và là người đầu tiên lên tiếng khi cả nhóm chững lại. Bên ngoài thì nghiêm túc, nhưng khi họp thì hay pha trò để không khí bớt căng.",
      strengths: ["Lên kế hoạch và đôn đốc tiến độ", "Đưa ra quyết định khi nhóm còn phân vân", "Giữ tinh thần cả nhóm luôn tích cực"],
      quote: "Việc gì khó thì chia nhỏ ra, làm cùng nhau là xong."
    },
    {
      id: "to-hoang-chau", name: "Tô Hoàng Châu", mssv: "26127059", email: "chauto156@gmail.com",
      img: "assets/members/to-hoang-chau.jpg", photo: "assets/members/to-hoang-chau-full.jpg", role: "Thành viên",
      nickname: "Nhà ý tưởng",
      traits: ["Sáng tạo", "Lạc quan", "Nhanh nhạy", "Thích thử cái mới"],
      bio: "Châu là “máy phát ý tưởng” của nhóm. Mỗi buổi họp Châu thường mang tới vài hướng đi mới lạ, từ cách trình bày slide đến cách kể câu chuyện về sản phẩm, và không ngại bị phản biện để ý tưởng tốt hơn.",
      strengths: ["Đề xuất ý tưởng và concept sản phẩm", "Làm nội dung truyền thông dễ nhớ", "Mang năng lượng vui vẻ cho nhóm"],
      quote: "Cứ nói ra đi, ý tưởng nào cũng có thể thành ý hay."
    },
    {
      id: "to-nguyen-thien-minh", name: "Tô Nguyễn Thiên Minh", mssv: "26127292", email: "tntminh2619@clc.fitus.edu.vn",
      img: "assets/members/to-nguyen-thien-minh.jpg", photo: "assets/members/to-nguyen-thien-minh-full.jpg", role: "Thành viên",
      nickname: "Người tỉ mỉ",
      traits: ["Cẩn thận", "Logic", "Điềm tĩnh", "Kiên trì"],
      bio: "Minh ít nói nhưng nói là trúng. Minh thích đào sâu dữ liệu, kiểm tra lại từng con số và nguồn tham khảo, nên phần nào qua tay Minh thì cả nhóm đều yên tâm về độ chính xác.",
      strengths: ["Tìm kiếm và kiểm chứng thông tin", "Rà soát lỗi trước khi nộp bài", "Giữ bình tĩnh khi nhóm gặp sự cố"],
      quote: "Chậm mà chắc, kiểm tra kỹ thì không phải sửa lại."
    },
    {
      id: "dam-dinh-viet", name: "Đàm Đình Việt", mssv: "26127502", email: "ddviet2618@clc.fitus.edu.vn",
      img: "assets/members/dam-dinh-viet.jpg", photo: "assets/members/dam-dinh-viet-full.jpg", role: "Thành viên",
      nickname: "Người kết nối",
      traits: ["Hòa đồng", "Hài hước", "Nhiệt tình", "Linh hoạt"],
      bio: "Đình Việt là chất keo gắn kết của nhóm: luôn trả lời tin nhắn nhanh, sẵn sàng nhận thêm việc khi bạn khác bận và biết cách hòa giải khi các ý kiến trái chiều. Ngoài ra Việt còn lo phần kỹ thuật như dựng website của nhóm.",
      strengths: ["Kết nối, điều phối giữa các thành viên", "Xử lý phần kỹ thuật và công cụ", "Hỗ trợ bạn bè khi cần gấp"],
      quote: "Một mình thì đi nhanh, cả nhóm thì đi xa."
    },
    {
      id: "mai-lam-yen-nhi", name: "Mai Lâm Yến Nhi", mssv: "26127341", email: "mlynhi2624@clc.fitus.edu.vn",
      img: "assets/members/mai-lam-yen-nhi.jpg", photo: "assets/members/mai-lam-yen-nhi-full.jpg", role: "Thành viên",
      nickname: "Người chăm chút",
      traits: ["Chu đáo", "Tinh tế", "Kiên nhẫn", "Có gu thẩm mỹ"],
      bio: "Nhi để ý tới những chi tiết mà người khác dễ bỏ qua: màu sắc, bố cục, cách dùng từ sao cho mềm mại. Nhi cũng là người hay nhắc lịch và ghi chép lại các quyết định trong mỗi buổi họp.",
      strengths: ["Thiết kế, trình bày sản phẩm đẹp mắt", "Ghi biên bản và tổng hợp nội dung", "Lắng nghe và góp ý nhẹ nhàng"],
      quote: "Làm tốt là chưa đủ, làm chỉn chu mới là đích đến."
    }
  ],

  topicTitle: "Đề tài: An toàn giao thông",
  topic: [
    { h: "Vấn đề", p: "Nhiều người vẫn chủ quan khi tham gia giao thông: không đội mũ bảo hiểm đúng chuẩn, vi phạm luật, dẫn đến tai nạn đáng tiếc." },
    { h: "Mục tiêu", p: "Nâng cao nhận thức và hình thành thói quen tham gia giao thông an toàn cho mọi người xung quanh." },
    { h: "Cách làm", p: "Tìm hiểu quy định, chia sẻ thông tin dễ nhớ, truyền thông và nhắc nhau cùng thực hiện." }
  ],
  reality: {
    title: "Thực trạng an toàn giao thông",
    note: "Nhóm đang tổng hợp số liệu và thông tin cho mục này. Nội dung sẽ được cập nhật sớm."
  },

  /* Phần III – Kế hoạch giao tiếp nhóm (theo Hợp đồng thành lập nhóm) */
  comm: {
    title: "Kế hoạch giao tiếp nhóm",
    lead: "Cách nhóm giữ liên lạc, họp hành và xử lý khi có thành viên chưa phản hồi.",
    stats: [
      { icon: "🔁", k: "Tần suất họp", v: "1 lần / tuần", note: "Một lần mỗi tuần." },
      { icon: "📅", k: "Thời gian", v: "Thứ Sáu", note: "Họp cố định vào thứ Sáu." },
      { icon: "🎧", k: "Nền tảng họp", v: "Discord", note: "Họp và thảo luận trực tuyến." },
      { icon: "💬", k: "Kênh thông báo", v: "Zalo", note: "Mọi thông báo gửi qua nhóm Zalo." }
    ],
    flow: [
      { k: "Thời gian báo trước", v: "Thông báo lịch họp tối thiểu 24 giờ trước khi diễn ra." },
      { k: "Xác nhận tin nhắn", v: "Khi nhận được tin nhắn trên Zalo, thành viên cần phản hồi để xác nhận đã nhận và đọc thông tin." },
      { k: "Khi không phản hồi", v: "Nếu thành viên không phản hồi thông báo họp hoặc thông báo khác từ nhóm trưởng hay thành viên trong vòng 24 giờ, nhóm sẽ nhắn tin Zalo riêng hoặc gọi điện trực tiếp để xác nhận." }
    ]
  },

  product: {
    img: "assets/product/mu-chat.png",
    tag: "Sản phẩm của nhóm",
    name: "Mũ Chất – Mũ bảo hiểm thông minh",
    desc: "Mũ bảo hiểm 3/4 đầu tích hợp camera hành trình và đèn cảnh báo, giúp người lái an toàn hơn và có bằng chứng khi cần.",
    soon: "Sắp ra mắt",
    video: { text: "Xem video giới thiệu", href: "#" },   // TODO: thay "#" bằng link video
    pins: [
      { x: 42, y: 6, t: "Camera hành trình và đèn LED cảnh báo trên đỉnh mũ" },
      { x: 19, y: 64, t: "Lớp lót mút êm, thoáng khí, tháo ra giặt được" },
      { x: 46, y: 82, t: "Khóa quai nhanh, nút đỏ dễ nhận biết" },
      { x: 78, y: 42, t: "Vỏ ngoài đen bóng, chắc chắn, chống va đập" }
    ],
    specs: [
      { v: "1080p", l: "Quay Full HD" },
      { v: "360°", l: "Góc quay rộng" },
      { v: "12 giờ", l: "Thời lượng pin" },
      { v: "≈1,1 kg", l: "Trọng lượng" }
    ]
  },

  contract: {
    title: "Hợp đồng thành lập nhóm",
    sub: "Nhóm 09 · The Flexperts · Lớp 26C03",
    pdf: "assets/hop-dong/hop-dong-thanh-lap-nhom-09.pdf",
    pages: [
      "assets/hop-dong/trang-1.png",
      "assets/hop-dong/trang-2.png",
      "assets/hop-dong/trang-3.png",
      "assets/hop-dong/trang-4.png",
      "assets/hop-dong/trang-5.png"
    ]
  },

  quote: "Mũ chất, lái chuẩn: an toàn của bạn là niềm yên tâm của người thân.",
  actions: ["Đội mũ bảo hiểm đạt chuẩn", "Tuân thủ đèn tín hiệu", "Không dùng điện thoại khi lái xe", "Đã uống rượu bia thì không lái xe"],
  foot: "© 2026 Nhóm 9 · Môn Kỹ năng mềm"
};
