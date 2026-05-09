export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  service: string;
  rating: number;
  avatar?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Bà Nguyễn Thu Trang",
    role: "Giám đốc Nhà hàng Ao Quê",
    content:
      "Bác sĩ giỏi, các bạn y tá nhiệt tình. Tôi rất sợ đau nhưng qua khám bệnh rất nhẹ nhàng, không đau như tôi tưởng. Sẽ giới thiệu bạn bè đến đây!",
    service: "Nha Khoa Tổng Quát",
    rating: 5,
    avatar: "/images/khach-hang-hai-long-nha-khoa-tam-an-nam-dinh.jpg",
  },
  {
    id: 2,
    name: "Anh Nguyễn Hoàng An",
    role: "Khách hàng",
    content:
      "Phòng khám có bác sĩ tốt nghiệp Đại học Y, chụp X-quang miễn phí rất tiện. Cơ sở vật chất hiện đại, sạch sẽ. Cuối tuần hơi đông nên nên đặt lịch trước.",
    service: "Trồng Răng Implant",
    rating: 5,
  },
  {
    id: 3,
    name: "Anh Dũng",
    role: "Công ty Co-farming",
    content:
      "Đội ngũ nhân viên bác sĩ, y tá làm việc rất chuyên nghiệp, chu đáo, nhẹ nhàng. Bác sĩ quan tâm thoải mái cho bệnh nhân từ đầu đến cuối quá trình điều trị. Tôi rất hài lòng.",
    service: "Răng Sứ Thẩm Mỹ",
    rating: 5,
  },
  {
    id: 4,
    name: "Bà Nguyễn Thanh Nguyệt",
    role: "Kế toán",
    content:
      "Dịch vụ rất ok! Đội ngũ trợ lý và bác sĩ tư vấn rất nhiệt tình. Phòng khám sang trọng, thanh lịch. Chắc chắn sẽ giới thiệu bạn bè và người thân đến điều trị.",
    service: "Niềng Răng",
    rating: 5,
  },
  {
    id: 5,
    name: "Anh Hưng",
    role: "Thanh Xuân",
    content:
      "Bác sĩ thân thiện, nhân viên nhiệt tình quá trời. Nhổ răng khôn mà tôi cứ tưởng sẽ rất đau và sợ, nhưng đến đây cảm thấy như ở nhà vậy. Cảm ơn phòng khám!",
    service: "Nhổ Răng Khôn",
    rating: 5,
  },
];
