import { SITE_URL } from "@/lib/site";

export const clinicInfo = {
  name: "Phòng Khám Nha Khoa Tâm An",
  shortName: "Nha Khoa Tâm An",
  tagline: "Nụ Cười Tỏa Sáng - Cuộc Sống Thay Đổi",
  description:
    "Phòng Khám Nha Khoa Tâm An tại Nam Định - Ứng dụng công nghệ Flapless Implant Nhật Bản, Robot X-Guide chính xác 0.1mm, CAD/CAM hiện đại. Tư vấn và chụp X-quang miễn phí.",
  address: "233B Trần Nhật Duật, Phường Nam Định, Tỉnh Ninh Bình",
  phone: "0912 606 258",
  phoneHref: "tel:0912606258",
  zalo: "0912606258",
  zaloHref: "https://zalo.me/0912606258",
  email: "nhakhoatamannamdinh@gmail.com",
  website: SITE_URL,
  mapEmbed:
    "https://maps.google.com/maps?q=Nha+Khoa+Tam+An+233B+Tran+Nhat+Duat+Nam+Dinh&output=embed",
  mapLink: "https://maps.app.goo.gl/q2Hb27WDB1L3b3dCA",
  workingHours: [
    { day: "Thứ 2 – Chủ Nhật", time: "08:00–11:00 & 14:00–19:00" },
  ],
  stats: [
    { label: "Khách hàng hài lòng", value: "5.000+", icon: "Users" },
    { label: "Năm kinh nghiệm", value: "10+", icon: "Award" },
    { label: "Dịch vụ nha khoa", value: "8", icon: "Sparkles" },
    { label: "Tư vấn miễn phí", value: "100%", icon: "Heart" },
  ],
  technologies: [
    {
      name: "Flapless Implant",
      desc: "Công nghệ cắm implant không rạch nướu từ Nhật Bản",
      icon: "Zap",
    },
    {
      name: "Conebeam CT 3D",
      desc: "Chụp phim toàn cảnh 3D, phân tích xương hàm chính xác",
      icon: "Scan",
    },
    {
      name: "Robot X-Guide",
      desc: "Định vị implant tự động, chính xác đến 0.1mm",
      icon: "Bot",
    },
    {
      name: "CAD/CAM",
      desc: "Thiết kế và gia công mão sứ bằng máy tính",
      icon: "Cpu",
    },
  ],
  whyChooseUs: [
    {
      title: "Công Nghệ Nhật Bản",
      desc: "Flapless Implant tiên tiến, không rạch nướu, hồi phục nhanh chóng",
      icon: "Zap",
    },
    {
      title: "Tư Vấn Miễn Phí",
      desc: "Khám và tư vấn hoàn toàn miễn phí, không áp lực dịch vụ",
      icon: "Gift",
    },
    {
      title: "Giá Cả Hợp Lý",
      desc: "Bảng giá công khai, minh bạch. Nhiều lựa chọn phù hợp ngân sách",
      icon: "BadgePercent",
    },
    {
      title: "Đội Ngũ Chuyên Nghiệp",
      desc: "Bác sĩ tốt nghiệp Đại học Y, nhiều năm kinh nghiệm, tận tâm với bệnh nhân",
      icon: "GraduationCap",
    },
  ],
  mission:
    "Mang đến trải nghiệm dịch vụ nha khoa chất lượng cao, đạt tiêu chuẩn quốc tế với chi phí hợp lý, bằng sự uy tín và chuyên môn của đội ngũ y bác sĩ.",
  vision:
    "Trở thành phòng khám nha khoa hàng đầu tại Nam Định và các tỉnh lân cận, nơi mỗi bệnh nhân được chăm sóc toàn diện cả về y đức và chuyên môn.",
};

export type ClinicInfo = typeof clinicInfo;
