export interface ServicePricing {
  name: string;
  price: string;
  note?: string;
  highlight?: boolean;
}

export interface ServiceStat {
  value: string;
  label: string;
}

export interface ServiceWhyUs {
  icon: string;
  title: string;
  desc: string;
}

export interface ServiceCompare {
  title: string;
  headers: string[];
  rows: { name: string; values: string[] }[];
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  icon: string;
  image: string;
  benefits: string[];
  process: { step: number; title: string; desc: string }[];
  faqs: { q: string; a: string }[];
  technology?: string[];
  contraindications?: string[];
  priceFrom?: string;
  // Rich content fields
  category?: string;
  duration?: string;
  anesthesia?: string;
  recovery?: string;
  longContent?: string[];
  indications?: string[];
  warningsigns?: string[];
  aftercare?: string[];
  pricing?: ServicePricing[];
  stats?: ServiceStat[];
  whyTamAn?: ServiceWhyUs[];
  gallery?: string[];
  compare?: ServiceCompare;
  testimonialId?: number;
}

export const services: Service[] = [
  /* ─────────────────────────────────── 1. NHA KHOA TỔNG QUÁT ─ */
  {
    id: "nha-khoa-tong-quat",
    slug: "nha-khoa-tong-quat",
    title: "Nha Khoa Tổng Quát",
    shortDesc: "Khám, tư vấn, điều trị toàn diện các bệnh lý răng miệng thông thường với chi phí hợp lý.",
    fullDesc:
      "Dịch vụ nha khoa tổng quát tại Tâm An bao gồm khám sức khỏe răng miệng định kỳ, điều trị sâu răng, lấy cao răng, điều trị tủy, nhổ răng thông thường. Miễn phí tư vấn và chụp X-quang toàn cảnh.",
    icon: "Stethoscope",
    image: "/images/bac-si-dieu-tri-rang-nha-khoa-tam-an-nam-dinh.jpg",
    category: "Chăm sóc cơ bản",
    duration: "30 – 90 phút",
    anesthesia: "Không cần hoặc gây tê nhẹ",
    recovery: "Không cần nghỉ dưỡng",
    stats: [
      { value: "80+", label: "Bệnh lý phát hiện qua khám định kỳ" },
      { value: "100%", label: "Miễn phí tư vấn & chụp X-quang" },
      { value: "6 tháng", label: "Tần suất khám nên thực hiện" },
      { value: "10 phút", label: "Thời gian lấy cao răng siêu âm" },
    ],
    longContent: [
      "Nha khoa tổng quát là nền tảng của sức khỏe răng miệng toàn diện. Tại Phòng Khám Nha Khoa Tâm An Nam Định, chúng tôi cung cấp đầy đủ các dịch vụ chăm sóc răng miệng cơ bản từ khám định kỳ, lấy cao răng siêu âm, điều trị sâu răng bằng vật liệu composite thẩm mỹ, đến điều trị tủy và nhổ răng an toàn — tất cả với chi phí minh bạch, hợp lý.",
      "Khám nha khoa định kỳ 6 tháng/lần giúp phát hiện sớm hơn 80 bệnh lý răng miệng tiềm ẩn như sâu răng giai đoạn đầu, viêm tủy, viêm nướu, nang chân răng, thậm chí các dấu hiệu ung thư miệng. Phát hiện sớm không chỉ tiết kiệm chi phí mà còn tránh được các phẫu thuật phức tạp về sau.",
      "Đội ngũ bác sĩ tốt nghiệp Đại học Y tại Tâm An sử dụng máy chụp X-quang toàn cảnh (Panoramic) và phim cắn (Periapical) hiện đại để đánh giá chính xác tình trạng xương hàm, chân răng và các cấu trúc ẩn mà mắt thường không thể nhìn thấy. Tư vấn và chụp phim hoàn toàn miễn phí.",
    ],
    indications: [
      "Chưa khám nha khoa trong 6 tháng gần đây",
      "Đau nhức răng hoặc nhức đầu liên quan đến hàm",
      "Nướu sưng, đỏ, chảy máu khi đánh răng",
      "Răng nhạy cảm với nóng, lạnh, ngọt",
      "Hôi miệng dai dẳng dù đã vệ sinh kỹ",
      "Muốn kiểm tra sức khỏe răng miệng tổng quát",
    ],
    warningsigns: [
      "Đau răng kéo dài hơn 2 ngày",
      "Sưng mặt, sưng nướu có mủ",
      "Răng lung lay không do va chạm",
      "Chảy máu nướu liên tục",
      "Đốm trắng hoặc loét miệng không lành sau 2 tuần",
    ],
    benefits: [
      "Miễn phí tư vấn và chụp X-quang toàn cảnh",
      "Phát hiện sớm hơn 80 bệnh lý răng miệng",
      "Điều trị sâu răng bằng composite thẩm mỹ cao cấp",
      "Lấy cao răng siêu âm không đau, sạch hoàn toàn",
      "Điều trị tủy bảo tồn răng thật",
      "Chi phí hợp lý, bảng giá công khai minh bạch",
    ],
    process: [
      { step: 1, title: "Tiếp đón & hỏi bệnh", desc: "Ghi nhận triệu chứng, tiền sử bệnh lý toàn thân và nha khoa" },
      { step: 2, title: "Chụp X-quang miễn phí", desc: "Panoramic và phim cắn để đánh giá tổng thể cấu trúc răng hàm" },
      { step: 3, title: "Khám lâm sàng toàn diện", desc: "Kiểm tra từng răng, nướu, khớp cắn, mô mềm miệng" },
      { step: 4, title: "Tư vấn phác đồ", desc: "Bác sĩ giải thích kết quả và đề xuất phương án điều trị, ưu tiên theo mức độ" },
      { step: 5, title: "Điều trị", desc: "Thực hiện điều trị theo phác đồ: lấy cao, trám, tủy, nhổ..." },
      { step: 6, title: "Hẹn tái khám", desc: "Lên lịch tái khám định kỳ và theo dõi kết quả điều trị" },
    ],
    aftercare: [
      "Đánh răng 2 lần/ngày với kem đánh răng có fluoride",
      "Dùng chỉ nha khoa hàng ngày để làm sạch kẽ răng",
      "Súc miệng bằng nước súc miệng kháng khuẩn",
      "Hạn chế đồ ngọt, nước có ga, thức ăn dễ gây sâu răng",
      "Uống đủ nước, tránh để miệng khô",
      "Khám định kỳ 6 tháng/lần dù không có triệu chứng",
    ],
    pricing: [
      { name: "Khám tổng quát & tư vấn", price: "Miễn phí", highlight: true },
      { name: "Chụp X-quang toàn cảnh", price: "Miễn phí", highlight: true },
      { name: "Lấy cao răng siêu âm (2 hàm)", price: "200.000 – 500.000đ" },
      { name: "Trám răng Composite thẩm mỹ", price: "300.000 – 700.000đ/răng" },
      { name: "Điều trị tủy răng", price: "800.000 – 1.500.000đ/răng" },
      { name: "Nhổ răng thường", price: "100.000 – 300.000đ/răng", note: "Chưa bao gồm thuốc" },
    ],
    whyTamAn: [
      { icon: "Gift", title: "Tư vấn & X-quang miễn phí", desc: "Không có phí ẩn. Khám và chụp phim toàn cảnh hoàn toàn miễn phí, không áp lực điều trị." },
      { icon: "GraduationCap", title: "Bác sĩ tốt nghiệp Đại học Y", desc: "Đội ngũ bác sĩ có bằng cấp chính quy, nhiều năm kinh nghiệm, cập nhật kiến thức liên tục." },
      { icon: "Scan", title: "Thiết bị chẩn đoán hiện đại", desc: "Máy X-quang kỹ thuật số Panoramic, Conebeam CT 3D cho hình ảnh rõ nét, bức xạ thấp." },
    ],
    gallery: [
      "/images/bac-si-dieu-tri-rang-nha-khoa-tam-an-nam-dinh.jpg",
      "/images/noi-that-phong-kham-nha-khoa-tam-an-hien-dai-nam-dinh.jpg",
      "/images/phong-kham-dong-khach-nha-khoa-tam-an-nam-dinh.jpg",
    ],
    faqs: [
      { q: "Khám nha khoa định kỳ bao lâu một lần?", a: "Nên khám định kỳ 6 tháng/lần dù không có triệu chứng. Với người có nguy cơ cao (sâu răng nhiều, hút thuốc, tiểu đường) nên khám 3 tháng/lần." },
      { q: "Lấy cao răng có đau không?", a: "Lấy cao răng bằng máy siêu âm hiện đại gần như không đau, chỉ có cảm giác rung nhẹ và mát. Trường hợp nướu viêm nặng có thể gây tê trước." },
      { q: "Trám răng composite có bền không?", a: "Composite thẩm mỹ cao cấp có tuổi thọ 5-7 năm nếu chăm sóc đúng cách. Màu sắc tự nhiên, khó phân biệt với răng thật." },
      { q: "Chi phí khám và điều trị bao nhiêu?", a: "Khám và chụp X-quang miễn phí. Lấy cao răng từ 200.000đ, trám răng từ 300.000đ. Bác sĩ sẽ báo chi phí cụ thể sau khi khám." },
      { q: "Điều trị tủy có mất nhiều thời gian không?", a: "Tùy mức độ, điều trị tủy thường cần 2-3 buổi hẹn. Mỗi buổi khoảng 45-60 phút. Bác sĩ sẽ tư vấn lịch hẹn cụ thể." },
    ],
    priceFrom: "Miễn phí",
    testimonialId: 1,
  },

  /* ─────────────────────────────────── 2. TRỒNG RĂNG IMPLANT ─ */
  {
    id: "trong-rang-implant",
    slug: "trong-rang-implant",
    title: "Trồng Răng Implant",
    shortDesc: "Công nghệ Flapless Implant Nhật Bản kết hợp Robot X-Guide chính xác đến 0.1mm.",
    fullDesc:
      "Tâm An ứng dụng công nghệ Flapless Implant tiên tiến nhất từ Nhật Bản — cắm implant trực tiếp qua nướu, không rạch, không khâu. Kết hợp Conebeam CT 3D và Robot X-Guide chính xác 0.1mm, phục hồi 90–95% chức năng nhai với kết quả thẩm mỹ tự nhiên như răng thật.",
    icon: "Sparkles",
    image: "/images/bac-si-trong-rang-implant-xquang-nha-khoa-tam-an.jpg",
    category: "Phục hình cố định",
    duration: "30 – 60 phút (cắm trụ)",
    anesthesia: "Gây tê cục bộ",
    recovery: "3 – 5 ngày",
    stats: [
      { value: "98%", label: "Tỷ lệ thành công lâm sàng" },
      { value: "0.1mm", label: "Độ chính xác Robot X-Guide" },
      { value: "10 năm", label: "Bảo hành trụ implant" },
      { value: "90-95%", label: "Phục hồi chức năng nhai" },
    ],
    longContent: [
      "Trồng răng Implant là phương pháp phục hình răng mất tối ưu nhất hiện nay. Tại Nha Khoa Tâm An Nam Định, chúng tôi ứng dụng công nghệ Flapless Implant — kỹ thuật cắm trụ implant titanium trực tiếp qua mô nướu mà không cần rạch, không cần khâu — giúp giảm thiểu đau sau phẫu thuật, rút ngắn thời gian lành thương và cho phép bệnh nhân sinh hoạt bình thường ngay sau 24-48 giờ.",
      "Robot X-Guide là hệ thống định vị thực tế tăng cường (AR navigation) độc quyền, đảm bảo bác sĩ cắm trụ đúng vị trí, góc độ và chiều sâu đã lên kế hoạch từ trước với độ chính xác đến 0.1mm — cao gấp 10 lần so với phương pháp thủ công truyền thống. Điều này đặc biệt quan trọng để bảo vệ dây thần kinh và mạch máu xung quanh.",
      "Trụ implant titanium tích hợp sinh học với xương hàm theo cơ chế osseointegration, tạo nền tảng vững chắc tương tự chân răng thật. Sau 2-3 tháng tích hợp xương, bác sĩ sẽ phục hình mão sứ CAD/CAM lên trên — cho kết quả thẩm mỹ, chức năng nhai và cảm giác nhai gần như y hệt răng tự nhiên.",
    ],
    indications: [
      "Mất 1 hoặc nhiều răng do nhổ, sâu, tai nạn",
      "Không muốn mài răng lành để làm cầu sứ",
      "Không hài lòng với răng tháo lắp (hàm giả)",
      "Xương hàm đủ mật độ để cắm implant",
      "Sức khỏe tổng thể ổn định",
    ],
    warningsigns: [
      "Mất răng ảnh hưởng đến chức năng nhai",
      "Xương hàm bắt đầu tiêu sau khi mất răng",
      "Răng hàng xóm đổ vào khoảng trống",
      "Mặt bị hóp, già hơn tuổi thực do thiếu răng",
    ],
    benefits: [
      "Flapless — không rạch nướu, không khâu, ít đau sau phẫu thuật",
      "Robot X-Guide chính xác đến 0.1mm, an toàn tuyệt đối",
      "Phục hồi 90-95% chức năng nhai như răng thật",
      "Bảo tồn xương hàm, không tiêu xương theo thời gian",
      "Không mài răng lành kế cận như làm cầu sứ",
      "Kết quả thẩm mỹ tự nhiên, khó phân biệt với răng thật",
      "Tuổi thọ vĩnh viễn nếu chăm sóc đúng cách",
      "Bảo hành trụ implant lên đến 10 năm",
    ],
    process: [
      { step: 1, title: "Khám & Chụp Conebeam CT 3D", desc: "Đánh giá mật độ, chiều cao, chiều rộng xương hàm; xác định vị trí dây thần kinh và mạch máu quan trọng" },
      { step: 2, title: "Lên kế hoạch kỹ thuật số 3D", desc: "Robot X-Guide phân tích dữ liệu CT, lên kế hoạch vị trí, góc độ, độ sâu cắm implant tối ưu" },
      { step: 3, title: "Phẫu thuật Flapless", desc: "Gây tê cục bộ, dùng punch tool tạo lỗ nhỏ qua nướu, cắm trụ implant có hướng dẫn Robot AR — không rạch, không khâu" },
      { step: 4, title: "Lành thương & Osseointegration", desc: "Trụ titanium tích hợp với xương hàm trong 2-3 tháng. Bệnh nhân được làm răng tạm trong giai đoạn này" },
      { step: 5, title: "Phục hình mão sứ CAD/CAM", desc: "Scan 3D kỹ thuật số, thiết kế và gia công mão sứ bằng công nghệ CAD/CAM, thử màu và điều chỉnh" },
      { step: 6, title: "Gắn mão vĩnh viễn & Hướng dẫn bảo trì", desc: "Gắn mão sứ lên abutment, kiểm tra khớp cắn, hướng dẫn chải răng với bàn chải kẽ và chỉ nha khoa" },
    ],
    technology: [
      "Conebeam CT 3D X-ray",
      "Robot X-Guide định vị AR (0.1mm)",
      "Flapless Implant từ Nhật Bản",
      "CAD/CAM milling system",
      "Digital Smile Design (DSD)",
    ],
    contraindications: [
      "Đái tháo đường không kiểm soát (HbA1c > 8%)",
      "Bệnh tim mạch nặng, đang dùng thuốc loãng máu",
      "Phụ nữ đang mang thai",
      "Đang nhiễm trùng nướu cấp tính",
      "Đã xạ trị vùng đầu cổ",
      "Đang dùng bisphosphonate (thuốc loãng xương)",
      "Xương hàm quá mỏng (cần ghép xương trước)",
    ],
    aftercare: [
      "Chườm lạnh ngoài má 20 phút/lần trong 24-48 giờ đầu để giảm sưng",
      "Ăn thức ăn mềm, nguội trong 1 tuần sau cắm implant",
      "Uống kháng sinh và giảm đau theo đơn bác sĩ",
      "Không hút thuốc ít nhất 2 tuần (hút thuốc tăng nguy cơ thất bại implant lên 300%)",
      "Không tác động lực mạnh vào vùng implant",
      "Dùng bàn chải kẽ và chỉ nha khoa vệ sinh xung quanh implant hàng ngày",
      "Tái khám sau 1 tuần, 1 tháng, 3 tháng và mỗi 6 tháng",
    ],
    pricing: [
      { name: "Implant DIon (Hàn Quốc)", price: "12.000.000đ/trụ", note: "Bảo hành 5 năm" },
      { name: "Implant Osstem (Hàn Quốc)", price: "16.000.000đ/trụ", note: "Bảo hành 7 năm" },
      { name: "Implant Nobel Biocare (Thụy Điển)", price: "30.000.000đ/trụ", note: "Bảo hành 10 năm", highlight: true },
      { name: "Implant Straumann BLT (Thụy Sĩ)", price: "40.000.000đ/trụ", note: "Bảo hành 10 năm", highlight: true },
      { name: "Mão sứ Cerec toàn sứ", price: "3.500.000 – 8.000.000đ", note: "Chưa tính trong giá trụ" },
      { name: "Ghép xương (nếu cần)", price: "Tư vấn trực tiếp", note: "Tùy mức độ tiêu xương" },
    ],
    compare: {
      title: "So Sánh Các Loại Implant",
      headers: ["Thương hiệu", "Xuất xứ", "Bảo hành", "Phù hợp"],
      rows: [
        { name: "DIon", values: ["Hàn Quốc", "5 năm", "Ngân sách"] },
        { name: "Osstem", values: ["Hàn Quốc", "7 năm", "Phổ thông"] },
        { name: "Nobel Biocare", values: ["Thụy Điển", "10 năm", "Cao cấp"] },
        { name: "Straumann BLT", values: ["Thụy Sĩ", "10 năm", "Cao cấp nhất"] },
      ],
    },
    whyTamAn: [
      { icon: "Bot", title: "Robot X-Guide độc quyền", desc: "Hệ thống định vị AR duy nhất tại Nam Định, đảm bảo cắm implant chính xác đến 0.1mm, bảo vệ dây thần kinh tuyệt đối." },
      { icon: "Zap", title: "Flapless — Không rạch nướu", desc: "Công nghệ Nhật Bản giúp lành thương nhanh, ít đau sau phẫu thuật, sinh hoạt bình thường sau 24-48 giờ." },
      { icon: "Shield", title: "Bảo hành minh bạch 10 năm", desc: "Cam kết bảo hành trụ implant bằng hợp đồng rõ ràng. Nobel Biocare và Straumann được bảo hành toàn cầu." },
    ],
    gallery: [
      "/images/bac-si-trong-rang-implant-xquang-nha-khoa-tam-an.jpg",
      "/images/noi-that-phong-kham-nha-khoa-tam-an-hien-dai-nam-dinh.jpg",
      "/images/bac-si-truong-nha-khoa-tam-an-nam-dinh.jpg",
    ],
    faqs: [
      { q: "Cắm implant có đau không?", a: "Với công nghệ Flapless và gây tê cục bộ, bệnh nhân hầu như không cảm thấy đau trong quá trình cắm trụ. Sau khi hết thuốc tê có thể ê nhẹ 2-3 ngày, kiểm soát dễ dàng bằng thuốc giảm đau thông thường." },
      { q: "Implant có dùng được mãi không?", a: "Trụ titanium có thể tồn tại suốt đời nếu chăm sóc đúng cách. Mão sứ bên trên có thể cần thay sau 10-15 năm. Tỷ lệ implant sống sau 10 năm đạt 95-98% theo nghiên cứu quốc tế." },
      { q: "Bao lâu có răng mới sau khi cắm?", a: "Với Flapless tại Tâm An, bạn được làm răng tạm ngay ngày đầu (nếu đủ điều kiện). Mão sứ vĩnh viễn gắn sau 2-3 tháng khi osseointegration hoàn thành." },
      { q: "Ai không nên cắm implant?", a: "Người mắc tiểu đường không kiểm soát, bệnh tim nặng, đang mang thai, đã xạ trị vùng hàm mặt hoặc đang dùng bisphosphonate cần đánh giá riêng. Đa số các trường hợp này có thể điều trị được sau khi ổn định bệnh lý." },
      { q: "Chi phí trồng implant tại Tâm An?", a: "Từ 12 triệu (implant Hàn Quốc) đến 40 triệu (Straumann Thụy Sĩ) cho một trụ, chưa tính mão sứ. Bác sĩ sẽ tư vấn gói phù hợp sau khi khám và chụp CT miễn phí." },
      { q: "Cắm implant mất mấy buổi?", a: "Cắm trụ chỉ 1 buổi (30-60 phút). Tổng quá trình từ lúc cắm đến khi có mão sứ vĩnh viễn khoảng 3-4 tháng với 4-5 lần hẹn." },
    ],
    priceFrom: "12.000.000đ/răng",
    testimonialId: 2,
  },

  /* ─────────────────────────────────── 3. NHỔ RĂNG KHÔN ─ */
  {
    id: "nho-rang-khon",
    slug: "nho-rang-khon",
    title: "Nhổ Răng Khôn",
    shortDesc: "Nhổ răng khôn an toàn, ít đau với kỹ thuật vi phẫu hiện đại, hồi phục nhanh chóng.",
    fullDesc:
      "Răng khôn mọc lệch, mọc ngầm là nguyên nhân phổ biến gây đau nhức hàm, sâu răng số 7, viêm nướu cấp và nang xương hàm. Tại Tâm An, chúng tôi chụp CT định vị chính xác và áp dụng kỹ thuật vi phẫu tách chân răng, giảm thiểu chấn thương mô xương — cho hồi phục nhanh hơn so với phương pháp truyền thống.",
    icon: "Shield",
    image: "/images/bac-si-dieu-tri-rang-nha-khoa-tam-an-nam-dinh.jpg",
    category: "Phẫu thuật nhỏ",
    duration: "20 – 60 phút",
    anesthesia: "Gây tê cục bộ",
    recovery: "3 – 7 ngày",
    stats: [
      { value: "4", label: "Răng khôn có thể nhổ" },
      { value: "20-60", label: "Phút hoàn thành một ca" },
      { value: "3-7", label: "Ngày hồi phục bình thường" },
      { value: "100%", label: "Ca nhổ có chụp X-quang trước" },
    ],
    longContent: [
      "Răng khôn (răng số 8) thường bắt đầu mọc ở độ tuổi 18-25. Do khoảng hàm không còn đủ chỗ, răng khôn thường mọc lệch, mọc ngang hoặc mọc ngầm hoàn toàn trong xương. Đây là nguyên nhân dẫn đến nhiều biến chứng nghiêm trọng nếu không được xử lý kịp thời.",
      "Tại Nha Khoa Tâm An, mọi ca nhổ răng khôn đều được chụp X-quang định vị trước (phim quanh chóp hoặc CT 3D nếu cần) để đánh giá chính xác góc độ, vị trí chân răng và khoảng cách đến ống thần kinh xương hàm dưới — đảm bảo an toàn tuyệt đối cho dây thần kinh và mạch máu.",
      "Kỹ thuật vi phẫu tách chân răng được áp dụng cho các ca lệch phức tạp: bác sĩ cắt nhỏ răng khôn thành từng phần và lấy ra từng mảnh, thay vì dùng lực nhổ nguyên chiếc. Phương pháp này giảm đáng kể chấn thương mô xương xung quanh, giúp bệnh nhân ít đau hơn và mau lành hơn.",
    ],
    indications: [
      "Đau nhức vùng hàm sau, đặc biệt khi nhai",
      "Nướu vùng răng khôn sưng đỏ, có mủ",
      "Răng số 7 bị sâu từ phía trong do răng khôn tỳ vào",
      "Răng khôn mọc lệch chèn ép răng hàng xóm",
      "Phát hiện nang hoặc u xương quanh răng khôn trên phim",
      "Chuẩn bị niềng răng (bác sĩ chỉnh nha yêu cầu nhổ)",
    ],
    warningsigns: [
      "Đau hàm sau lan lên tai hoặc đầu",
      "Khó há miệng, cứng hàm buổi sáng",
      "Sưng má, sốt kèm viêm vùng hàm",
      "Mùi hôi từ vùng răng khôn dù đã vệ sinh",
    ],
    benefits: [
      "Chụp X-quang định vị chính xác trước mỗi ca nhổ",
      "Kỹ thuật vi phẫu tách chân — ít chấn thương xương",
      "Gây tê hiệu quả, gần như không đau trong phẫu thuật",
      "Hồi phục nhanh, ít sưng so với phương pháp thông thường",
      "Loại bỏ hoàn toàn nguy cơ biến chứng từ răng khôn",
      "Bảo vệ sức khỏe răng số 7 liền kề",
    ],
    process: [
      { step: 1, title: "Chụp X-quang / CT định vị", desc: "Xác định chính xác góc độ, số lượng chân răng và khoảng cách đến dây thần kinh" },
      { step: 2, title: "Tư vấn phác đồ nhổ", desc: "Bác sĩ giải thích kế hoạch, đánh giá độ khó và thời gian ước tính" },
      { step: 3, title: "Gây tê cục bộ", desc: "Gây tê đủ sâu để bệnh nhân không cảm thấy đau, chờ 5-10 phút thuốc tê phát huy tác dụng" },
      { step: 4, title: "Vi phẫu nhổ răng", desc: "Tách lợi, cắt nhỏ răng (nếu lệch phức tạp), nhổ từng phần, làm sạch ổ nhổ và khâu vết thương" },
      { step: 5, title: "Hướng dẫn hậu phẫu", desc: "Cắn bông gạc cầm máu 30-60 phút, hướng dẫn chế độ ăn uống, dùng thuốc và dấu hiệu cần tái khám khẩn" },
    ],
    aftercare: [
      "Cắn chặt bông gạc 30-60 phút sau nhổ để cầm máu",
      "Chườm lạnh ngoài má 20 phút/lần trong 24 giờ đầu",
      "Ăn thức ăn mềm, nguội (cháo, súp, kem) trong 3-5 ngày",
      "Uống thuốc kháng sinh và giảm đau đúng giờ theo đơn",
      "Không súc miệng mạnh trong 24 giờ đầu để không trôi cục máu đông",
      "Không hút thuốc, uống rượu bia ít nhất 48 giờ",
      "Tái khám sau 5-7 ngày để cắt chỉ và kiểm tra lành thương",
    ],
    pricing: [
      { name: "Nhổ răng thông thường", price: "200.000 – 500.000đ" },
      { name: "Nhổ răng khôn mọc thẳng", price: "500.000 – 800.000đ" },
      { name: "Nhổ răng khôn lệch đơn giản", price: "800.000 – 1.500.000đ", highlight: true },
      { name: "Nhổ răng khôn ngầm/lệch phức tạp", price: "1.500.000 – 2.500.000đ", highlight: true },
      { name: "Chụp CT 3D (nếu cần)", price: "300.000đ", note: "Chỉ khi cần đánh giá sâu" },
      { name: "Thuốc hậu phẫu", price: "150.000 – 300.000đ" },
    ],
    whyTamAn: [
      { icon: "Scan", title: "Chụp phim định vị trước mọi ca", desc: "100% ca nhổ đều có phim X-quang trước, đảm bảo an toàn dây thần kinh và các cấu trúc quan trọng." },
      { icon: "Scissors", title: "Vi phẫu tách chân tiên tiến", desc: "Kỹ thuật chia nhỏ răng giúp giảm lực nhổ, ít chấn thương xương, hồi phục nhanh hơn truyền thống." },
      { icon: "Clock", title: "Hoàn thành trong 1 buổi", desc: "Mọi ca nhổ răng khôn, kể cả phức tạp, đều hoàn thành trong một buổi hẹn 20-60 phút." },
    ],
    gallery: [
      "/images/bac-si-dieu-tri-rang-nha-khoa-tam-an-nam-dinh.jpg",
      "/images/noi-that-phong-kham-nha-khoa-tam-an-hien-dai-nam-dinh.jpg",
    ],
    faqs: [
      { q: "Nhổ răng khôn có đau không?", a: "Gây tê cục bộ trước khi nhổ đảm bảo không đau trong quá trình. Sau khi hết thuốc tê (4-6 tiếng) có thể đau nhẹ đến vừa, dùng paracetamol hoặc ibuprofen theo đơn sẽ giảm tốt." },
      { q: "Có nên nhổ răng khôn không mọc đau không?", a: "Nên nhổ phòng ngừa nếu phim X-quang cho thấy răng khôn lệch hướng về phía răng số 7, đặc biệt trước khi niềng răng. Nhiều biến chứng xảy ra ở giai đoạn răng chưa mọc hẳn." },
      { q: "Có thể nhổ 2 răng khôn cùng lúc không?", a: "Được nhổ 2 răng khôn cùng hàm hoặc 2 răng đối xứng cùng lúc nếu sức khỏe tốt. Không nên nhổ 4 răng một buổi vì gây khó khăn trong ăn uống và hồi phục." },
      { q: "Sau nhổ răng khôn bao lâu thì lành?", a: "Nướu đóng vết thương sau 7-10 ngày. Xương ổ răng lành hoàn toàn sau 3-6 tháng. Bệnh nhân có thể ăn uống bình thường sau 5-7 ngày." },
    ],
    priceFrom: "Theo phim X-quang",
    testimonialId: 5,
  },

  /* ─────────────────────────────────── 4. CƯỜI HỞ LỢI ─ */
  {
    id: "dieu-tri-cuoi-ho-loi",
    slug: "dieu-tri-cuoi-ho-loi",
    title: "Điều Trị Cười Hở Lợi",
    shortDesc: "Cải thiện nụ cười hở lợi (gummy smile) bằng các phương pháp thẩm mỹ nướu tiên tiến, không đau.",
    fullDesc:
      "Cười hở lợi (Gummy Smile) là tình trạng lộ nhiều hơn 3mm nướu khi cười, khiến nụ cười kém hài hòa. Tại Tâm An, bác sĩ phân tích nguyên nhân cụ thể từng bệnh nhân (nướu thừa, môi trên ngắn, hàm trên phát triển quá mức) để chỉ định phác đồ điều trị tối ưu: cắt tạo hình nướu, Botox nướu hoặc phẫu thuật chỉnh hình môi.",
    icon: "Smile",
    image: "/images/bac-si-truong-nha-khoa-tam-an-nam-dinh.jpg",
    category: "Thẩm mỹ nướu",
    duration: "30 – 90 phút",
    anesthesia: "Gây tê cục bộ hoặc không cần",
    recovery: "3 – 14 ngày",
    stats: [
      { value: "3mm", label: "Ngưỡng lộ nướu cần điều trị" },
      { value: "30 phút", label: "Thời gian Botox nướu" },
      { value: "2 tuần", label: "Kết quả Botox thấy rõ" },
      { value: "6-12 tháng", label: "Duy trì kết quả Botox" },
    ],
    longContent: [
      "Cười hở lợi (Gummy Smile) là tình trạng lộ nhiều hơn 3mm mô nướu khi cười, ảnh hưởng đến thẩm mỹ nụ cười và sự tự tin trong giao tiếp. Tình trạng này không phải bệnh lý nguy hiểm, nhưng có thể điều trị hiệu quả bằng nhiều phương pháp khác nhau tùy thuộc vào nguyên nhân gốc rễ.",
      "Nguyên nhân phổ biến nhất là mô nướu dư thừa che phủ phần thân răng (altered passive eruption) — chiếm khoảng 60% trường hợp. Nguyên nhân khác bao gồm: môi trên ngắn hoặc cơ môi hoạt động quá mức khi cười, xương hàm trên phát triển quá mức (vertical maxillary excess), hoặc răng ngắn hơn bình thường.",
      "Tại Tâm An, bác sĩ sử dụng hệ thống chụp ảnh phân tích tỷ lệ và phần mềm mô phỏng kết quả để giúp bệnh nhân hình dung nụ cười sau điều trị trước khi quyết định. Điều này giúp đảm bảo kết quả đúng kỳ vọng và sự hài lòng sau điều trị.",
    ],
    indications: [
      "Lộ hơn 3mm nướu khi cười tự nhiên",
      "Cảm thấy tự ti về nụ cười do lộ nướu",
      "Răng có vẻ ngắn hơn thực tế do nướu che phủ",
      "Muốn cải thiện thẩm mỹ nụ cười trước sự kiện quan trọng",
    ],
    benefits: [
      "Phân tích chính xác nguyên nhân gốc rễ trước khi điều trị",
      "Mô phỏng kết quả kỹ thuật số trước khi thực hiện",
      "Nhiều phương pháp điều trị phù hợp từng loại nguyên nhân",
      "Kết quả tự nhiên, hài hòa với tổng thể khuôn mặt",
      "Thủ thuật nhanh, ít xâm lấn với Botox và cắt nướu",
      "Tăng chiều dài thân răng, nụ cười rộng và tự tin hơn",
    ],
    process: [
      { step: 1, title: "Phân tích & chụp ảnh nụ cười", desc: "Đánh giá tỷ lệ nướu/răng, cấu trúc môi, hàm và xác định nguyên nhân chính xác" },
      { step: 2, title: "Mô phỏng kết quả kỹ thuật số", desc: "Dùng phần mềm thiết kế nụ cười trước và sau để bệnh nhân xem trước kết quả" },
      { step: 3, title: "Tư vấn phương pháp phù hợp", desc: "Đề xuất 1 hoặc kết hợp nhiều phương pháp: cắt nướu, Botox, chỉnh hình môi" },
      { step: 4, title: "Thực hiện điều trị", desc: "Tiến hành theo phác đồ đã chọn với gây tê hoặc không, tùy phương pháp" },
      { step: 5, title: "Tái khám đánh giá", desc: "Kiểm tra kết quả sau 2 tuần, điều chỉnh tinh tế nếu cần" },
    ],
    aftercare: [
      "Súc miệng bằng nước muối sinh lý sau khi cắt nướu",
      "Tránh thức ăn cứng, cay, nóng trong 1 tuần",
      "Chải răng nhẹ nhàng tránh vùng điều trị",
      "Tránh hoạt động thể chất cường độ cao trong 24-48 giờ",
      "Tái khám đúng hẹn để kiểm tra lành thương",
    ],
    pricing: [
      { name: "Khám & Tư vấn phác đồ", price: "Miễn phí" },
      { name: "Botox điều trị cười hở lợi", price: "3.000.000 – 6.000.000đ/lần", note: "Hiệu lực 6-12 tháng", highlight: true },
      { name: "Cắt tạo hình nướu (mỗi răng)", price: "500.000 – 1.000.000đ" },
      { name: "Tái điều chỉnh sau Botox", price: "1.000.000 – 2.000.000đ", note: "Nếu cần sau 2 tuần" },
    ],
    whyTamAn: [
      { icon: "Search", title: "Chẩn đoán nguyên nhân chính xác", desc: "Không áp dụng một phương pháp cho tất cả. Mỗi trường hợp được phân tích riêng để chọn đúng điều trị." },
      { icon: "Monitor", title: "Mô phỏng kết quả trước điều trị", desc: "Bệnh nhân được xem kết quả dự kiến qua phần mềm thiết kế nụ cười kỹ thuật số trước khi đồng ý điều trị." },
      { icon: "Smile", title: "Kết quả tự nhiên, hài hòa", desc: "Bác sĩ tính toán tỷ lệ vàng của nụ cười để đảm bảo kết quả hài hòa với tổng thể khuôn mặt bệnh nhân." },
    ],
    gallery: [
      "/images/bac-si-truong-nha-khoa-tam-an-nam-dinh.jpg",
      "/images/khach-hang-hai-long-nha-khoa-tam-an-nam-dinh.jpg",
    ],
    faqs: [
      { q: "Điều trị cười hở lợi có đau không?", a: "Cắt tạo hình nướu có gây tê cục bộ nên không đau trong thủ thuật. Botox chỉ dùng kim nhỏ, đau như muỗi chích. Sau điều trị có thể ê nhẹ 1-2 ngày." },
      { q: "Kết quả duy trì được bao lâu?", a: "Cắt tạo hình nướu: kết quả vĩnh viễn. Botox: 6-12 tháng cần tiêm lại. Bác sĩ sẽ tư vấn phương pháp phù hợp nhất với nhu cầu của bạn." },
      { q: "Botox nướu có an toàn không?", a: "Botox (Botulinum Toxin type A) đã được FDA Mỹ phê duyệt và được sử dụng trong thẩm mỹ hơn 30 năm. Tại Tâm An chỉ dùng sản phẩm có nguồn gốc rõ ràng, đúng liều lượng." },
    ],
    priceFrom: "Tư vấn trực tiếp",
  },

  /* ─────────────────────────────────── 5. NIỀNG RĂNG ─ */
  {
    id: "chinh-nha-nieng-rang",
    slug: "chinh-nha-nieng-rang",
    title: "Chỉnh Nha Niềng Răng",
    shortDesc: "Chỉnh nha thẩm mỹ với mắc cài kim loại, sứ, Invisalign và niềng mặt trong cho mọi lứa tuổi.",
    fullDesc:
      "Phòng khám Tâm An cung cấp đầy đủ 4 phương pháp chỉnh nha từ mắc cài kim loại tự buộc đến Invisalign khay trong suốt và niềng mặt trong hoàn toàn ẩn. Lên kế hoạch điều trị bằng phần mềm 3D, dự đoán kết quả trước khi bắt đầu. Phù hợp cho cả trẻ em từ 12 tuổi và người lớn.",
    icon: "GitBranch",
    image: "/images/doi-ngu-bac-si-nha-khoa-tam-an-chuyen-nghiep.jpg",
    category: "Chỉnh nha",
    duration: "12 – 36 tháng",
    anesthesia: "Không cần",
    recovery: "Không cần nghỉ",
    stats: [
      { value: "12-16", label: "Tuổi vàng để niềng răng" },
      { value: "12-36", label: "Tháng điều trị trung bình" },
      { value: "4", label: "Phương pháp niềng đang cung cấp" },
      { value: "4-6", label: "Tuần tái khám một lần" },
    ],
    longContent: [
      "Chỉnh nha (niềng răng) là phương pháp dùng lực cơ học tác động từ từ, liên tục lên răng để di chuyển về vị trí mong muốn trên cung hàm. Khi răng được sắp xếp đúng vị trí, không chỉ nụ cười đẹp hơn mà khớp cắn chính xác hơn, giảm nguy cơ mòn răng, đau khớp thái dương hàm và dễ vệ sinh hơn.",
      "Tại Nha Khoa Tâm An, quá trình lên kế hoạch chỉnh nha sử dụng phần mềm ClinCheck (cho Invisalign) và phân tích cephalometric kỹ thuật số, cho phép bác sĩ và bệnh nhân xem trước kết quả răng miệng dự kiến sau điều trị — trước khi bắt đầu. Điều này giúp đặt kỳ vọng đúng và xây dựng phác đồ điều trị chính xác.",
      "Thời điểm tốt nhất để niềng răng là từ 12-16 tuổi khi các răng vĩnh viễn đã mọc đủ và xương hàm còn đang phát triển — thuận lợi nhất cho việc di chuyển răng. Tuy nhiên, người lớn ở mọi độ tuổi đều có thể niềng được, chỉ cần thời gian điều trị có thể dài hơn một chút.",
    ],
    indications: [
      "Răng chen chúc, không đủ chỗ",
      "Răng thưa, có khoảng hở giữa các răng",
      "Khớp cắn ngược (răng dưới che răng trên)",
      "Khớp cắn hở (không khớp khi cắn lại)",
      "Khớp cắn sâu (răng trên che quá nhiều răng dưới)",
      "Trục răng nghiêng, xoay không đúng",
    ],
    benefits: [
      "Phân tích và dự đoán kết quả bằng phần mềm 3D trước khi bắt đầu",
      "4 lựa chọn phù hợp mọi nhu cầu và ngân sách",
      "Invisalign gần như vô hình, tháo lắp linh hoạt",
      "Mắc cài tự buộc (self-ligating) giảm ma sát, rút ngắn thời gian điều trị",
      "Cải thiện khớp cắn, chức năng nhai và sức khỏe nha chu dài hạn",
      "Bác sĩ chỉnh nha chuyên sâu, tái khám sát sao mỗi 4-6 tuần",
    ],
    process: [
      { step: 1, title: "Khám & Chụp phim chỉnh nha", desc: "Chụp Panoramic, Cephalometric, lấy dấu 3D hoặc scan kỹ thuật số để phân tích cung hàm" },
      { step: 2, title: "Phân tích & Lên phác đồ 3D", desc: "Bác sĩ dùng phần mềm dự đoán kết quả, xác định cần nhổ răng hỗ trợ hay không" },
      { step: 3, title: "Nhổ răng hỗ trợ (nếu cần)", desc: "Một số ca chen chúc nặng cần nhổ răng cối nhỏ để tạo khoảng cho răng di chuyển" },
      { step: 4, title: "Gắn mắc cài / Nhận khay Invisalign", desc: "Gắn bracket trực tiếp lên răng bằng composite, hoặc nhận bộ khay Invisalign đầu tiên" },
      { step: 5, title: "Tái khám điều chỉnh", desc: "Mỗi 4-6 tuần: thay dây cung (mắc cài) hoặc nhận khay mới (Invisalign), theo dõi tiến trình" },
      { step: 6, title: "Tháo mắc cài & Đeo Retainer", desc: "Sau khi đạt kết quả, tháo mắc cài, mài đánh bóng, đặt retainer cố định và tháo lắp để duy trì" },
    ],
    aftercare: [
      "Đeo retainer đúng chỉ định của bác sĩ sau khi tháo mắc cài",
      "Vệ sinh quanh mắc cài bằng bàn chải kẽ và máy tăm nước",
      "Tránh thức ăn cứng, dai, dính khi đang niềng (kẹo cao su, mực, xương)",
      "Thay dây thun liên hàm (nếu được yêu cầu) đúng hướng dẫn",
      "Tái khám đúng hẹn — bỏ hẹn kéo dài thời gian điều trị",
    ],
    pricing: [
      { name: "Mắc cài kim loại tự buộc", price: "20.000.000 – 35.000.000đ", note: "Thời gian 18-24 tháng" },
      { name: "Mắc cài sứ thẩm mỹ", price: "30.000.000 – 45.000.000đ", note: "Thời gian 18-24 tháng", highlight: true },
      { name: "Invisalign (khay trong suốt)", price: "55.000.000 – 120.000.000đ", note: "Tùy số lượng khay", highlight: true },
      { name: "Mắc cài mặt trong (Lingual)", price: "60.000.000 – 90.000.000đ", note: "Hoàn toàn ẩn" },
      { name: "Phí tái khám hàng tháng", price: "200.000 – 500.000đ/lần" },
      { name: "Retainer duy trì", price: "500.000 – 1.500.000đ", note: "Sau khi tháo mắc cài" },
    ],
    compare: {
      title: "So Sánh Các Phương Pháp Niềng Răng",
      headers: ["Phương pháp", "Thẩm mỹ", "Tháo lắp", "Hiệu quả", "Chi phí"],
      rows: [
        { name: "Mắc cài kim loại", values: ["Thấp", "Không", "Cao nhất", "Thấp nhất"] },
        { name: "Mắc cài sứ", values: ["Trung bình", "Không", "Cao", "Trung bình"] },
        { name: "Invisalign", values: ["Cao nhất", "Có", "Tốt", "Cao"] },
        { name: "Mặt trong", values: ["Hoàn toàn ẩn", "Không", "Cao", "Cao nhất"] },
      ],
    },
    whyTamAn: [
      { icon: "Monitor", title: "Lên kế hoạch 3D trước điều trị", desc: "Bạn được xem kết quả răng sau điều trị qua mô phỏng kỹ thuật số trước khi bắt đầu — không bất ngờ." },
      { icon: "GitBranch", title: "4 phương pháp đủ mọi nhu cầu", desc: "Từ mắc cài truyền thống đến Invisalign và niềng mặt trong — bác sĩ sẽ tư vấn phương án tối ưu cho từng ca." },
      { icon: "Calendar", title: "Theo dõi sát sao mỗi 4-6 tuần", desc: "Tái khám đều đặn để điều chỉnh lực và tiến trình, đảm bảo điều trị hoàn thành đúng tiến độ." },
    ],
    gallery: [
      "/images/doi-ngu-bac-si-nha-khoa-tam-an-chuyen-nghiep.jpg",
      "/images/bac-si-dieu-tri-rang-nha-khoa-tam-an-nam-dinh.jpg",
      "/images/khach-hang-hai-long-nha-khoa-tam-an-nam-dinh.jpg",
    ],
    faqs: [
      { q: "Niềng răng mất bao lâu?", a: "Tùy mức độ phức tạp: ca đơn giản 12-18 tháng, ca trung bình 18-24 tháng, ca phức tạp có thể đến 36 tháng. Bác sĩ sẽ ước tính chính xác sau khi phân tích phim." },
      { q: "Niềng răng có đau không?", a: "Giai đoạn đầu và sau mỗi lần siết dây/đổi khay, răng có thể ê mỏi 2-4 ngày. Đây là cảm giác bình thường do lực tác động lên dây chằng nha chu. Paracetamol giúp giảm nhanh." },
      { q: "Có cần nhổ răng khi niềng không?", a: "Khoảng 50% trường hợp cần nhổ 2 hoặc 4 răng cối nhỏ để tạo khoảng cho răng di chuyển và đảm bảo kết quả thẩm mỹ tốt. Bác sĩ sẽ phân tích cung hàm và cho biết trường hợp của bạn có cần không." },
      { q: "Invisalign có thực sự vô hình không?", a: "Invisalign là khay nhựa trong suốt, khi đeo gần như không nhìn thấy từ xa. Trong môi trường ánh sáng mạnh hoặc nhìn gần có thể thấy lờ mờ. Phù hợp với người cần thẩm mỹ cao trong công việc." },
      { q: "Sau niềng răng có bị xấu trở lại không?", a: "Nếu đeo retainer đúng theo chỉ định, kết quả duy trì rất lâu dài. Retainer cố định phía sau và retainer tháo lắp ban đêm là bộ đôi hiệu quả nhất để duy trì kết quả suốt đời." },
    ],
    priceFrom: "20.000.000đ",
    testimonialId: 4,
  },

  /* ─────────────────────────────────── 6. TẨY TRẮNG RĂNG ─ */
  {
    id: "tay-trang-rang",
    slug: "tay-trang-rang",
    title: "Tẩy Trắng Răng & Đính Đá",
    shortDesc: "Tẩy trắng bằng đèn Laser công nghệ Mỹ hoặc Opalescence tại nhà. Đính đá thẩm mỹ theo xu hướng.",
    fullDesc:
      "Tẩy trắng răng bằng đèn Laser tại phòng khám cho kết quả tức thì, sáng hơn 8-12 tông màu chỉ sau 60 phút. Hoặc lựa chọn Opalescence tại nhà tiện lợi, kinh tế. Đính đá thẩm mỹ Swarovski trên răng — dịch vụ được giới trẻ Nam Định yêu thích.",
    icon: "Star",
    image: "/images/khach-hang-hai-long-nha-khoa-tam-an-nam-dinh.jpg",
    category: "Thẩm mỹ răng",
    duration: "60 – 90 phút (tại phòng khám)",
    anesthesia: "Không cần",
    recovery: "Không cần",
    stats: [
      { value: "8-12", label: "Tông màu sáng hơn sau laser" },
      { value: "60 phút", label: "Thời gian tẩy trắng tại phòng khám" },
      { value: "1-2 năm", label: "Duy trì kết quả nếu chăm sóc tốt" },
      { value: "0", label: "Tác hại đến men răng nếu làm đúng kỹ thuật" },
    ],
    longContent: [
      "Màu sắc răng bị ảnh hưởng bởi nhiều yếu tố: cà phê, trà, rượu vang, thuốc lá, tuổi tác và thậm chí một số loại thuốc kháng sinh. Tẩy trắng răng chuyên nghiệp tại phòng khám là phương pháp nhanh nhất và an toàn nhất để cải thiện màu răng đáng kể chỉ trong một buổi hẹn.",
      "Tại Nha Khoa Tâm An, chúng tôi sử dụng hệ thống tẩy trắng Zoom! WhiteSpeed hoặc Opalescence Boost — hai thương hiệu hàng đầu từ Mỹ với nồng độ hydrogen peroxide được kiểm soát chính xác. Nướu và mô mềm được bảo vệ tuyệt đối bằng màng che chắn chuyên dụng trước khi bôi gel.",
      "Đính đá thẩm mỹ (tooth gem) là xu hướng làm đẹp phổ biến trong giới trẻ. Đá Swarovski hoặc kim cương nhân tạo được gắn lên bề mặt men răng bằng composite quang trùng hợp — không khoan, không mài, hoàn toàn thuận nghịch khi muốn tháo.",
    ],
    indications: [
      "Răng ố vàng do cà phê, trà, nước ngọt có màu",
      "Răng đổi màu do hút thuốc lá",
      "Răng ngả màu tự nhiên theo tuổi tác",
      "Muốn cải thiện nụ cười trước sự kiện quan trọng (đám cưới, phỏng vấn)",
      "Muốn đính đá thẩm mỹ làm điểm nhấn cho nụ cười",
    ],
    benefits: [
      "Kết quả sáng hơn 8-12 tông màu ngay sau 1 buổi",
      "An toàn, không gây hại men răng nếu làm đúng kỹ thuật",
      "Thủ thuật không đau, không cần gây tê",
      "Tùy chọn tại phòng khám (nhanh) hoặc tại nhà (tiết kiệm)",
      "Đính đá Swarovski không mài răng, tháo được bất cứ lúc nào",
      "Kết quả duy trì 1-2 năm với chăm sóc đúng",
    ],
    process: [
      { step: 1, title: "Kiểm tra & Lấy cao răng", desc: "Làm sạch cao răng và mảng bám trước để gel tiếp xúc đều bề mặt men răng" },
      { step: 2, title: "Che chắn nướu & mô mềm", desc: "Đặt màng chắn cao su và gel bảo vệ nướu, môi hoàn toàn khỏi tiếp xúc với gel tẩy" },
      { step: 3, title: "Bôi gel tẩy trắng", desc: "Thoa đều gel hydrogen peroxide nồng độ chuyên nghiệp lên bề mặt 8-12 răng trước" },
      { step: 4, title: "Kích hoạt bằng đèn Laser/LED", desc: "Đèn kích hoạt gel tẩy, phân tách gốc oxy thấm vào men và ngà răng, phá vỡ sắc tố màu" },
      { step: 5, title: "Rửa sạch & Đánh giá kết quả", desc: "Rửa gel, so màu với thang màu trước và sau, tư vấn duy trì kết quả" },
    ],
    aftercare: [
      "Tránh đồ ăn uống có màu đậm (cà phê, trà, rượu vang đỏ) trong 48 giờ đầu",
      "Không hút thuốc lá ít nhất 48 giờ sau tẩy",
      "Dùng kem đánh răng whitening nhẹ để duy trì màu sắc",
      "Dùng ống hút khi uống đồ uống có màu để tránh tiếp xúc với răng",
      "Khám và lấy cao răng định kỳ 6 tháng/lần",
      "Tránh ăn đồ chua mạnh ngay sau tẩy (men răng tạm thời nhạy cảm hơn)",
    ],
    pricing: [
      { name: "Tẩy trắng Laser tại phòng khám", price: "1.500.000 – 2.500.000đ", highlight: true, note: "Sáng ngay sau 60 phút" },
      { name: "Tẩy trắng Opalescence tại nhà", price: "1.000.000 – 1.500.000đ", note: "Kèm khay và gel 10 ngày" },
      { name: "Đính đá thẩm mỹ Swarovski", price: "300.000 – 500.000đ/viên" },
      { name: "Tháo đá thẩm mỹ", price: "100.000đ/viên" },
    ],
    whyTamAn: [
      { icon: "Star", title: "Gel tẩy thương hiệu Mỹ chính hãng", desc: "Sử dụng Zoom! WhiteSpeed và Opalescence — hai thương hiệu tẩy trắng được nha sĩ Mỹ tin dùng nhất." },
      { icon: "Shield", title: "Bảo vệ nướu tuyệt đối", desc: "Màng che chắn chuyên dụng ngăn gel tiếp xúc nướu và mô mềm — an toàn 100% cho mô xung quanh." },
      { icon: "Zap", title: "Kết quả tức thì sau 1 buổi", desc: "Sáng hơn 8-12 tông màu chỉ sau 60 phút ngồi tại ghế — kịp cho sự kiện ngày mai." },
    ],
    gallery: [
      "/images/khach-hang-hai-long-nha-khoa-tam-an-nam-dinh.jpg",
      "/images/noi-that-phong-kham-nha-khoa-tam-an-hien-dai-nam-dinh.jpg",
    ],
    faqs: [
      { q: "Tẩy trắng răng có hại men không?", a: "Với gel chuyên nghiệp nồng độ kiểm soát và thời gian phù hợp, tẩy trắng tại phòng khám không gây hại men răng. Nghiên cứu lâm sàng trên 10 năm không ghi nhận mòn men do tẩy trắng đúng kỹ thuật." },
      { q: "Răng có nhạy cảm sau khi tẩy trắng không?", a: "Khoảng 30-40% bệnh nhân cảm thấy răng nhạy cảm thoáng qua trong 24-48 giờ sau tẩy. Đây là hiện tượng bình thường và tự hết. Kem đánh răng cho răng nhạy cảm giúp giảm triệu chứng." },
      { q: "Bao lâu cần tẩy trắng lại?", a: "Tùy thói quen ăn uống và vệ sinh: người uống cà phê/trà nhiều khoảng 9-12 tháng, người ít dùng đồ có màu có thể 18-24 tháng mới cần tẩy lại." },
      { q: "Răng sứ có tẩy trắng được không?", a: "Không. Gel tẩy trắng chỉ tác dụng lên men răng thật, không thay đổi màu sứ. Nếu muốn thay đổi màu răng sứ, cần làm lại mão sứ mới." },
    ],
    priceFrom: "1.000.000đ",
  },

  /* ─────────────────────────────────── 7. RĂNG SỨ ─ */
  {
    id: "rang-su-tham-my",
    slug: "rang-su-tham-my",
    title: "Răng Sứ Thẩm Mỹ",
    shortDesc: "Phục hình răng sứ cao cấp từ Đức, Mỹ, Nhật với công nghệ CAD/CAM chính xác tuyệt đối.",
    fullDesc:
      "Răng sứ thẩm mỹ tại Tâm An được gia công bằng công nghệ CAD/CAM từ vật liệu sứ nhập khẩu cao cấp. Từ veneer mỏng 0.3mm đến mão sứ toàn phần và cầu sứ, chúng tôi mang lại hàm răng đẹp tự nhiên, bền vững với bảo hành đến 15 năm.",
    icon: "Diamond",
    image: "/images/khach-hang-hai-long-nha-khoa-tam-an-nam-dinh.jpg",
    category: "Phục hình thẩm mỹ",
    duration: "2 – 3 buổi hẹn",
    anesthesia: "Gây tê cục bộ khi mài cùi",
    recovery: "1 – 2 ngày ê nhẹ",
    stats: [
      { value: "0.3mm", label: "Độ mỏng của veneer tối thiểu" },
      { value: "15 năm", label: "Bảo hành sứ Lava 3M" },
      { value: "CAD/CAM", label: "Công nghệ gia công sứ" },
      { value: "3-5", label: "Ngày hoàn thành mão sứ" },
    ],
    longContent: [
      "Răng sứ thẩm mỹ là giải pháp phục hình hiệu quả cho nhiều vấn đề nha khoa: răng bị mẻ, vỡ, sâu lớn, đổi màu không tẩy được, răng ngắn, răng có hình dạng bất thường hoặc khoảng hở giữa răng. Kết quả là hàm răng đều đẹp, trắng sáng, tự nhiên với độ bền cao.",
      "Tại Nha Khoa Tâm An, quy trình bắt đầu bằng Digital Smile Design (DSD) — phân tích khuôn mặt, tỷ lệ vàng và thiết kế nụ cười lý tưởng trên màn hình máy tính trước khi thực hiện. Sau khi bệnh nhân đồng ý với thiết kế, bác sĩ mài cùi tối thiểu và scan 3D kỹ thuật số thay thế lấy dấu truyền thống.",
      "Sứ Lava 3M (Thụy Điển) và IPS e.max Press (Liechtenstein) là hai vật liệu cao cấp nhất hiện nay, với độ trong suốt và phản quang gần giống răng thật nhất. Hệ thống CAD/CAM gia công với độ chính xác micromet, đảm bảo mão sứ khớp hoàn hảo với cùi răng và nướu viền.",
    ],
    indications: [
      "Răng bị mẻ, vỡ do chấn thương hoặc sâu lớn",
      "Răng đổi màu nặng không đáp ứng tẩy trắng",
      "Răng có hình dạng bất thường, quá nhỏ hoặc ngắn",
      "Khoảng hở giữa răng (diastema) muốn đóng lại",
      "Răng đã lấy tủy cần bọc mão bảo vệ",
      "Muốn cải thiện toàn bộ thẩm mỹ hàm răng",
    ],
    benefits: [
      "Digital Smile Design — xem kết quả trước khi thực hiện",
      "CAD/CAM chính xác micromet, khớp cắn hoàn hảo",
      "Vật liệu sứ nhập khẩu Đức, Mỹ, Nhật — độ bền cao",
      "Màu sắc tự nhiên, phản quang như răng thật",
      "Mài cùi tối thiểu, bảo tồn răng thật tối đa",
      "Bảo hành lên đến 15 năm (sứ Lava 3M)",
    ],
    process: [
      { step: 1, title: "Thiết kế nụ cười DSD", desc: "Chụp ảnh, phân tích tỷ lệ vàng, thiết kế hàm răng lý tưởng trên phần mềm và trình bày cho bệnh nhân" },
      { step: 2, title: "Mài cùi tối thiểu", desc: "Gây tê, mài cùi đúng chuẩn theo loại phục hình (veneer: 0.3-0.7mm, mão: 1-1.5mm xung quanh)" },
      { step: 3, title: "Scan 3D kỹ thuật số", desc: "Scan nội khoang 3D thay lấy dấu truyền thống, gửi file kỹ thuật số cho lab CAD/CAM" },
      { step: 4, title: "Đeo răng tạm composite", desc: "Đeo răng tạm đẹp trong 3-5 ngày chờ lab gia công sứ, bảo vệ cùi và duy trì thẩm mỹ" },
      { step: 5, title: "Thử sứ & Điều chỉnh", desc: "Thử mão/veneer sứ trên miệng, kiểm tra màu sắc, độ khít, khớp cắn và điều chỉnh nếu cần" },
      { step: 6, title: "Gắn sứ vĩnh viễn", desc: "Gắn bằng cement đặc biệt, kiểm tra khớp cắn lần cuối, đánh bóng và hướng dẫn bảo quản" },
    ],
    technology: ["CAD/CAM milling", "Digital Smile Design (DSD)", "Scan nội khoang 3D", "Cement dán sứ chuyên dụng"],
    aftercare: [
      "Tránh cắn thức ăn cứng (xương, đá, hạt) bằng răng sứ",
      "Không dùng răng mở nắp chai hoặc cắt vật cứng",
      "Dùng chỉ nha khoa nhẹ nhàng quanh viền nướu của mão",
      "Khám và kiểm tra răng sứ định kỳ 6 tháng/lần",
      "Nếu cảm thấy khớp cắn lạ hoặc ê buốt, tái khám ngay",
    ],
    pricing: [
      { name: "Veneer sứ thẩm mỹ", price: "3.000.000 – 8.000.000đ/răng", note: "Mài tối thiểu 0.3-0.7mm" },
      { name: "Mão sứ toàn sứ thông thường", price: "1.500.000 – 3.000.000đ/răng" },
      { name: "Mão sứ Cerec (IPS e.max)", price: "5.000.000 – 8.000.000đ/răng", highlight: true },
      { name: "Mão sứ Lava 3M (Thụy Điển)", price: "8.000.000 – 15.000.000đ/răng", highlight: true, note: "Bảo hành 15 năm" },
      { name: "Inlay/Onlay sứ", price: "2.000.000 – 5.000.000đ/răng" },
      { name: "Cầu sứ (3 đơn vị)", price: "Từ 6.000.000đ", note: "Giá tùy loại sứ" },
    ],
    compare: {
      title: "So Sánh Các Loại Sứ Thẩm Mỹ",
      headers: ["Loại sứ", "Độ thẩm mỹ", "Độ bền", "Bảo hành", "Chi phí"],
      rows: [
        { name: "Sứ thông thường", values: ["Tốt", "5-7 năm", "1 năm", "Thấp"] },
        { name: "IPS e.max Press", values: ["Rất tốt", "10-12 năm", "5 năm", "Trung bình"] },
        { name: "Lava 3M (Thụy Điển)", values: ["Xuất sắc", "15+ năm", "15 năm", "Cao"] },
      ],
    },
    whyTamAn: [
      { icon: "Monitor", title: "Digital Smile Design trước khi mài", desc: "Bạn thấy kết quả mong đợi trên màn hình trước khi bác sĩ chạm vào răng — yên tâm 100%." },
      { icon: "Cpu", title: "CAD/CAM chính xác micromet", desc: "Không dùng lò truyền thống. Gia công kỹ thuật số đảm bảo mão sứ khớp hoàn hảo ngay từ lần đầu." },
      { icon: "Diamond", title: "Vật liệu nhập khẩu chính hãng", desc: "Sứ Lava 3M Thụy Điển và IPS e.max Press — cung cấp độ trong suốt và màu sắc sống động nhất." },
    ],
    gallery: [
      "/images/khach-hang-hai-long-nha-khoa-tam-an-nam-dinh.jpg",
      "/images/noi-that-phong-kham-nha-khoa-tam-an-hien-dai-nam-dinh.jpg",
      "/images/doi-ngu-bac-si-nha-khoa-tam-an-chuyen-nghiep.jpg",
    ],
    faqs: [
      { q: "Răng sứ bền được bao lâu?", a: "Tùy loại: sứ thường 5-7 năm, IPS e.max 10-12 năm, Lava 3M có thể 15-20 năm nếu chăm sóc đúng. Tuổi thọ phụ thuộc nhiều vào thói quen ăn uống và vệ sinh răng miệng." },
      { q: "Bọc răng sứ có đau không?", a: "Mài cùi được gây tê hoàn toàn nên không đau trong quá trình. Sau hết tê, cùi răng có thể ê nhẹ 1-3 ngày — hoàn toàn bình thường và tự hết." },
      { q: "Veneer khác mão sứ như thế nào?", a: "Veneer mỏng 0.3-0.7mm, chỉ dán lên mặt ngoài răng, mài ít hơn nhiều. Phù hợp cho răng còn cấu trúc tốt, chỉ cần cải thiện thẩm mỹ. Mão sứ bọc toàn bộ răng, dùng cho răng tổn thương nhiều hơn." },
      { q: "Có cần lấy tủy trước khi bọc sứ không?", a: "Không nhất thiết. Nếu tủy còn sống khỏe, bác sĩ sẽ cố gắng bảo tồn. Chỉ lấy tủy khi răng đã chết tủy hoặc cùi không đủ cao để giữ mão." },
      { q: "Bao nhiêu chiếc răng nên làm sứ cùng lúc?", a: "Thường làm theo số chẵn trong cùng hàm để màu sắc và hình dạng đồng đều. Nhiều người làm 6-8 răng trước hàm trên cùng lúc để tiết kiệm thời gian và đồng đều thẩm mỹ." },
    ],
    priceFrom: "1.500.000đ/răng",
    testimonialId: 3,
  },

  /* ─────────────────────────────────── 8. NHA CHU ─ */
  {
    id: "dieu-tri-nha-chu",
    slug: "dieu-tri-nha-chu",
    title: "Điều Trị Nha Chu",
    shortDesc: "Điều trị viêm nướu, viêm nha chu chuyên sâu — bảo vệ nền tảng sức khỏe răng miệng toàn diện.",
    fullDesc:
      "Nha chu là các mô nâng đỡ răng gồm nướu, xương ổ răng, cement và dây chằng nha chu. Viêm nha chu không điều trị là nguyên nhân số 1 gây mất răng ở người trưởng thành. Tại Tâm An, chúng tôi điều trị chuyên sâu theo từng giai đoạn: cạo vôi dưới nướu, xử lý túi nha chu, ghép nướu và xây dựng lịch duy trì dài hạn.",
    icon: "Heart",
    image: "/images/noi-that-phong-kham-nha-khoa-tam-an-hien-dai-nam-dinh.jpg",
    category: "Điều trị nha chu",
    duration: "60 – 120 phút/buổi",
    anesthesia: "Gây tê cục bộ",
    recovery: "1 – 3 ngày",
    stats: [
      { value: "#1", label: "Nguyên nhân mất răng người trưởng thành" },
      { value: "47%", label: "Người trên 30 tuổi bị viêm nha chu" },
      { value: "4", label: "Giai đoạn phần tư hàm điều trị" },
      { value: "3-6", label: "Tháng tái khám duy trì một lần" },
    ],
    longContent: [
      "Viêm nha chu là bệnh nhiễm khuẩn mãn tính do vi khuẩn trong mảng bám phá hủy dần dây chằng nha chu và xương ổ răng. Bệnh diễn tiến âm thầm, không đau trong nhiều năm cho đến khi răng lung lay — đây là lý do nhiều bệnh nhân đến muộn khi xương hàm đã tiêu đáng kể.",
      "Nghiên cứu khoa học đã chứng minh mối liên hệ chặt chẽ giữa bệnh nha chu và các bệnh toàn thân: đái tháo đường (bệnh nha chu làm tăng HbA1c), bệnh tim mạch (vi khuẩn nha chu có trong mảng xơ vữa động mạch), sinh non và thậm chí ung thư tụy. Điều trị nha chu vì vậy không chỉ bảo vệ răng mà còn bảo vệ sức khỏe toàn thân.",
      "Tại Nha Khoa Tâm An, chúng tôi áp dụng phác đồ điều trị nha chu theo tiêu chuẩn EFP (European Federation of Periodontology): đánh giá toàn diện, điều trị nguyên nhân (cạo vôi dưới nướu có gây tê, xử lý bề mặt chân răng), đánh giá lại sau 8-12 tuần và xây dựng lịch duy trì tối thiểu mỗi 3-6 tháng/lần.",
    ],
    indications: [
      "Nướu sưng đỏ, chảy máu khi đánh răng hoặc tự nhiên",
      "Hôi miệng dai dẳng dù đã vệ sinh kỹ",
      "Nướu tụt xuống, răng có vẻ dài hơn bình thường",
      "Răng lung lay, thay đổi khớp cắn",
      "Túi nha chu sâu hơn 4mm trên phim",
      "Tiểu đường — cần kiểm soát nha chu để ổn định đường huyết",
    ],
    warningsigns: [
      "Chảy máu nướu khi đánh răng hàng ngày",
      "Nướu sưng đỏ, có mủ giữa răng và nướu",
      "Răng lung lay không do va chạm",
      "Có vị mủ hoặc tanh trong miệng",
      "Hôi miệng không hết dù dùng nước súc miệng",
    ],
    benefits: [
      "Ngăn chặn tiến triển bệnh, bảo tồn răng thật",
      "Loại bỏ vi khuẩn gốc rễ — hơi thở thơm mát trở lại",
      "Bảo vệ xương hàm và cấu trúc nâng đỡ răng",
      "Cải thiện kiểm soát đường huyết ở bệnh nhân tiểu đường",
      "Giảm nguy cơ bệnh tim mạch liên quan đến nha chu",
      "Tạo nền tảng tốt trước khi làm implant hoặc phục hình",
    ],
    process: [
      { step: 1, title: "Đánh giá nha chu toàn diện", desc: "Đo túi nha chu 6 điểm/răng, chụp phim xương ổ (BW xray), ghi nhận chỉ số viêm, chảy máu" },
      { step: 2, title: "Lấy cao răng toàn hàm", desc: "Siêu âm lấy vôi trên và sát nướu, làm sạch bề mặt men và cementum lộ" },
      { step: 3, title: "Cạo vôi dưới nướu (SRP)", desc: "Gây tê từng phần tư hàm, dùng curette cạo sạch vôi dưới nướu và làm nhẵn bề mặt chân răng để ngăn vi khuẩn bám lại" },
      { step: 4, title: "Bơm rửa túi nha chu", desc: "Bơm dung dịch chlorhexidine 0.12% vào túi nha chu để khử khuẩn sâu bên trong" },
      { step: 5, title: "Đánh giá lại sau 8-12 tuần", desc: "Đo lại túi nha chu, đánh giá đáp ứng điều trị. Quyết định can thiệp phẫu thuật nếu túi > 6mm còn tồn tại" },
      { step: 6, title: "Lịch duy trì nha chu (SPT)", desc: "Tái khám mỗi 3-6 tháng: cạo vôi, đo túi, đánh giá xương — ngăn tái phát dài hạn" },
    ],
    aftercare: [
      "Đánh răng 2 lần/ngày với bàn chải lông mềm sau điều trị",
      "Dùng bàn chải kẽ và chỉ nha khoa hàng ngày",
      "Súc miệng chlorhexidine 0.12% hai lần/ngày trong 2 tuần sau điều trị",
      "Tái khám đúng lịch duy trì (SPT) — không bỏ cuộc vì hết triệu chứng",
      "Kiểm soát đường huyết nếu có tiểu đường",
      "Bỏ hút thuốc — hút thuốc tăng nguy cơ tái phát nha chu gấp 5 lần",
    ],
    pricing: [
      { name: "Lấy cao răng cơ bản (2 hàm)", price: "200.000 – 500.000đ" },
      { name: "Cạo vôi dưới nướu (mỗi phần tư hàm)", price: "500.000 – 1.000.000đ", highlight: true },
      { name: "Điều trị nha chu toàn hàm (4 phần tư)", price: "2.000.000 – 5.000.000đ", highlight: true },
      { name: "Tái khám duy trì SPT", price: "200.000 – 500.000đ/lần" },
      { name: "Phẫu thuật nha chu (nếu cần)", price: "Tư vấn trực tiếp", note: "Ca nặng, túi > 6mm" },
    ],
    whyTamAn: [
      { icon: "ClipboardList", title: "Đánh giá nha chu theo tiêu chuẩn EFP", desc: "Quy trình đo túi 6 điểm/răng, phim BW định kỳ — theo tiêu chuẩn quốc tế Châu Âu." },
      { icon: "HeartPulse", title: "Kết hợp quản lý bệnh toàn thân", desc: "Phối hợp với bác sĩ điều trị bệnh nền (tiểu đường, tim mạch) để tối ưu hóa kết quả điều trị." },
      { icon: "RefreshCw", title: "Lịch SPT dài hạn cá nhân hóa", desc: "Mỗi bệnh nhân có lịch duy trì riêng dựa trên mức độ bệnh và nguy cơ tái phát — không theo công thức chung." },
    ],
    gallery: [
      "/images/bac-si-dieu-tri-rang-nha-khoa-tam-an-nam-dinh.jpg",
      "/images/noi-that-phong-kham-nha-khoa-tam-an-hien-dai-nam-dinh.jpg",
    ],
    faqs: [
      { q: "Dấu hiệu nào cho thấy bị viêm nha chu?", a: "Nướu sưng đỏ, chảy máu khi đánh răng, hôi miệng dai dẳng, nướu tụt và răng lung lay là các dấu hiệu cần gặp bác sĩ ngay. Nhiều trường hợp không đau cho đến khi bệnh đã nặng." },
      { q: "Điều trị nha chu có đau không?", a: "Cạo vôi dưới nướu được gây tê cục bộ trước nên không đau trong thủ thuật. Sau khi hết tê có thể ê nướu 1-2 ngày, dùng ibuprofen theo đơn sẽ giảm tốt." },
      { q: "Bệnh nha chu có chữa khỏi được không?", a: "Viêm nướu (giai đoạn nhẹ) chữa khỏi hoàn toàn. Viêm nha chu (đã tiêu xương) không lấy lại được xương đã mất, nhưng điều trị và duy trì tốt có thể ngăn tiến triển thêm và giữ răng lâu dài." },
      { q: "Có thể làm implant khi đang bị nha chu không?", a: "Không. Bắt buộc phải điều trị nha chu ổn định trước khi cắm implant. Nha chu hoạt động là nguyên nhân hàng đầu gây thất bại implant (peri-implantitis)." },
      { q: "Tiểu đường ảnh hưởng như thế nào đến nha chu?", a: "Tiểu đường và nha chu ảnh hưởng lẫn nhau theo cơ chế hai chiều: tiểu đường làm nha chu nặng hơn, nha chu làm tăng đề kháng insulin. Điều trị nha chu hiệu quả có thể giảm HbA1c khoảng 0.4%." },
    ],
    priceFrom: "500.000đ",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
