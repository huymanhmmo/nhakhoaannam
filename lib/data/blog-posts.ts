export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string; // HTML content
  category: string;
  date: string;
  readTime: string;
  author: string;
  tags: string[];
  image?: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "hon-80-benh-ly-rang-mieng-phat-hien-khi-kham-dinh-ky",
    title: "Hơn 80 Bệnh Lý Răng Miệng Được Phát Hiện Khi Khám Định Kỳ",
    excerpt: "Khám răng định kỳ 6 tháng/lần không chỉ giúp làm sạch vôi răng mà còn giúp phát hiện sớm hơn 80 bệnh lý nguy hiểm...",
    category: "Chăm Sóc Răng Miệng",
    date: "2024-03-15",
    readTime: "5 phút",
    author: "Đội ngũ Nha Khoa Tâm An",
    tags: ["khám răng định kỳ", "bệnh lý răng miệng", "phòng ngừa"],
    image: "/images/phong-kham-dong-khach-nha-khoa-tam-an-nam-dinh.jpg",
    content: `
      <h2>Tại sao cần khám răng định kỳ 6 tháng/lần?</h2>
      <p>Theo Tổ chức Y tế Thế giới (WHO), hơn 3,5 tỷ người trên toàn cầu mắc các bệnh lý răng miệng. Tại Việt Nam, tỷ lệ sâu răng ở người lớn lên đến 85% — phần lớn do không khám định kỳ.</p>
      <p>Khám răng định kỳ 6 tháng/lần tại Nha Khoa Tâm An giúp phát hiện sớm hơn 80 loại bệnh lý, từ sâu răng nhỏ đến các vấn đề nghiêm trọng hơn như ung thư miệng, bệnh nha chu...</p>

      <h2>80+ bệnh lý có thể phát hiện qua khám định kỳ</h2>
      <h3>Nhóm bệnh về răng</h3>
      <ul>
        <li><strong>Sâu răng giai đoạn sớm</strong> — phát hiện sớm giúp điều trị đơn giản, chi phí thấp</li>
        <li><strong>Mòn răng</strong> do nghiến răng, uống nước có ga, chải răng sai cách</li>
        <li><strong>Nứt vỡ răng</strong> — thường không đau cho đến khi lan đến tủy</li>
        <li><strong>Răng chết tủy</strong> — phát hiện qua phim X-quang</li>
        <li><strong>Tiêu chân răng</strong></li>
      </ul>
      <h3>Nhóm bệnh về nướu và nha chu</h3>
      <ul>
        <li><strong>Viêm nướu</strong> — giai đoạn đầu của bệnh nha chu, hoàn toàn có thể đảo ngược</li>
        <li><strong>Viêm nha chu</strong> — phá hủy xương ổ răng nếu không điều trị kịp thời</li>
        <li><strong>Tụt nướu</strong></li>
        <li><strong>Áp xe nướu</strong></li>
      </ul>
      <h3>Các bệnh lý nghiêm trọng hơn</h3>
      <ul>
        <li><strong>Loét miệng tái phát</strong> — cần phân biệt với tổn thương ác tính</li>
        <li><strong>Bạch sản (leukoplakia)</strong> — tổn thương tiền ung thư</li>
        <li><strong>Ung thư miệng</strong> — phát hiện sớm qua khám lâm sàng</li>
        <li><strong>U nang xương hàm</strong> — phát hiện qua X-quang</li>
      </ul>

      <h2>Quy trình khám định kỳ tại Nha Khoa Tâm An</h2>
      <ol>
        <li><strong>Khám lâm sàng toàn diện</strong> — kiểm tra răng, nướu, niêm mạc miệng, hạch bạch huyết</li>
        <li><strong>Chụp X-quang toàn cảnh miễn phí</strong> — phát hiện tổn thương ẩn không nhìn thấy bằng mắt thường</li>
        <li><strong>Đánh giá rủi ro</strong> — xác định nguy cơ sâu răng, bệnh nha chu cá nhân</li>
        <li><strong>Lấy cao răng và đánh bóng</strong> nếu cần</li>
        <li><strong>Tư vấn phòng ngừa</strong> cá nhân hóa</li>
      </ol>

      <h2>Chi phí khám định kỳ tại Tâm An</h2>
      <p>Khám và tư vấn hoàn toàn <strong>miễn phí</strong>. Chụp X-quang toàn cảnh chỉ <strong>90.000đ</strong>. Lấy cao răng từ <strong>150.000đ</strong>.</p>
      <p>Phòng ngừa luôn rẻ hơn điều trị — một ca điều trị tủy có thể tốn từ 1-3 triệu đồng trong khi phát hiện sớm chỉ cần trám răng vài trăm nghìn.</p>
    `,
  },
  {
    slug: "su-that-kinh-hoang-ve-nuoc-ngot-co-ga",
    title: "Sự Thật Kinh Hoàng Về Nước Ngọt Có Ga Và Răng Miệng",
    excerpt: "Nước ngọt có ga chứa acid carbonic và đường - kẻ thù số 1 của men răng. Tìm hiểu tác hại và cách bảo vệ răng...",
    category: "Kiến Thức Chung",
    date: "2024-02-20",
    readTime: "4 phút",
    author: "Đội ngũ Nha Khoa Tâm An",
    tags: ["nước ngọt có ga", "mòn men răng", "bảo vệ răng"],
    image: "/images/bac-si-dieu-tri-rang-nha-khoa-tam-an-nam-dinh.jpg",
    content: `
      <h2>Nước ngọt có ga ảnh hưởng đến răng như thế nào?</h2>
      <p>Nước ngọt có ga (cola, soda, nước tăng lực) là một trong những nguyên nhân hàng đầu gây hại cho men răng. Chúng chứa hai "kẻ thù kép" là <strong>acid carbonic (pH 2.5-3.5)</strong> và <strong>hàm lượng đường cao</strong>.</p>

      <h2>3 cơ chế phá hủy răng của nước ngọt có ga</h2>
      <h3>1. Mòn men răng do acid</h3>
      <p>pH trung hòa của miệng là 7. Khi pH xuống dưới 5.5, men răng bắt đầu bị hòa tan. Nước ngọt có ga có pH từ 2.5 đến 3.5 — thấp hơn ngưỡng an toàn tới 100 lần theo thang đo logarithm.</p>
      <p>Chỉ cần uống 20 phút là men răng bắt đầu bị mòn. Uống thường xuyên trong nhiều năm → răng ê buốt, mòn, vỡ.</p>

      <h3>2. Sâu răng do đường</h3>
      <p>Vi khuẩn Streptococcus mutans trong miệng ăn đường và thải ra acid lactic — gây sâu răng. Một lon Coca-Cola chứa khoảng 39g đường (tương đương 10 muỗng cà phê).</p>

      <h3>3. Khô miệng</h3>
      <p>Caffeine trong nhiều loại nước có ga gây lợi tiểu, làm giảm tiết nước bọt. Nước bọt có vai trò trung hòa acid và bảo vệ men răng — khi giảm nước bọt, răng mất đi lá chắn tự nhiên quan trọng.</p>

      <h2>Dấu hiệu nhận biết răng đã bị tổn thương</h2>
      <ul>
        <li>Răng nhạy cảm, ê buốt khi uống đồ lạnh/nóng</li>
        <li>Răng có màu vàng đậm hơn (lớp ngà răng lộ ra khi men mỏng đi)</li>
        <li>Bề mặt răng nhẵn bóng bất thường hoặc có vết lõm</li>
        <li>Rìa răng cửa mỏng, dễ vỡ</li>
      </ul>

      <h2>Cách bảo vệ răng nếu vẫn muốn uống nước ngọt có ga</h2>
      <ol>
        <li><strong>Dùng ống hút</strong> — giảm tiếp xúc của nước ngọt với mặt răng</li>
        <li><strong>Súc miệng bằng nước lọc</strong> ngay sau khi uống</li>
        <li><strong>Không chải răng ngay</strong> sau khi uống — đợi ít nhất 30 phút để men răng cứng trở lại</li>
        <li><strong>Uống nhanh</strong>, không nhấp từng ngụm nhỏ kéo dài</li>
        <li><strong>Nhai kẹo cao su không đường</strong> — kích thích tiết nước bọt</li>
        <li><strong>Khám răng định kỳ</strong> để phát hiện sớm tổn thương</li>
      </ol>
    `,
  },
  {
    slug: "chai-rang-dung-cach",
    title: "Chải Răng Đúng Cách - Hướng Dẫn Chi Tiết Từ Bác Sĩ",
    excerpt: "Phần lớn người Việt đang chải răng sai cách! Bác sĩ Nha Khoa Tâm An hướng dẫn kỹ thuật chải răng chuẩn Bass...",
    category: "Chăm Sóc Răng Miệng",
    date: "2024-02-10",
    readTime: "6 phút",
    author: "Đội ngũ Nha Khoa Tâm An",
    tags: ["chải răng đúng cách", "kỹ thuật Bass", "vệ sinh răng miệng"],
    image: "/images/bac-si-truong-nha-khoa-tam-an-nam-dinh.jpg",
    content: `
      <h2>Tại sao cách chải răng quan trọng hơn bạn nghĩ?</h2>
      <p>Nghiên cứu cho thấy hơn 70% người Việt chải răng sai kỹ thuật. Hậu quả là mảng bám không được loại bỏ hoàn toàn, gây sâu răng và bệnh nha chu ngay cả khi chải răng đều đặn 2 lần/ngày.</p>

      <h2>Kỹ thuật chải răng Bass — chuẩn của nha khoa thế giới</h2>
      <p>Kỹ thuật Bass là phương pháp được Hiệp hội Nha khoa Mỹ (ADA) và hầu hết tổ chức nha khoa quốc tế khuyến nghị.</p>

      <h3>Bước 1: Đặt bàn chải đúng góc</h3>
      <p>Đặt đầu bàn chải tạo <strong>góc 45 độ</strong> so với đường viền nướu. Một nửa lông bàn chải tiếp xúc với răng, một nửa tiếp xúc với nướu.</p>

      <h3>Bước 2: Chuyển động nhỏ, nhẹ nhàng</h3>
      <p>Chuyển động tròn nhỏ (đường kính 1-2mm) hoặc rung nhẹ theo chiều ngang. <strong>KHÔNG chải theo chiều ngang mạnh</strong> — đây là sai lầm phổ biến nhất gây mòn cổ răng.</p>

      <h3>Bước 3: Thứ tự chải</h3>
      <ol>
        <li>Mặt ngoài hàm trên (từ trái sang phải)</li>
        <li>Mặt ngoài hàm dưới</li>
        <li>Mặt trong hàm trên</li>
        <li>Mặt trong hàm dưới (dựng bàn chải thẳng đứng cho răng cửa)</li>
        <li>Mặt nhai tất cả các răng</li>
        <li>Chải lưỡi</li>
      </ol>

      <h3>Bước 4: Thời gian</h3>
      <p>Chải ít nhất <strong>2 phút</strong> — hẹn giờ nếu cần. Hầu hết mọi người thực tế chỉ chải khoảng 45 giây.</p>

      <h2>Các sai lầm phổ biến cần tránh</h2>
      <ul>
        <li>❌ <strong>Chải răng ngay sau khi ăn</strong> — đợi ít nhất 30 phút, đặc biệt sau khi ăn/uống thức chua</li>
        <li>❌ <strong>Chải quá mạnh</strong> — gây mòn cổ răng và tụt nướu</li>
        <li>❌ <strong>Bàn chải lông cứng</strong> — dùng lông mềm hoặc siêu mềm</li>
        <li>❌ <strong>Không thay bàn chải</strong> — thay mới mỗi 3 tháng hoặc khi lông tòe</li>
        <li>❌ <strong>Quên chỉ nha khoa</strong> — bàn chải chỉ làm sạch 60% bề mặt răng</li>
      </ul>

      <h2>Công cụ hỗ trợ — nên dùng thêm gì?</h2>
      <ul>
        <li><strong>Chỉ nha khoa (dental floss)</strong> — bắt buộc, tối thiểu 1 lần/ngày</li>
        <li><strong>Nước súc miệng kháng khuẩn</strong> — fluoride, không chứa cồn</li>
        <li><strong>Máy tăm nước (water flosser)</strong> — tốt cho người có niềng răng, cầu răng</li>
        <li><strong>Bàn chải điện</strong> — hiệu quả hơn bàn chải tay 21% theo nghiên cứu Cochrane</li>
      </ul>
    `,
  },
  {
    slug: "nhung-cau-hoi-thuong-gap-ve-cay-ghep-implant",
    title: "25 Câu Hỏi Thường Gặp Về Cấy Ghép Implant",
    excerpt: "Trồng răng implant có đau không? Chi phí bao nhiêu? Bền được bao lâu? Giải đáp tất cả thắc mắc về implant...",
    category: "Implant",
    date: "2024-01-25",
    readTime: "8 phút",
    author: "Đội ngũ Nha Khoa Tâm An",
    tags: ["implant", "trồng răng", "cấy ghép implant", "flapless implant"],
    image: "/images/bac-si-trong-rang-implant-xquang-nha-khoa-tam-an.jpg",
    content: `
      <h2>Implant là gì?</h2>
      <p>Implant nha khoa (cấy ghép nha khoa) là phương pháp thay thế chân răng bị mất bằng một trụ titanium được cắm vào xương hàm. Trụ này hoạt động như chân răng nhân tạo, sau đó gắn mão sứ lên trên để phục hồi cả chức năng nhai lẫn thẩm mỹ.</p>

      <h2>Câu hỏi về thủ thuật</h2>

      <h3>1. Cắm implant có đau không?</h3>
      <p>Với kỹ thuật <strong>Flapless Implant</strong> tại Nha Khoa Tâm An và thuốc tê cục bộ hiệu quả, bệnh nhân hầu như không cảm thấy đau trong quá trình phẫu thuật. Sau khi hết thuốc tê (3-4 giờ), có thể có cảm giác khó chịu nhẹ trong 1-2 ngày, kiểm soát tốt bằng thuốc giảm đau thông thường.</p>

      <h3>2. Flapless Implant là gì? Khác gì với implant truyền thống?</h3>
      <p>Flapless Implant là kỹ thuật tiên tiến cắm implant <strong>trực tiếp qua nướu</strong> mà không cần rạch và lật vạt nướu. Ưu điểm:</p>
      <ul>
        <li>Không rạch nướu → ít đau, ít sưng sau phẫu thuật</li>
        <li>Hồi phục nhanh hơn (2-3 ngày thay vì 7-10 ngày)</li>
        <li>Nguy cơ nhiễm trùng thấp hơn</li>
        <li>Bảo tồn xương và nướu tốt hơn</li>
      </ul>

      <h3>3. Robot X-Guide là gì?</h3>
      <p>X-Guide là hệ thống định vị phẫu thuật thời gian thực, chính xác đến <strong>0.1mm</strong>. Kết hợp với CT scan 3D, robot này lên kế hoạch vị trí cắm implant tối ưu và hướng dẫn bác sĩ thực hiện chính xác tuyệt đối — như GPS trong phẫu thuật.</p>

      <h3>4. Quá trình điều trị mất bao lâu?</h3>
      <p>Tổng thời gian từ khi cắm implant đến khi có răng hoàn chỉnh: <strong>3-6 tháng</strong></p>
      <ul>
        <li>Ngày 1: Cắm trụ implant (30-60 phút/răng)</li>
        <li>2-3 tháng: Implant tích hợp với xương hàm (osseointegration)</li>
        <li>Sau tích hợp: Gắn mão sứ CAD/CAM (1-2 tuần)</li>
      </ul>

      <h2>Câu hỏi về độ bền và chăm sóc</h2>

      <h3>5. Implant có bền được mãi mãi không?</h3>
      <p>Trụ titanium có thể tồn tại <strong>suốt đời</strong> nếu chăm sóc đúng cách (tỷ lệ thành công sau 10 năm trên 95% theo nghiên cứu quốc tế). Mão sứ có thể cần thay sau 10-20 năm do mài mòn tự nhiên.</p>

      <h3>6. Chăm sóc implant như thế nào?</h3>
      <p>Chăm sóc tương tự răng thật: chải răng 2 lần/ngày, dùng chỉ nha khoa hoặc máy tăm nước, khám định kỳ 6 tháng/lần. Không cần chế độ chăm sóc đặc biệt phức tạp.</p>

      <h2>Câu hỏi về chi phí</h2>

      <h3>7. Chi phí trồng răng implant tại Tâm An bao nhiêu?</h3>
      <p>Tùy loại implant và mão sứ:</p>
      <ul>
        <li>Implant Hàn Quốc (MegaGen, Osstem): từ 12 triệu/răng</li>
        <li>Implant Mỹ (Nobel Biocare): từ 25 triệu/răng</li>
        <li>Implant Thụy Sĩ (Straumann BLT): từ 35-45 triệu/răng</li>
        <li>Mão sứ: 3-8 triệu tùy loại (chưa tính trong giá trên)</li>
      </ul>
      <p>Tư vấn và báo giá chính xác sau khi khám và chụp CT 3D — <strong>hoàn toàn miễn phí</strong>.</p>
    `,
  },
  {
    slug: "mon-rang-trieu-chung-va-giai-phap",
    title: "Mòn Răng — Triệu Chứng Nhận Biết Sớm và Giải Pháp",
    excerpt: "Mòn răng không chỉ ảnh hưởng thẩm mỹ mà còn gây ê buốt, đau nhức, hỏng tủy. Nhận biết sớm để điều trị kịp thời...",
    category: "Bệnh Lý Răng Miệng",
    date: "2024-01-15",
    readTime: "5 phút",
    author: "Đội ngũ Nha Khoa Tâm An",
    tags: ["mòn răng", "nghiến răng", "bảo vệ men răng"],
    image: "/images/noi-that-phong-kham-nha-khoa-tam-an-hien-dai-nam-dinh.jpg",
    content: `
      <h2>Mòn răng là gì?</h2>
      <p>Mòn răng (tooth wear) là quá trình mất dần cấu trúc răng — men răng, ngà răng — do các nguyên nhân cơ học hoặc hóa học. Khác với sâu răng, mòn răng không phải do vi khuẩn mà do thói quen và môi trường.</p>

      <h2>4 loại mòn răng</h2>
      <ul>
        <li><strong>Mài mòn (Attrition)</strong> — do nghiến răng (bruxism), hai hàm cọ vào nhau</li>
        <li><strong>Xói mòn (Erosion)</strong> — do acid từ thức ăn/đồ uống hoặc trào ngược dạ dày</li>
        <li><strong>Mài mòn ngoại lực (Abrasion)</strong> — do chải răng sai cách, tăm xỉa răng</li>
        <li><strong>Mòn cổ răng (Abfraction)</strong> — do lực cắn không đều gây nứt tại cổ răng</li>
      </ul>

      <h2>Triệu chứng nhận biết mòn răng</h2>
      <ul>
        <li>Răng <strong>nhạy cảm, ê buốt</strong> khi ăn/uống nóng lạnh, ngọt, chua</li>
        <li>Bề mặt nhai của răng <strong>phẳng, lõm</strong> bất thường</li>
        <li>Răng <strong>ngắn dần</strong> theo thời gian</li>
        <li>Mặt trong răng cửa hàm trên <strong>lõm dạng muỗng</strong> (đặc trưng của erosion do acid)</li>
        <li>Cổ răng có <strong>vết khía hình chữ V</strong> (abfraction)</li>
        <li>Răng có màu <strong>vàng đậm hơn</strong> (lớp ngà lộ ra)</li>
      </ul>

      <h2>Điều trị mòn răng như thế nào?</h2>
      <h3>Giai đoạn nhẹ</h3>
      <ul>
        <li>Trám răng composite phục hồi hình dạng</li>
        <li>Dùng kem đánh răng tăng cường fluoride</li>
        <li>Máng chống nghiến (night guard) nếu do bruxism</li>
      </ul>
      <h3>Giai đoạn nặng</h3>
      <ul>
        <li>Bọc răng sứ toàn phần để phục hồi chiều cao cắn</li>
        <li>Điều trị tủy nếu tủy đã bị ảnh hưởng</li>
        <li>Phục hình toàn hàm trong trường hợp mòn lan rộng</li>
      </ul>
    `,
  },
  {
    slug: "cach-xu-ly-van-de-thuong-gap-trong-chinh-nha",
    title: "7 Vấn Đề Thường Gặp Trong Quá Trình Niềng Răng",
    excerpt: "Dây bị tuột, mắc cài gãy, đau sau siết dây... Cách xử lý tại nhà và khi nào cần gặp bác sĩ ngay...",
    category: "Niềng Răng",
    date: "2024-01-05",
    readTime: "6 phút",
    author: "Đội ngũ Nha Khoa Tâm An",
    tags: ["niềng răng", "chỉnh nha", "xử lý sự cố"],
    image: "/images/doi-ngu-bac-si-nha-khoa-tam-an-chuyen-nghiep.jpg",
    content: `
      <h2>7 vấn đề thường gặp khi niềng răng và cách xử lý</h2>

      <h3>1. Đau và khó chịu sau khi siết dây</h3>
      <p><strong>Nguyên nhân:</strong> Hoàn toàn bình thường — răng đang di chuyển dưới lực kéo của dây cung.</p>
      <p><strong>Xử lý:</strong> Ăn thức ăn mềm 2-3 ngày sau mỗi lần siết. Dùng thuốc giảm đau thông thường (ibuprofen, paracetamol) theo hướng dẫn. Súc miệng nước muối ấm. Cảm giác này thường giảm sau 72 giờ.</p>

      <h3>2. Mắc cài bị bong ra</h3>
      <p><strong>Nguyên nhân:</strong> Ăn thức ăn cứng/dai, va chạm, keo dán yếu.</p>
      <p><strong>Xử lý:</strong> Nếu mắc cài chỉ lỏng (vẫn còn trên dây), giữ nguyên và gọi hẹn phòng khám sớm. Nếu mắc cài rơi ra hoàn toàn, giữ lại và mang đến phòng khám. <strong>Gặp bác sĩ trong vòng 1-2 ngày</strong> để gắn lại.</p>

      <h3>3. Dây cung bị tuột ra khỏi ống cuối</h3>
      <p><strong>Nguyên nhân:</strong> Dây cung dài hơn cần thiết, thường xảy ra khi răng đã di chuyển nhiều.</p>
      <p><strong>Xử lý tạm thời:</strong> Dùng bông gòn sạch hoặc sáp nha khoa (orthodontic wax) che đầu dây để tránh cọ xát má. Không tự ý cắt dây. <strong>Gọi cho phòng khám ngay</strong>.</p>

      <h3>4. Đầu dây cung đâm vào má</h3>
      <p><strong>Xử lý:</strong> Dùng sáp nha khoa (wax) bọc đầu dây. Đây là loại sáp an toàn, mua được tại hiệu thuốc. Thông báo cho bác sĩ trong lần hẹn tiếp theo hoặc gọi điện để được tư vấn.</p>

      <h3>5. Vết loét miệng do mắc cài cọ xát</h3>
      <p><strong>Xử lý:</strong> Dùng sáp nha khoa che mắc cài hoặc dây cung gây cọ xát. Súc miệng nước muối sinh lý ấm nhiều lần/ngày. Bôi gel giảm đau chuyên dụng (Orabase, Bonjela). Vết loét thường lành trong 7-10 ngày khi má đã quen.</p>

      <h3>6. Vệ sinh răng khó, nguy cơ sâu răng</h3>
      <p><strong>Phòng ngừa:</strong> Dùng bàn chải interdental (bàn chải kẽ răng), máy tăm nước, chỉ nha khoa có lõi cứng (floss threader). Chải răng sau mỗi bữa ăn. Hạn chế đồ ngọt và nước có gas.</p>

      <h3>7. Răng có vết trắng (white spot lesion)</h3>
      <p><strong>Nguyên nhân:</strong> Mảng bám tích tụ quanh mắc cài gây mất khoáng men răng cục bộ.</p>
      <p><strong>Phòng ngừa:</strong> Vệ sinh răng kỹ lưỡng, dùng nước súc miệng fluoride. Nếu đã xuất hiện vết trắng, thông báo ngay cho bác sĩ để có phác đồ tái khoáng.</p>
    `,
  },
  {
    slug: "8-sai-lam-nghiem-trong-trong-cham-soc-rang-mieng",
    title: "8 Sai Lầm Nghiêm Trọng Cần Tránh Trong Chăm Sóc Răng Miệng",
    excerpt: "Đánh răng ngay sau khi ăn, dùng tăm, không súc miệng nước muối... là những sai lầm phổ biến đang phá hủy răng của bạn...",
    category: "Chăm Sóc Răng Miệng",
    date: "2023-12-20",
    readTime: "5 phút",
    author: "Đội ngũ Nha Khoa Tâm An",
    tags: ["chăm sóc răng miệng", "sai lầm phổ biến", "vệ sinh răng"],
    image: "/images/noi-that-phong-kham-nha-khoa-tam-an-hien-dai-nam-dinh.jpg",
    content: `
      <h2>8 sai lầm phổ biến đang phá hủy răng của bạn</h2>

      <h3>1. Chải răng ngay sau khi ăn</h3>
      <p>Sau khi ăn (đặc biệt thức ăn/uống chua), acid làm mềm men răng tạm thời. Chải ngay lúc này sẽ mài mòn men răng đang ở trạng thái dễ tổn thương nhất.</p>
      <p><strong>Đúng cách:</strong> Chờ ít nhất 30 phút, hoặc súc miệng nước lọc ngay sau ăn rồi chải răng sau đó.</p>

      <h3>2. Dùng tăm xỉa răng</h3>
      <p>Tăm tre cứng, đầu nhọn có thể gây tổn thương nướu, tạo khe hở giữa các răng theo thời gian, và là nguồn lây nhiễm vi khuẩn.</p>
      <p><strong>Đúng cách:</strong> Dùng chỉ nha khoa hoặc máy tăm nước.</p>

      <h3>3. Chỉ chải 2 mặt ngoài của răng</h3>
      <p>Mặt trong và mặt nhai là nơi mảng bám và vôi răng tích tụ nhiều nhất, nhưng thường bị bỏ qua.</p>
      <p><strong>Đúng cách:</strong> Chải đủ 5 mặt: ngoài, trong, nhai, kẽ răng (dùng chỉ nha khoa).</p>

      <h3>4. Bỏ qua chỉ nha khoa</h3>
      <p>Bàn chải chỉ làm sạch được khoảng 60% bề mặt răng. 40% còn lại (kẽ giữa các răng) chỉ chỉ nha khoa mới tiếp cận được. Đây là nơi sâu răng và viêm nướu thường bắt đầu.</p>

      <h3>5. Không thay bàn chải đúng lúc</h3>
      <p>Lông bàn chải bị tòe ra sau 3 tháng sử dụng trở nên kém hiệu quả 30-40%. Ngoài ra, vi khuẩn tích tụ trên bàn chải cũ.</p>

      <h3>6. Dùng bàn chải lông cứng</h3>
      <p>Lông cứng gây mòn cổ răng và tụt nướu theo thời gian. ADA khuyến nghị dùng lông mềm hoặc siêu mềm (soft/extra-soft).</p>

      <h3>7. Súc miệng ngay sau khi chải răng</h3>
      <p>Súc miệng sau chải răng sẽ rửa trôi fluoride từ kem đánh răng — chất quan trọng nhất giúp bảo vệ men răng.</p>
      <p><strong>Đúng cách:</strong> Nhổ bọt kem ra, KHÔNG súc miệng lại bằng nước. Hoặc dùng nước súc miệng fluoride vào thời điểm khác.</p>

      <h3>8. Bỏ qua khám định kỳ vì "không đau"</h3>
      <p>Sâu răng, bệnh nha chu giai đoạn sớm thường không gây đau. Khi đã đau là bệnh đã tiến triển nặng, cần điều trị phức tạp và tốn kém hơn nhiều.</p>
    `,
  },
  {
    slug: "lua-chon-rang-su-nao-cho-phu-hop",
    title: "Lựa Chọn Loại Răng Sứ Nào Cho Phù Hợp?",
    excerpt: "Sứ Zirconia, Emax, Lava 3M, Cercon — mỗi loại có ưu điểm riêng. Bác sĩ tư vấn cách chọn sứ phù hợp ngân sách và nhu cầu...",
    category: "Răng Sứ",
    date: "2023-12-10",
    readTime: "7 phút",
    author: "Đội ngũ Nha Khoa Tâm An",
    tags: ["răng sứ", "zirconia", "emax", "bọc răng sứ"],
    image: "/images/khach-hang-hai-long-nha-khoa-tam-an-nam-dinh.jpg",
    content: `
      <h2>Phân loại răng sứ hiện nay</h2>
      <p>Thị trường hiện có 3 nhóm chính: sứ toàn phần (full-ceramic), sứ kim loại (PFM), và sứ zirconia — với rất nhiều thương hiệu và phân khúc giá khác nhau.</p>

      <h2>So sánh chi tiết các loại răng sứ phổ biến</h2>

      <h3>1. Sứ Zirconia (Zirconium Dioxide)</h3>
      <p><strong>Ưu điểm:</strong></p>
      <ul>
        <li>Độ bền cơ học cao nhất hiện nay (>1.200 MPa)</li>
        <li>Không chứa kim loại — không gây đen viền nướu</li>
        <li>Biocompatible tuyệt đối — không dị ứng</li>
        <li>Chịu lực nhai tốt, dùng được cho răng hàm</li>
      </ul>
      <p><strong>Nhược điểm:</strong> Màu sắc đục hơn Emax — ít tự nhiên hơn ở răng cửa</p>
      <p><strong>Giá tại Tâm An:</strong> từ 3.000.000đ/răng</p>
      <p><strong>Phù hợp:</strong> Răng hàm, bọc nhiều răng, người muốn độ bền tối đa</p>

      <h3>2. Sứ Emax (Lithium Disilicate)</h3>
      <p><strong>Ưu điểm:</strong></p>
      <ul>
        <li>Thẩm mỹ cao nhất — trong suốt tự nhiên như răng thật</li>
        <li>Màu sắc cực kỳ tự nhiên dưới ánh sáng</li>
        <li>Độ bền tốt (400-500 MPa)</li>
      </ul>
      <p><strong>Nhược điểm:</strong> Không dùng cho răng hàm sau chịu lực lớn; giá cao hơn</p>
      <p><strong>Giá tại Tâm An:</strong> từ 4.500.000đ/răng</p>
      <p><strong>Phù hợp:</strong> Răng cửa, người ưu tiên thẩm mỹ tối đa</p>

      <h3>3. Sứ kim loại (PFM — Porcelain Fused to Metal)</h3>
      <p><strong>Ưu điểm:</strong> Giá thấp, độ bền cao, phù hợp nhiều vị trí</p>
      <p><strong>Nhược điểm:</strong> Viền nướu có thể bị đen sau nhiều năm; dưới ánh sáng mạnh thấy khung kim loại bên trong</p>
      <p><strong>Giá tại Tâm An:</strong> từ 1.500.000đ/răng</p>
      <p><strong>Phù hợp:</strong> Người ngân sách hạn chế, răng vị trí ít thấy</p>

      <h2>Gợi ý lựa chọn theo nhu cầu</h2>
      <ul>
        <li><strong>Thẩm mỹ tối đa:</strong> Emax cho răng cửa + Zirconia cho răng hàm</li>
        <li><strong>Độ bền tối đa:</strong> Zirconia toàn bộ</li>
        <li><strong>Tiết kiệm ngân sách:</strong> PFM hoặc Zirconia phân khúc thấp</li>
        <li><strong>Cân bằng thẩm mỹ/giá:</strong> Zirconia Vita Suprinity hoặc Cercon</li>
      </ul>

      <h2>Quy trình bọc răng sứ tại Tâm An</h2>
      <ol>
        <li>Khám, chụp X-quang, tư vấn chọn loại sứ (miễn phí)</li>
        <li>Mài răng theo tỉ lệ chuẩn (tiết kiệm tối đa răng thật)</li>
        <li>Lấy khuôn răng (hoặc scan kỹ thuật số CAD/CAM)</li>
        <li>Gắn răng tạm trong khi chờ labo</li>
        <li>Thử màu và hình dạng sứ</li>
        <li>Gắn sứ vĩnh viễn</li>
      </ol>
    `,
  },
  {
    slug: "co-can-thiet-dieu-tri-rang-sua-sau",
    title: "Có Cần Thiết Phải Điều Trị Răng Sữa Sâu Không?",
    excerpt: "Nhiều phụ huynh nghĩ răng sữa sẽ thay nên không cần điều trị. Sự thật đáng lo ngại về ảnh hưởng lâu dài...",
    category: "Nha Khoa Trẻ Em",
    date: "2023-11-25",
    readTime: "5 phút",
    author: "Đội ngũ Nha Khoa Tâm An",
    tags: ["răng sữa", "trẻ em", "sâu răng sữa"],
    image: "/images/og-image-nha-khoa-tam-an-nam-dinh.jpg",
    content: `
      <h2>Sai lầm phổ biến của phụ huynh</h2>
      <p>"Răng sữa rồi cũng thay, sâu thì kệ" — đây là suy nghĩ của rất nhiều phụ huynh Việt Nam và là nguyên nhân khiến nhiều trẻ em phải chịu đựng đau đớn không cần thiết và để lại hậu quả lâu dài.</p>

      <h2>Tại sao phải điều trị răng sữa sâu?</h2>

      <h3>1. Ảnh hưởng đến mầm răng vĩnh viễn</h3>
      <p>Mầm răng vĩnh viễn nằm ngay bên dưới chân răng sữa. Khi sâu răng sữa gây viêm tủy hoặc áp xe, vi khuẩn có thể lan xuống và phá hủy mầm răng vĩnh viễn → răng vĩnh viễn mọc ra có thể bị đổi màu, hình dạng bất thường hoặc không mọc được.</p>

      <h3>2. Mất răng sữa sớm gây lệch lạc hàm răng</h3>
      <p>Răng sữa có chức năng "giữ chỗ" cho răng vĩnh viễn. Mất răng sữa quá sớm → răng lân cận xô lấn vào khoảng trống → răng vĩnh viễn mọc lệch, chen chúc → cần niềng răng phức tạp hơn sau này.</p>

      <h3>3. Ảnh hưởng chức năng nhai và phát âm</h3>
      <p>Trẻ bị đau răng sữa thường nhai một bên, ăn kém → ảnh hưởng dinh dưỡng và phát triển. Mất răng cửa sữa có thể ảnh hưởng phát âm trong giai đoạn học nói.</p>

      <h3>4. Đau đớn và tâm lý</h3>
      <p>Trẻ em cảm nhận đau đớn như người lớn. Không điều trị → trẻ chịu đựng đau, mất ngủ, ảnh hưởng học tập. Ngoài ra tạo tâm lý sợ nha khoa từ nhỏ.</p>

      <h2>Khi nào nên đưa trẻ đi khám?</h2>
      <ul>
        <li>Ngay khi trẻ mọc răng sữa đầu tiên (khoảng 6-12 tháng)</li>
        <li>Khám định kỳ 6 tháng/lần từ năm 2 tuổi</li>
        <li>Ngay khi thấy răng có đốm trắng, nâu, lỗ nhỏ</li>
        <li>Khi trẻ kêu đau hoặc từ chối ăn</li>
      </ul>
    `,
  },
  {
    slug: "luu-y-cham-soc-rang-nguoi-dai-thao-duong",
    title: "Lưu Ý Quan Trọng Khi Chăm Sóc Răng Miệng Cho Người Đái Tháo Đường",
    excerpt: "Người đái tháo đường có nguy cơ viêm nha chu cao gấp 3 lần. Hướng dẫn chăm sóc đặc biệt từ bác sĩ Tâm An...",
    category: "Sức Khỏe Toàn Thân",
    date: "2023-11-10",
    readTime: "6 phút",
    author: "Đội ngũ Nha Khoa Tâm An",
    tags: ["đái tháo đường", "bệnh nha chu", "sức khỏe toàn thân"],
    image: "/images/bac-si-dieu-tri-rang-nha-khoa-tam-an-nam-dinh.jpg",
    content: `
      <h2>Mối liên hệ giữa đái tháo đường và sức khỏe răng miệng</h2>
      <p>Đái tháo đường (tiểu đường) và bệnh nha chu có mối liên hệ hai chiều mật thiết — được gọi là "mối quan hệ tương hỗ" trong y văn quốc tế:</p>
      <ul>
        <li>Đái tháo đường làm tăng nguy cơ viêm nha chu <strong>gấp 2-3 lần</strong></li>
        <li>Ngược lại, viêm nha chu nặng làm <strong>tăng HbA1c</strong> — kiểm soát đường huyết kém hơn</li>
      </ul>

      <h2>Tại sao người đái tháo đường dễ bị bệnh nha chu?</h2>
      <ul>
        <li><strong>Hệ miễn dịch suy yếu:</strong> Khả năng chống nhiễm khuẩn giảm, vi khuẩn nha chu phát triển mạnh hơn</li>
        <li><strong>Lưu lượng máu kém:</strong> Nướu và xương ổ răng nhận ít dinh dưỡng, hồi phục chậm</li>
        <li><strong>Glucose trong nước bọt cao:</strong> Môi trường lý tưởng cho vi khuẩn phát triển</li>
        <li><strong>Khô miệng:</strong> Nhiều thuốc tiểu đường gây giảm tiết nước bọt</li>
      </ul>

      <h2>Dấu hiệu cần chú ý ở người đái tháo đường</h2>
      <ul>
        <li>Nướu đỏ, sưng, chảy máu khi chải răng</li>
        <li>Hơi thở hôi dai dẳng</li>
        <li>Răng lung lay</li>
        <li>Vết loét miệng lâu lành (>2 tuần)</li>
        <li>Khô miệng, cảm giác nóng rát trong miệng</li>
        <li>Nhiễm nấm Candida miệng (đốm trắng, đau)</li>
      </ul>

      <h2>Hướng dẫn chăm sóc răng miệng đặc biệt</h2>
      <ol>
        <li><strong>Kiểm soát đường huyết tốt</strong> — đây là biện pháp quan trọng nhất cho sức khỏe nướu</li>
        <li><strong>Khám nha khoa mỗi 3-4 tháng</strong> thay vì 6 tháng như bình thường</li>
        <li><strong>Lấy cao răng thường xuyên</strong> hơn — mảng bám phát triển nhanh hơn</li>
        <li><strong>Thông báo cho bác sĩ nha khoa</strong> về tình trạng đái tháo đường và thuốc đang dùng</li>
        <li><strong>Không nhổ răng hoặc phẫu thuật nha khoa</strong> khi đường huyết chưa ổn định</li>
        <li>Dùng <strong>nước súc miệng kháng khuẩn</strong> (chlorhexidine theo chỉ định)</li>
      </ol>
    `,
  },
  {
    slug: "ngo-nhan-ve-lam-trang-rang-tu-nhien",
    title: "Những Ngộ Nhận Nguy Hiểm Về Làm Trắng Răng Tự Nhiên",
    excerpt: "Chà chanh, baking soda, than hoạt tính... có thực sự làm trắng răng không? Sự thật từ bác sĩ nha khoa...",
    category: "Kiến Thức Chung",
    date: "2023-10-20",
    readTime: "4 phút",
    author: "Đội ngũ Nha Khoa Tâm An",
    tags: ["tẩy trắng răng", "làm trắng răng tự nhiên", "mẹo dân gian"],
    image: "/images/khach-hang-hai-long-nha-khoa-tam-an-nam-dinh.jpg",
    content: `
      <h2>Trend "làm trắng răng tự nhiên" — nguy hiểm hay hiệu quả?</h2>
      <p>Mạng xã hội tràn ngập các video "công thức làm trắng răng tại nhà" với baking soda, nước chanh, dầu dừa, than hoạt tính... Từ góc độ khoa học nha khoa, hầu hết các phương pháp này <strong>không hiệu quả</strong> và nhiều cái <strong>gây hại cho men răng</strong>.</p>

      <h2>5 phương pháp "tự nhiên" phổ biến và sự thật</h2>

      <h3>1. Chà chanh hoặc vỏ cam lên răng</h3>
      <p><strong>Lời quảng cáo:</strong> Acid citric trong chanh giúp tẩy màu răng tự nhiên.</p>
      <p><strong>Sự thật:</strong> Acid citric có pH ~2.0 — cực kỳ mạnh, mòn men răng nhanh chóng. Chỉ cần làm vài lần là men răng đã bị tổn thương không phục hồi được. Tuyệt đối không nên làm!</p>

      <h3>2. Baking soda (Natri Bicarbonate)</h3>
      <p><strong>Lời quảng cáo:</strong> Tẩy các vết bám màu nhờ tính mài mòn nhẹ.</p>
      <p><strong>Sự thật:</strong> Baking soda có tác dụng mài mòn nhẹ, CÓ thể giúp loại bỏ một số vết bám bề mặt. Tuy nhiên không có tác dụng làm trắng thực sự (thay đổi màu sắc bên trong răng). Dùng quá nhiều hoặc quá thường xuyên có thể gây mòn men.</p>

      <h3>3. Oil pulling (súc miệng dầu dừa)</h3>
      <p><strong>Sự thật:</strong> Không có bằng chứng khoa học đủ mạnh về tác dụng làm trắng răng. Có thể giúp giảm vi khuẩn miệng ở mức độ nhỏ, nhưng không thay thế được chải răng và chỉ nha khoa.</p>

      <h3>4. Than hoạt tính (Activated Charcoal)</h3>
      <p><strong>Sự thật:</strong> Độ mài mòn cao, có thể gây mòn men răng theo thời gian. ADA không khuyến nghị. Trớ trêu là than đen có thể nhuộm màu vào các vết nứt nhỏ của men răng.</p>

      <h3>5. Dầu coconut oil swishing</h3>
      <p><strong>Sự thật:</strong> Tương tự oil pulling — không có bằng chứng làm trắng răng.</p>

      <h2>Phương pháp làm trắng răng hiệu quả và an toàn</h2>
      <ul>
        <li><strong>Tẩy trắng tại phòng khám (in-office whitening)</strong> — dùng gel hydrogen peroxide nồng độ cao dưới sự kiểm soát của bác sĩ, kết quả rõ rệt sau 1-2 giờ</li>
        <li><strong>Máng tẩy trắng tại nhà (take-home trays)</strong> — gel nồng độ thấp hơn, đeo 1-2 giờ/ngày trong 2 tuần</li>
        <li><strong>Kem đánh răng whitening</strong> — chỉ giúp duy trì sau khi tẩy, không có hiệu quả tẩy thực sự</li>
      </ul>
      <p>Tại Nha Khoa Tâm An, tẩy trắng răng từ <strong>1.500.000đ</strong> với công nghệ an toàn, không gây ê buốt.</p>
    `,
  },
  {
    slug: "phuc-hinh-nha-khoa-khong-chi-tham-my",
    title: "Phục Hình Nha Khoa — Không Chỉ Dừng Lại Ở Thẩm Mỹ",
    excerpt: "Phục hình đúng cách phục hồi chức năng nhai, ngăn ngừa tiêu xương hàm và bảo vệ sức khỏe toàn thân...",
    category: "Kiến Thức Chung",
    date: "2023-10-05",
    readTime: "5 phút",
    author: "Đội ngũ Nha Khoa Tâm An",
    tags: ["phục hình nha khoa", "mất răng", "tiêu xương hàm", "implant"],
    image: "/images/mat-tien-phong-kham-nha-khoa-tam-an-233b-tran-nhat-duat-nam-dinh.jpg",
    content: `
      <h2>Phục hình nha khoa là gì?</h2>
      <p>Phục hình nha khoa (dental prosthetics/restorative dentistry) là chuyên ngành nha khoa tập trung vào phục hồi cấu trúc và chức năng của răng bị tổn thương hoặc mất. Bao gồm: mão răng, cầu răng, hàm giả tháo lắp, và implant.</p>

      <h2>Hậu quả nghiêm trọng của việc không phục hình răng mất</h2>

      <h3>1. Tiêu xương hàm</h3>
      <p>Đây là hậu quả ít người biết nhưng nghiêm trọng nhất. Xương hàm cần lực nhai từ chân răng để duy trì mật độ (giống như cơ cần được vận động). Khi mất răng, xương ở vùng đó không nhận được kích thích và bắt đầu tiêu biến:</p>
      <ul>
        <li>Năm đầu: mất 25% thể tích xương</li>
        <li>3 năm tiếp theo: mất thêm 40-60%</li>
        <li>Kết quả: khuôn mặt "hóp" vào, trông già hơn tuổi thực; khó thực hiện implant sau này</li>
      </ul>

      <h3>2. Răng bên cạnh và đối diện bị xô lệch</h3>
      <p>Răng có xu hướng di chuyển vào khoảng trống → lệch khớp cắn → đau khớp thái dương hàm (TMJ), mòn răng không đều.</p>

      <h3>3. Ảnh hưởng chức năng tiêu hóa</h3>
      <p>Mất răng hàm → nhai không đủ → dạ dày phải làm việc nhiều hơn → trào ngược, khó tiêu.</p>

      <h3>4. Ảnh hưởng tâm lý và xã hội</h3>
      <p>Mất răng cửa đặc biệt ảnh hưởng đến tự tin khi giao tiếp, nụ cười, phát âm.</p>

      <h2>So sánh các phương pháp phục hình</h2>
      <ul>
        <li><strong>Implant</strong> — tốt nhất, bảo tồn xương hàm, không mài răng lân cận, thẩm mỹ tự nhiên</li>
        <li><strong>Cầu răng sứ</strong> — cần mài 2 răng lân cận, không ngăn được tiêu xương, nhưng chi phí thấp hơn implant</li>
        <li><strong>Hàm giả tháo lắp</strong> — giải pháp tạm thời hoặc cho người nhiều tuổi, chi phí thấp nhất nhưng bất tiện nhất</li>
      </ul>

      <h2>Khi nào nên phục hình?</h2>
      <p>Càng sớm càng tốt sau khi mất răng. Lý tưởng nhất là phục hình trong vòng <strong>3-6 tháng</strong> sau khi nhổ răng để ngăn ngừa tiêu xương và lệch lạc.</p>
    `,
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getRelatedPosts(slug: string, category: string, limit = 10): BlogPost[] {
  const sameCat = blogPosts.filter((p) => p.slug !== slug && p.category === category);
  const otherCat = blogPosts.filter((p) => p.slug !== slug && p.category !== category);
  return [...sameCat, ...otherCat].slice(0, limit);
}
