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
  /* Trang Thực trạng (thuc-trang.html) + phần tóm tắt ở trang chính */
  reality: {
    title: "Thực trạng giao thông Việt Nam",
    subtitle: "Bức tranh toàn cảnh về giao thông Việt Nam thông qua những số liệu và thống kê nổi bật.",
    teaser: "Tai nạn, phương tiện cá nhân, giao thông công cộng và hạ tầng: những con số cho thấy vì sao an toàn giao thông là vấn đề cấp thiết.",
    stats: [
      { v: "18.371", unit: "vụ", k: "Tai nạn giao thông", t: "Năm 2025" },
      { v: "10.337", unit: "người", k: "Tử vong do tai nạn giao thông", t: "Năm 2025" },
      { v: "~9,5", unit: "triệu", k: "Phương tiện đăng ký tại TP.HCM", t: "Năm 2024" },
      { v: "17,8", unit: "%", k: "Tỷ lệ đáp ứng nhu cầu vận tải công cộng tại Hà Nội", t: "Hiện trạng" }
    ],
    causes: {
      title: "Nguyên nhân gây tai nạn giao thông",
      note: "Biểu đồ thể hiện 6 nguyên nhân nổi bật; các nguyên nhân khác không được thể hiện.",
      items: [
        { k: "Không chú ý quan sát", v: 31.29 },
        { k: "Đi sai làn đường", v: 13.94 },
        { k: "Vi phạm quy định khi chuyển hướng", v: 11.63 },
        { k: "Vượt sai quy định", v: 4.50 },
        { k: "Không giữ khoảng cách an toàn", v: 3.57 },
        { k: "Vi phạm tốc độ", v: 3.55 }
      ],
      text: "“Không chú ý quan sát” là nguyên nhân hàng đầu, cao hơn gấp đôi nguyên nhân đứng thứ hai. Ba nguyên nhân đầu tiên đều liên quan đến ý thức và kỹ năng của người điều khiển phương tiện, cho thấy phần lớn tai nạn có thể phòng tránh nếu người tham gia giao thông tập trung và tuân thủ luật."
    },
    vehicles: {
      title: "Phương tiện cá nhân",
      share: 90,
      shareLabel: "trên 90%",
      source: "Theo số liệu được Ngân hàng Thế giới dẫn lại",
      text: [
        "Xe máy chiếm trên 90% tổng số phương tiện cơ giới tại Việt Nam. Đây là phương tiện linh hoạt, chi phí thấp và phù hợp với đường phố nhỏ hẹp, nên trở thành lựa chọn mặc định của phần lớn người dân.",
        "Sự phụ thuộc lớn vào phương tiện cá nhân khiến lưu lượng xe trên đường đô thị luôn ở mức cao, đặc biệt vào giờ cao điểm. Hạ tầng đường sá, bãi đỗ xe và nút giao phải gánh áp lực ngày càng lớn, đồng thời làm tăng nguy cơ va chạm giữa các phương tiện."
      ]
    },
    transit: {
      title: "Giao thông công cộng tại Hà Nội",
      items: [
        { k: "Hiện trạng", v: 17.8, current: true },
        { k: "Mục tiêu thấp", v: 50 },
        { k: "Mục tiêu cao", v: 55 }
      ],
      text: [
        "Vận tải công cộng tại Hà Nội hiện mới đáp ứng 17,8% nhu cầu đi lại, chưa bằng một nửa mục tiêu thấp (50%).",
        "Để đạt mục tiêu thấp, tỷ lệ đáp ứng cần tăng thêm 32,2 điểm phần trăm, tức gần gấp 2,8 lần hiện nay. Khoảng cách này cho thấy người dân vẫn phải dựa chủ yếu vào phương tiện cá nhân."
      ]
    },
    infra: {
      title: "Hạ tầng giao thông",
      t: "Năm 2024",
      stats: [
        { v: "309.700", unit: "km", k: "Tổng chiều dài mạng lưới đường bộ" },
        { v: "1.600", unit: "km", k: "Chiều dài đường cao tốc" }
      ],
      text: "Đường cao tốc mới chiếm khoảng 0,5% tổng chiều dài mạng lưới đường bộ. Phần lớn lưu lượng vẫn dồn lên quốc lộ, tỉnh lộ và đường đô thị, nơi xe máy, ô tô và xe tải cùng chia sẻ mặt đường."
    },
    challenges: [
      { icon: "jam", k: "Ùn tắc giao thông", v: "Lượng phương tiện cá nhân lớn dồn vào đường đô thị, nhất là giờ cao điểm, gây ùn tắc kéo dài và lãng phí thời gian đi lại." },
      { icon: "road", k: "Hạ tầng chưa đồng bộ", v: "Mạng lưới đường cao tốc còn ngắn so với tổng chiều dài đường bộ; nhiều tuyến đường và nút giao chưa theo kịp tốc độ tăng phương tiện." },
      { icon: "bus", k: "Giao thông công cộng chưa đáp ứng nhu cầu", v: "Vận tải công cộng tại Hà Nội mới đáp ứng 17,8% nhu cầu, còn xa mục tiêu 50–55%, khiến người dân chưa thể rời bỏ xe cá nhân." },
      { icon: "air", k: "Ô nhiễm môi trường", v: "Khí thải và tiếng ồn từ số lượng lớn phương tiện cá nhân ảnh hưởng đến chất lượng không khí và sức khỏe người dân đô thị." }
    ],
    sources: []   // Thêm nguồn số liệu tại đây, ví dụ: { k: "Tên nguồn", href: "https://..." }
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
    soon: "Sắp ra mắt!!",
    video: {
      text: "Xem video giới thiệu",
      href: "video.html",
      title: "Video giới thiệu Mũ Chất",
      sub: "Cùng xem Mũ Chất – Mũ bảo hiểm thông minh hoạt động như thế nào.",
      file: "assets/video/gioi-thieu.mp4",      // Video chính thức, ví dụ: "assets/video/gioi-thieu.mp4" (để trống = chưa có video)
      poster: ""     // Ảnh bìa (tuỳ chọn), ví dụ: "assets/video/poster.jpg"
    },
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

  /* Trang "Chúng mình làm việc" (lam-viec.html) – ảnh hiện theo đúng thứ tự trong mảng */
  journey: {
    version: "2",   // đổi số này mỗi khi thay ảnh để trình duyệt tải ảnh mới (tránh hiện ảnh cũ do bộ nhớ đệm)
    button: "Xem chúng mình làm việc",
    title: "Chúng mình làm việc",
    sub: "Hành trình thực hiện dự án “Mũ Chất, Lái Chuẩn” qua từng khoảnh khắc, theo đúng thứ tự.",
    stops: [
      { img: "assets/journey/anh-1.jpg", caption: "" },
      { img: "assets/journey/anh-2.jpg", caption: "" },
      { img: "assets/journey/anh-3.jpg", caption: "" },
      { img: "assets/journey/anh-4.jpg", caption: "" },
      { img: "assets/journey/anh-6.jpg", caption: "" },
      { img: "assets/journey/anh-7.jpg", caption: "" },
      { img: "assets/journey/anh-8.jpg", caption: "" },
      { img: "assets/journey/anh-9.jpg", caption: "" },
      { img: "assets/journey/anh-10.jpg", caption: "" },
      { video: "assets/video1/video2.mp4", caption: "" }   // chặng cuối: video làm nhóm
    ]
  },

  quote: "Mũ chất, lái chuẩn: an toàn của bạn là niềm yên tâm của người thân.",
  actions: ["Đội mũ bảo hiểm đạt chuẩn", "Tuân thủ đèn tín hiệu", "Không dùng điện thoại khi lái xe", "Đã uống rượu bia thì không lái xe"],
  foot: "© 2026 Nhóm 9 · Môn Kỹ năng mềm"
};
