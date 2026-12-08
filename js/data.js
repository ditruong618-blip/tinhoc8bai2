/* =========================================================
   LESSON DATA – Tin học 8 (Kết nối tri thức với cuộc sống)
   Chủ đề 2 – Bài 2: Thông tin trong môi trường số
   Đối chiếu 100% kịch bản Word & SGK trang 10–13
   ========================================================= */
window.LESSON_DATA = {
  meta: {
    subject: "Tin học 8",
    series: "Kết nối tri thức với cuộc sống",
    topic: "Chủ đề 2. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin",
    title: "Bài 2. Thông tin trong môi trường số",
    storageKey: "bai2_ttmts_interactive_v1",
    objectives: [
      "Nêu được các đặc điểm của thông tin số: đa dạng, được thu thập ngày càng nhanh và nhiều, được lưu trữ với dung lượng khổng lồ bởi nhiều tổ chức và cá nhân, có tính bản quyền, có độ tin cậy rất khác nhau, có các công cụ tìm kiếm, chuyển đổi, truyền và xử lí hiệu quả.",
      "Trình bày được tầm quan trọng của việc biết khai thác các nguồn thông tin đáng tin cậy, nêu được ví dụ minh hoạ."
    ]
  },

  missions: [
    { id: "zone-0", short: "Mở đầu", title: "Giới thiệu & Cô trợ lý" },
    { id: "zone-1", short: "Nhiệm vụ 1", title: "Từ ảnh giấy đến ảnh số" },
    { id: "zone-2", short: "Nhiệm vụ 2", title: "Thông tin số trong xã hội" },
    { id: "zone-3", short: "Nhiệm vụ 3", title: "Nhận diện tin giả" },
    { id: "zone-4", short: "Nhiệm vụ 4", title: "Bộ lọc 4 bước" },
    { id: "zone-5", short: "Nhiệm vụ 5", title: "Hồ sơ Thám tử" },
    { id: "zone-6", short: "Tổng kết", title: "Bản đồ tri thức & Khiên" }
  ],

  assistantSpeech:
    "Chào mừng các em đến với Bài 2: Thông tin trong môi trường số! Trong hành trình hôm nay, chúng ta sẽ cùng giải mã xem một bức ảnh hay dòng tin nhắn khi lên mạng có những đặc điểm gì khác biệt và vì sao chúng lại khó biến mất hoàn toàn. Đừng quên chú ý thật kĩ 'bộ lọc 4 bước' ở phần sau để luôn tỉnh táo trước tin giả và đưa ra những quyết định đúng đắn trên Internet nhé!",

  activity1A: {
    q1: {
      prompt: "1. An có thể nhận được ảnh bằng cách nào?",
      options: [
        { id: "a", text: "Qua hộp thư điện tử có kết nối Internet", correct: true },
        { id: "b", text: "Phải đến nhà Khoa để cầm ảnh giấy trực tiếp", correct: false },
        { id: "c", text: "Chờ bưu điện gửi bản in qua đường thư tay", correct: false }
      ],
      okFeedback: "Chính xác! An vào hộp thư điện tử của mình qua kết nối Internet để nhận ảnh mà không cần gặp trực tiếp Khoa.",
      errFeedback: "Chưa đúng rồi! Hãy bấm nút 'Chụp & Gửi' ở mô phỏng bên cạnh và quan sát đường đi của bức ảnh số nhé."
    },
    q2: {
      prompt: "2. Sau khi An nhận được ảnh, Khoa có bị mất bức ảnh gốc không?",
      answer: false,
      okFeedback: "Sai là đúng! Khoa không hề mất ảnh gốc: bức ảnh giấy vẫn trên bàn, bản ảnh số vẫn lưu trong điện thoại của Khoa.",
      errFeedback: "Hãy quan sát lại mô phỏng! Khi gửi ảnh số qua mạng, bản sao được truyền đi chứ Khoa không bị mất bức ảnh ban đầu."
    },
    q3: {
      prompt: "3. An có thể lưu trữ ảnh vào những thiết bị nào? (Chọn nhiều đáp án đúng)",
      options: [
        { id: "pc", text: "Máy tính", correct: true },
        { id: "phone", text: "Điện thoại thông minh", correct: true },
        { id: "tablet", text: "Máy tính bảng", correct: true },
        { id: "usb", text: "USB / thẻ nhớ", correct: true },
        { id: "paperbox", text: "Hộp đựng ảnh giấy", correct: false }
      ],
      okFeedback: "Xuất sắc! An có thể lưu trữ ảnh số vào máy tính, điện thoại thông minh, máy tính bảng, USB/thẻ nhớ.",
      errFeedback: "Gợi ý: Ảnh số cần được lưu trong các thiết bị kĩ thuật số hoặc thiết bị lưu trữ nhớ (không phải hộp ảnh giấy)."
    }
  },

  activity1B: {
    chips: [
      { id: "c-bit", label: "dãy bit", valid: true },
      { id: "c-spread", label: "lan truyền", valid: true },
      { id: "c-env", label: "môi trường kĩ thuật số", valid: true },
      { id: "c-paper", label: "vật liệu giấy", valid: false }
    ],
    blanks: [
      { id: "b1", expected: "dãy bit" },
      { id: "b2", expected: "lan truyền" },
      { id: "b3", expected: "môi trường kĩ thuật số" }
    ],
    paperBounceMsg: "Thông tin số không cần vật liệu giấy để tồn tại nhé!",
    okFeedback: "Chuẩn xác! Thông tin số được mã hoá thành dãy bit để lan truyền và trao đổi trong môi trường kĩ thuật số."
  },

  activity2A: {
    questions: [
      {
        id: "2a-1",
        prompt: "1. Máy chủ của dịch vụ thư điện tử có lưu trữ bức ảnh Khoa gửi không?",
        options: [
          { id: "yes", text: "Có, máy chủ dịch vụ thư điện tử lưu trữ bức ảnh đó", correct: true },
          { id: "no", text: "Không, thư điện tử gửi xong sẽ tự xoá sạch trên máy chủ", correct: false }
        ],
        ok: "Chính xác! Khi chia sẻ qua ứng dụng như thư điện tử hay mạng xã hội, thông tin sẽ được ứng dụng đó lưu trữ lại.",
        err: "Chưa đúng! Thử nghĩ xem nếu máy chủ không lưu trữ thì sao An có thể mở hộp thư điện tử bất cứ lúc nào để tải ảnh?"
      },
      {
        id: "2a-2",
        prompt: "2. Những ai có thể xem được bức ảnh An đưa lên mạng xã hội?",
        options: [
          { id: "all", text: "Luôn là tất cả mọi người trên thế giới", correct: false },
          { id: "perm", text: "Tuỳ thuộc quyền truy cập An thiết lập (Công khai / Bạn bè / Chỉ mình tôi)", correct: true }
        ],
        ok: "Chuẩn xác! Hãy thử bấm 3 nút quyền riêng tư ngay bên trái để thấy đối tượng xem thay đổi tương ứng.",
        err: "Chưa đúng! Người dùng mạng xã hội có thể cấp quyền truy cập khác nhau cho từng bài đăng."
      },
      {
        id: "2a-3",
        prompt: "3. An có thể gửi ảnh sau khi chỉnh sửa cho Khoa hoặc các bạn khác được không?",
        options: [
          { id: "yes", text: "Có, An dễ dàng gửi tiếp ảnh đã chỉnh sửa cho Khoa và các bạn khác", correct: true },
          { id: "no", text: "Không, ảnh đã đăng lên mạng xã hội thì không gửi lại được nữa", correct: false }
        ],
        ok: "Đúng rồi! Thông tin số rất dễ dàng được chỉnh sửa và tiếp tục chia sẻ, lan truyền cho nhiều người khác.",
        err: "Chưa đúng! Một đặc trưng quan trọng của thông tin số là dễ chỉnh sửa và dễ tiếp tục lan truyền."
      }
    ]
  },

  bentoFeatures: [
    {
      id: "b1",
      span: "bento-span-2",
      badge: "Đặc điểm 1",
      title: "Lưu trữ khổng lồ & Phân quyền",
      text: "Thông tin số đa dạng, được thu thập nhanh, lưu trữ với dung lượng rất lớn bởi nhiều tổ chức và cá nhân, được cấp quyền truy cập khác nhau.",
      icon: "server"
    },
    {
      id: "b2",
      span: "bento-span-2",
      badge: "Đặc điểm 2",
      title: "Công cụ hỗ trợ hiệu quả",
      text: "Có nhiều công cụ hỗ trợ tìm kiếm, truy cập, lưu trữ, xử lí và chia sẻ thông tin số.",
      icon: "tools"
    },
    {
      id: "b3",
      span: "bento-span-2",
      badge: "Đặc điểm 3",
      title: "Trách nhiệm sử dụng",
      text: "Thông tin số cần được quản lí, khai thác an toàn và có trách nhiệm.",
      icon: "shield"
    },
    {
      id: "b4",
      span: "bento-span-3",
      badge: "Đặc điểm 4 • Trọng tâm",
      title: "Bảo hộ bản quyền",
      text: "Quyền tác giả của thông tin số được pháp luật bảo hộ. Không được tự ý sao chép, sử dụng trái phép sản phẩm số của người khác.",
      icon: "copyright"
    },
    {
      id: "b5",
      span: "bento-span-3",
      badge: "Đặc điểm 5 • Trọng tâm",
      title: "Độ tin cậy rất khác nhau",
      text: "Không phải mọi thông tin trên mạng đều chân thực (An ghép nền ruộng bậc thang ở Lào Cai không có nghĩa là An đã tới Lào Cai). Thông tin dễ bị chỉnh sửa, lan truyền; độ tin cậy phụ thuộc vào nguồn gốc và mục tiêu thông tin.",
      icon: "scale"
    }
  ],

  checkpoint2B: {
    stem: 'Em hãy chọn phương án ghép đúng: "Thông tin số được nhiều tổ chức và cá nhân lưu trữ với dung lượng rất lớn, ..."',
    options: [
      {
        id: "A",
        label: "A. ",
        html: '<span class="err-target" data-err="true">được truy cập tự do</span> và có độ tin cậy khác nhau.',
        errMsg: "Chưa đúng! Không phải lúc nào cũng được truy cập tự do, người dùng cần có quyền cho phép mới truy cập được."
      },
      {
        id: "B",
        label: "B. ",
        html: 'được bảo hộ quyền tác giả và <span class="err-target" data-err="true">không đáng tin cậy</span>.',
        errMsg: "Chưa đúng! Không phải mọi thông tin số đều hoàn toàn không đáng tin cậy — mức độ tin cậy rất khác nhau."
      },
      {
        id: "C",
        label: "C. ",
        html: "được bảo hộ quyền tác giả và có độ tin cậy khác nhau.",
        correct: true,
        okMsg: "Chính xác! Thông tin số được bảo hộ quyền tác giả và có độ tin cậy rất khác nhau."
      },
      {
        id: "D",
        label: "D. ",
        html: 'được bảo hộ quyền tác giả và <span class="err-target" data-err="true">rất đáng tin cậy</span>.',
        errMsg: "Chưa đúng! Không phải mọi thông tin số đều rất đáng tin cậy — thông tin trên mạng dễ bị chỉnh sửa nên độ tin cậy khác nhau."
      }
    ]
  },

  activity3A: {
    cards: [
      {
        id: "news-1",
        tag: "TIN NÓNG",
        headline: "Trúng thưởng xe máy 100 triệu, chuyển ngay 500.000đ phí nhận quà!",
        source: "Tin nhắn từ số lạ +8499...",
        expectedHarm: "money",
        explain: "Chiêu lừa đảo chiếm đoạt tài sản khiến người cả tin mất tiền oan."
      },
      {
        id: "news-2",
        tag: "SỨC KHOẺ",
        headline: "Uống nước lá cây rừng chưa kiểm chứng giúp cao thêm 10 cm sau 7 ngày!",
        source: "Trang mạng xã hội không rõ bác sĩ tư vấn",
        expectedHarm: "health",
        explain: "Làm theo lời khuyên thiếu căn cứ khoa học có thể gây ngộ độc, ảnh hưởng sức khoẻ."
      },
      {
        id: "news-3",
        tag: "HỌC ĐƯỜNG",
        headline: "Khẩn: Toàn bộ học sinh tuần sau phải mua đồng phục mới hoàn toàn!",
        source: "Bài đăng truyền miệng chưa có thông báo của nhà trường",
        expectedHarm: "panic",
        explain: "Tin đồn vô căn cứ gây hoang mang cho học sinh và phụ huynh."
      }
    ],
    harms: [
      { id: "panic", label: "Gây hoang mang" },
      { id: "health", label: "Ảnh hưởng sức khoẻ" },
      { id: "money", label: "Mất tiền oan" }
    ]
  },

  activity3B: {
    snippets: [
      {
        id: "s1",
        text: '"Nhắn tin trúng thưởng xe máy, yêu cầu chuyển trước 500.000đ tiền phí"',
        bucket: "deception",
        explain: "Đây là thông tin không trung thực, mang tính chất lừa dối nhằm chiếm đoạt tiền."
      },
      {
        id: "s2",
        text: '"Nghe nói tuần sau trường đổi đồng phục mới" (không có thông báo)',
        bucket: "rumor",
        explain: "Đây là thông tin đồn thổi truyền miệng, dẫn đến kết luận thiếu căn cứ."
      },
      {
        id: "s3",
        text: '"Bài viết không rõ tác giả khuyên uống nước lá lạ để tăng chiều cao 10 cm sau 1 tuần"',
        bucket: "unverified",
        explain: "Đây là thông tin thiếu kiểm chứng, làm theo sẽ dẫn đến quyết định sai lầm."
      }
    ],
    buckets: [
      { id: "deception", title: "1. Thông tin lừa dối", hint: "Cố tình bịa đặt, gài bẫy trục lợi" },
      { id: "rumor", title: "2. Thông tin đồn thổi", hint: "Truyền miệng thiếu căn cứ xác thực" },
      { id: "unverified", title: "3. Thông tin thiếu kiểm chứng", hint: "Không rõ tác giả, chưa được kiểm tra" }
    ]
  },

  stations4: [
    {
      num: 1,
      title: "Xác định nguồn thông tin",
      theory: "Thẩm quyền và uy tín của tổ chức hay cá nhân cung cấp ảnh hưởng đến giá trị và độ tin cậy của thông tin.",
      example: "Ví dụ SGK: Thông tin từ blog có độ tin cậy thấp vì ai cũng có thể viết blog; các nhà sản xuất có thể phóng đại lợi ích dịch vụ hay sản phẩm của mình và hạ thấp vai trò đối thủ cạnh tranh.",
      challengeType: "choice",
      prompt: "Thử thách Trạm 1: Em cần tra cứu lịch thi tuyển sinh lớp 10. Bài viết nào đáng tin cậy hơn?",
      options: [
        { id: "A", text: "A. Thông báo chính thức trên Website của Sở Giáo dục và Đào tạo (.gov.vn / .edu.vn)", correct: true },
        { id: "B", text: "B. Một bài viết trên blog cá nhân không rõ tác giả, giật tít 'Lịch thi mới nhất cực sốc'", correct: false }
      ],
      ok: "Chính xác! Website của Sở Giáo dục và Đào tạo là cơ quan có thẩm quyền và uy tín, còn blog cá nhân ai cũng có thể viết nên độ tin cậy thấp.",
      err: "Hãy cân nhắc thẩm quyền của người cung cấp thông tin nhé!"
    },
    {
      num: 2,
      title: "Phân biệt ý kiến và sự kiện",
      theory: "Ý kiến là quan điểm, không phải sự kiện. Trong khi các ý kiến cần được xem xét và có thể thú vị, độ tin cậy của chúng thấp hơn sự kiện vì mang nhiều cảm xúc và định kiến cá nhân.",
      example: 'Ví dụ SGK: Phát biểu "Tôi tin rằng việc đó đã xảy ra!" không có nghĩa là sự kiện đó đã thực sự xảy ra trong thực tế.',
      challengeType: "dual-toggle",
      items: [
        {
          id: "st2-1",
          statement: 'Câu 1: "Nước sôi ở 100°C ở áp suất tiêu chuẩn."',
          answer: "fact",
          ok: "Đúng! Đây là Sự kiện khoa học khách quan đã được đo đạc và chứng minh.",
          err: "Chưa đúng! Nhiệt độ sôi của nước ở áp suất tiêu chuẩn là sự kiện khách quan, không phải cảm xúc cá nhân."
        },
        {
          id: "st2-2",
          statement: 'Câu 2: "Tôi tin rằng đội bóng của lớp 8A là đội mạnh nhất trường."',
          answer: "opinion",
          ok: "Chuẩn xác! Cụm 'Tôi tin rằng...' thể hiện Ý kiến, quan điểm chủ quan mang cảm xúc cá nhân.",
          err: "Chưa đúng! Đây là quan điểm cá nhân ('Tôi tin rằng...'), chưa có bảng xếp hạng hay số liệu giải đấu chứng minh."
        }
      ]
    },
    {
      num: 3,
      title: "Kiểm tra chứng cứ của kết luận",
      theory: "Những kết luận không có chứng cứ cũng giống như ý kiến mang tính chất cá nhân nên có độ tin cậy rất thấp.",
      example: 'Ví dụ SGK: Sau khi xem một bộ phim, một người nhận xét: "Tôi nghĩ đây là bộ phim hoạt hình hay nhất mọi thời đại". Phát biểu này rõ ràng là quan điểm cá nhân và cần được xử lí thận trọng.',
      challengeType: "choice",
      prompt: 'Thử thách Trạm 3: Phát biểu "Bộ phim hoạt hình này là bộ phim hay nhất mọi thời đại!" có độ tin cậy cao không?',
      options: [
        { id: "A", text: "A. Có, vì khẳng định rất chắc chắn.", correct: false },
        { id: "B", text: "B. Thấp, vì đây là kết luận thiếu chứng cứ, mang tính chủ quan cá nhân.", correct: true }
      ],
      ok: "Chính xác! Một kết luận không kèm số liệu, giải thưởng hay dẫn chứng xác thực chỉ là quan điểm cá nhân và có độ tin cậy rất thấp.",
      err: "Cẩn thận nhé! Khẳng định mạnh mẽ nhưng không có chứng cứ vẫn là kết luận thiếu căn cứ."
    },
    {
      num: 4,
      title: "Đánh giá tính thời sự của thông tin",
      theory: "Thời điểm công bố thông tin quan trọng vì nó quyết định thông tin còn ý nghĩa hay đã trở nên lỗi thời.",
      example: "Ví dụ SGK: Nội dung những trang web đã lâu không được cập nhật thường có độ tin cậy thấp.",
      challengeType: "webpage-click",
      prompt: "Thử thách Trạm 4: Hãy bấm trực tiếp vào chi tiết đáng nghi nhất trên trang hướng dẫn Luật giao thông dưới đây!",
      ok: "Chính xác! Luật giao thông đã có nhiều thay đổi mới, thông tin đăng từ ngày 12/03/2011 và chưa cập nhật có thể đã lỗi thời.",
      err: "Chi tiết này chưa phải dấu hiệu lỗi thời. Hãy tìm mốc thời gian công bố của bài viết!"
    }
  ],

  practice5: {
    quickChips: [
      { app: "Facebook", owner: "Tập đoàn Meta", data: "Văn bản, hình ảnh, video, vị trí, sở thích, lượt tương tác", trust: "Độ tin cậy khác nhau; cần kiểm chứng vì mọi người dùng đều có thể tự đăng bài." },
      { app: "YouTube", owner: "Google / Alphabet", data: "Video, âm thanh, bình luận, lịch sử xem, tìm kiếm", trust: "Khác nhau tuỳ kênh (kênh báo chí/tổ chức chính thống đáng tin hơn kênh cá nhân không rõ nguồn)." },
      { app: "Zalo", owner: "Công ty VNG", data: "Tin nhắn văn bản, ảnh, video, danh bạ, nhật kí", trust: "Phụ thuộc nguồn gửi (tài khoản OA xác thực đáng tin hơn tin chuyển tiếp không rõ nguồn)." }
    ]
  },

  mindmap6: {
    center: "THÔNG TIN TRONG MÔI TRƯỜNG SỐ",
    branches: [
      {
        id: "m1",
        color: "#2563EB",
        bg: "#EFF6FF",
        title: "1. Thông tin số",
        items: [
          "Mã hoá thành dãy bit",
          "Truy cập từ xa (khi được phép)",
          "Dễ nhân bản, lan truyền, đồng bộ",
          "Khó xoá bỏ hoàn toàn"
        ]
      },
      {
        id: "m2",
        color: "#7C3AED",
        bg: "#F5F3FF",
        title: "2. Đặc điểm trong xã hội",
        items: [
          "Đa dạng, thu thập nhanh, lưu trữ khổng lồ",
          "Nhiều công cụ tìm kiếm, xử lí, chia sẻ",
          "Bản quyền được pháp luật bảo hộ",
          "Độ tin cậy khác nhau",
          "Khai thác an toàn và có trách nhiệm"
        ]
      },
      {
        id: "m3",
        color: "#16A34A",
        bg: "#ECFDF5",
        title: "3. Thông tin đáng tin cậy",
        items: [
          "Giúp kết luận đúng, hành động đúng",
          "Tránh tin giả (lừa dối, đồn thổi, thiếu kiểm chứng)",
          "4 bước kiểm chứng: Nguồn tin → Ý kiến/Sự kiện → Chứng cứ → Tính thời sự"
        ]
      }
    ]
  },

  shieldGame: {
    pieces: [
      { id: "p1", label: "Kiểm tra nguồn thông tin", valid: true, slot: 0 },
      { id: "p2", label: "Phân biệt ý kiến với sự kiện", valid: true, slot: 1 },
      { id: "p3", label: "Kiểm tra chứng cứ của kết luận", valid: true, slot: 2 },
      { id: "p4", label: "Đánh giá tính thời sự", valid: true, slot: 3 },
      { id: "p5", label: "Bài viết có nhiều lượt thích", valid: false, reason: "Nhiều lượt thích chưa chắc là thông tin đúng — tin giả thường câu kéo nhiều tương tác!" },
      { id: "p6", label: "Tiêu đề viết hoa giật gân", valid: false, reason: "Tiêu đề giật gân thường đánh vào cảm xúc tò mò chứ không phải tiêu chí xác thực." }
    ]
  },

  didYouKnow: {
    zone1: {
      text: 'Từ "bit" là viết tắt của Binary Digit (chữ số nhị phân – chỉ gồm 0 và 1). Mọi bức ảnh sắc nét hay bộ phim dài hàng giờ trên điện thoại của em thực chất đều được mã hoá từ hàng triệu đến hàng tỉ bit. Còn chiếc máy ảnh kĩ thuật số đầu tiên trên thế giới do kĩ sư Steven Sasson (hãng Kodak) chế tạo năm 1975 nặng tới 3,6 kg, chỉ chụp được ảnh đen trắng độ phân giải 0,01 megapixel và mất 23 giây để lưu 1 bức ảnh vào băng cassette.',
      source: "Nguồn tham khảo: Lịch sử công nghệ Kodak / Bảo tàng Lịch sử Máy tính (Computer History Museum)."
    },
    zone2: {
      text: "Kí hiệu © (Copyright) dùng để thông báo quyền tác giả của một tác phẩm. Tại Việt Nam, Luật Sở hữu trí tuệ bảo hộ quyền tác giả cho cả các sản phẩm số như bài viết, ảnh chụp, video và phần mềm máy tính. Trên các nền tảng lớn như YouTube, hệ thống tự động Content ID có thể quét và phát hiện video sử dụng trái phép đoạn nhạc có bản quyền chỉ trong vài giây.",
      source: "Nguồn tham khảo: Luật Sở hữu trí tuệ Việt Nam; Trung tâm trợ giúp YouTube (Cách hoạt động của Content ID)."
    },
    zone3: {
      text: "Một nghiên cứu quy mô lớn của Viện Công nghệ Massachusetts (MIT) công bố trên tạp chí Science (năm 2018) cho thấy tin giả trên mạng xã hội có khả năng được chia sẻ lại cao hơn khoảng 70% và lan truyền nhanh gấp khoảng 6 lần so với tin thật, chủ yếu vì chúng đánh mạnh vào sự bất ngờ và cảm xúc của người đọc.",
      source: 'Nguồn tham khảo: Vosoughi, S., Roy, D., & Aral, S. (2018), "The spread of true and false news online", Tạp chí Science.'
    },
    zone4: {
      text: 'Một dấu hiệu nhanh để nhận diện nguồn tin ở Việt Nam là đuôi tên miền: .gov.vn chỉ cấp cho các cơ quan nhà nước, còn .edu.vn dành cho các tổ chức hoạt động trong lĩnh vực giáo dục và đào tạo. Ngoài ra, một chiêu trò tin giả phổ biến là "xào lại tin cũ" – lấy ảnh hoặc tin thật từ nhiều năm trước đăng lại như vừa mới xảy ra hôm nay.',
      source: "Nguồn tham khảo: Trung tâm Internet Việt Nam (VNNIC) – Quy định về quản lý và sử dụng tài nguyên Internet."
    },
    zone5: {
      text: "Khi thấy một bức ảnh lạ lan truyền trên mạng, em có thể dùng công cụ Tìm kiếm bằng hình ảnh (Google Lens) để kiểm tra xem bức ảnh đó xuất hiện lần đầu ở đâu và có bị cắt ghép từ một sự việc cũ hay không.",
      source: "Nguồn tham khảo: Trung tâm trợ giúp Google (Tìm kiếm bằng hình ảnh với Google Lens)."
    },
    zone6: {
      text: 'Trước khi bấm nút "Chia sẻ" (Share) bất kì thông tin nào trên mạng xã hội, nhiều chương trình giáo dục công dân số (như Be Internet Awesome của Google) khuyên học sinh thực hiện thói quen "Dừng lại trước khi chia sẻ": tự kiểm tra xem thông tin có thật không, nguồn ở đâu và việc chia sẻ có gây hại cho ai không.',
      source: "Nguồn tham khảo: Chương trình giáo dục công dân số Be Internet Awesome (Google)."
    }
  }
};
