export interface PriceItem {
  name: string;
  origin?: string;
  warranty?: string;
  unit: string;
  price: string;
  note?: string;
}

export interface PriceCategory {
  id: string;
  label: string;
  groups: {
    title: string;
    items: PriceItem[];
  }[];
}

export const pricingData: PriceCategory[] = [
  {
    id: "tong-quat",
    label: "Nha Khoa Tổng Quát",
    groups: [
      {
        title: "Khám & Chụp phim",
        items: [
          { name: "Khám & Tư vấn tổng quát", unit: "lần", price: "Miễn phí" },
          { name: "Chụp phim PANORAMA toàn cảnh", unit: "lần", price: "90.000đ" },
          { name: "Chụp phim CEFA + mặt phẳng nhai", unit: "lần", price: "150.000đ" },
          { name: "Chụp CT Conebeam 3D", unit: "lần", price: "300.000đ" },
        ],
      },
      {
        title: "Hàn răng trám răng",
        items: [
          { name: "Trám răng sữa", unit: "răng", price: "100.000đ" },
          { name: "Trám bít hố rãnh", unit: "răng", price: "100.000đ" },
          { name: "Sâu đơn giản (S1, S2) - Fuji", unit: "răng", price: "150.000đ" },
          { name: "Sâu sâu (S3) - Fuji", unit: "răng", price: "200.000đ" },
          { name: "Sâu đơn giản (S1, S2) - Composite", unit: "răng", price: "200.000đ" },
          { name: "Sâu sâu (S3) - Composite", unit: "răng", price: "300.000đ" },
          { name: "Trám cổ răng - Composite", unit: "răng", price: "150.000đ" },
          { name: "Tái tạo thẩm mỹ răng", unit: "răng", price: "300.000đ" },
          { name: "Che tủy trực tiếp", unit: "răng", price: "500.000đ" },
        ],
      },
      {
        title: "Lấy cao răng & Điều trị nướu",
        items: [
          { name: "Lấy cao răng nhẹ-vừa + đánh bóng", unit: "2 hàm", price: "100.000đ" },
          { name: "Lấy cao răng nặng + đánh bóng", unit: "2 hàm", price: "150.000đ" },
          { name: "Gói điều trị viêm nướu", unit: "gói", price: "500.000đ" },
        ],
      },
      {
        title: "Điều trị tủy (Máy Rotary)",
        items: [
          { name: "Răng cửa", unit: "răng", price: "200.000đ - 500.000đ" },
          { name: "Răng hàm nhỏ", unit: "răng", price: "400.000đ - 800.000đ" },
          { name: "Răng hàm lớn", unit: "răng", price: "600.000đ - 1.000.000đ" },
        ],
      },
      {
        title: "Các dịch vụ khác",
        items: [
          { name: "Gắn lại mão/cầu", unit: "lần", price: "150.000đ" },
          { name: "Tháo mão (phòng khám)", unit: "lần", price: "Miễn phí" },
          { name: "Tháo mão (nơi khác)", unit: "lần", price: "100.000đ" },
          { name: "Điều chỉnh khớp cắn", unit: "răng", price: "50.000đ" },
          { name: "Thoa Fluoride chống ê buốt", unit: "răng", price: "50.000đ" },
        ],
      },
    ],
  },
  {
    id: "implant",
    label: "Trồng Răng Implant",
    groups: [
      {
        title: "Trụ Implant",
        items: [
          { name: "Megagen (Hàn Quốc Gen 1)", origin: "Hàn Quốc", warranty: "5 năm", unit: "trụ", price: "12.000.000đ" },
          { name: "Osstem SA (Hàn Quốc Gen 2)", origin: "Hàn Quốc", warranty: "5 năm", unit: "trụ", price: "15.000.000đ" },
          { name: "Osstem CA/SOI (Hàn Quốc Gen 3)", origin: "Hàn Quốc", warranty: "7 năm", unit: "trụ", price: "18.000.000đ" },
          { name: "Anyridge (Hàn Quốc Gen 4)", origin: "Hàn Quốc", warranty: "8 năm", unit: "trụ", price: "20.000.000đ" },
          { name: "Hiossen Premium", origin: "Mỹ", warranty: "8 năm", unit: "trụ", price: "20.000.000đ" },
          { name: "Neodent Standard", origin: "Thụy Sĩ", warranty: "8 năm", unit: "trụ", price: "20.000.000đ" },
          { name: "Straumann BLT Premium", origin: "Thụy Sĩ", warranty: "10 năm", unit: "trụ", price: "45.000.000đ", note: "Thương hiệu số 1 thế giới" },
        ],
      },
      {
        title: "Mão Sứ Trên Implant",
        items: [
          { name: "Titanium", warranty: "3 năm", unit: "mão", price: "Miễn phí" },
          { name: "Venus", origin: "Đức", warranty: "5 năm", unit: "mão", price: "500.000đ" },
          { name: "DD Bio Dental Direkt", origin: "Đức", warranty: "5 năm", unit: "mão", price: "2.000.000đ" },
          { name: "Cercon/Ceramill", origin: "Đức", warranty: "7 năm", unit: "mão", price: "3.000.000đ" },
          { name: "HT Smile cao cấp", origin: "Đức", warranty: "10 năm", unit: "mão", price: "8.000.000đ" },
        ],
      },
      {
        title: "Phục Hình Toàn Hàm (All-on-X)",
        items: [
          { name: "Hàm giả Acrylic trên implant", warranty: "5 năm", unit: "hàm", price: "20.000.000đ" },
          { name: "Hàm sứ kim loại", warranty: "7 năm", unit: "hàm", price: "40.000.000đ" },
          { name: "Hàm sứ CAD/CAM kim loại", warranty: "8 năm", unit: "hàm", price: "70.000.000đ" },
        ],
      },
      {
        title: "Thủ Thuật Bổ Sung",
        items: [
          { name: "Ghép xương (1 răng)", unit: "lần", price: "2.000.000đ" },
          { name: "Ghép xương + màng", unit: "lần", price: "5.000.000đ" },
          { name: "Nâng xoang hàm (đường đóng, không ghép xương)", unit: "lần", price: "2.000.000đ" },
          { name: "Trụ titanium abutment", unit: "cái", price: "2.500.000đ" },
          { name: "Trụ zirconia abutment", unit: "cái", price: "5.000.000đ" },
        ],
      },
    ],
  },
  {
    id: "rang-su",
    label: "Răng Sứ Thẩm Mỹ",
    groups: [
      {
        title: "Mão Sứ Cố Định",
        items: [
          { name: "Mão thép không gỉ", unit: "răng", price: "500.000đ" },
          { name: "Ni-Cr hợp kim porcelain", origin: "Mỹ", warranty: "1 năm", unit: "răng", price: "1.000.000đ" },
          { name: "HD Kerox porcelain", origin: "Đức", warranty: "5 năm", unit: "răng", price: "2.000.000đ" },
          { name: "Crom + Cobalt porcelain", origin: "Mỹ", warranty: "5 năm", unit: "răng", price: "2.500.000đ" },
          { name: "Venus porcelain", origin: "Đức", warranty: "5 năm", unit: "răng", price: "2.500.000đ" },
          { name: "Zirconia porcelain", origin: "Đức", warranty: "5 năm", unit: "răng", price: "4.000.000đ" },
          { name: "DD Bio Dental Direkt", origin: "Đức", warranty: "6 năm", unit: "răng", price: "4.000.000đ" },
          { name: "Cercon porcelain", origin: "Đức", warranty: "7 năm", unit: "răng", price: "5.000.000đ" },
          { name: "Nacera Pearl", origin: "Đức", warranty: "10 năm", unit: "răng", price: "8.000.000đ" },
          { name: "Lava 3M", origin: "Mỹ", warranty: "15 năm", unit: "răng", price: "10.000.000đ", note: "Bảo hành lâu nhất" },
        ],
      },
      {
        title: "Inlay / Onlay",
        items: [
          { name: "Ceramay", origin: "Đức", warranty: "5 năm", unit: "răng", price: "3.000.000đ" },
          { name: "Emax/CAD", origin: "Đức", warranty: "7 năm", unit: "răng", price: "4.000.000đ" },
          { name: "Lisi Press", origin: "Nhật", warranty: "10 năm", unit: "răng", price: "5.000.000đ" },
        ],
      },
      {
        title: "Veneer / Table Top / Endocrown",
        items: [
          { name: "Ceramay Veneer", origin: "Đức", warranty: "5 năm", unit: "răng", price: "4.000.000đ" },
          { name: "Emax Press/CAD Veneer", origin: "Đức", warranty: "7 năm", unit: "răng", price: "5.000.000đ - 6.000.000đ" },
          { name: "Lisi Veneer", origin: "Nhật", warranty: "10 năm", unit: "răng", price: "7.000.000đ" },
          { name: "Celtra Press", origin: "Mỹ", warranty: "12 năm", unit: "răng", price: "10.000.000đ" },
        ],
      },
    ],
  },
  {
    id: "nieng-rang",
    label: "Niềng Răng",
    groups: [
      {
        title: "Chỉnh Nha Hàm Răng Hỗn Hợp (Trẻ Em)",
        items: [
          { name: "Hàm tháo lắp (1 hàm)", unit: "hàm", price: "5.000.000đ" },
          { name: "Chỉnh 4 răng cửa", unit: "gói", price: "10.000.000đ" },
          { name: "Khí cụ chống thói quen xấu", unit: "cái", price: "5.000.000đ" },
          { name: "Hàm giữ khoảng", unit: "cái", price: "3.000.000đ" },
        ],
      },
      {
        title: "Chỉnh Nha Hàm Răng Vĩnh Viễn",
        items: [
          { name: "Mắc cài kim loại - Đơn giản", unit: "2 hàm", price: "25.000.000đ" },
          { name: "Mắc cài kim loại - Trung bình", unit: "2 hàm", price: "35.000.000đ" },
          { name: "Mắc cài kim loại - Phức tạp + nhổ răng", unit: "2 hàm", price: "45.000.000đ" },
          { name: "Nâng cấp sang sứ/sapphire", unit: "2 hàm", price: "+10.000.000đ" },
          { name: "Nâng cấp sang sứ tự buộc", unit: "2 hàm", price: "+20.000.000đ" },
          { name: "Invisalign (khay trong suốt)", unit: "2 hàm", price: "70.000.000đ - 120.000.000đ", note: "Thẩm mỹ nhất" },
          { name: "Niềng mặt trong (Lingual)", unit: "2 hàm", price: "50.000.000đ - 70.000.000đ" },
          { name: "Hàm duy trì (Retainer)", unit: "hàm", price: "500.000đ" },
        ],
      },
      {
        title: "Khí Cụ Chức Năng",
        items: [
          { name: "Hàm Frankel", unit: "cái", price: "5.000.000đ" },
          { name: "Twin block + overlay", unit: "bộ", price: "13.000.000đ" },
          { name: "Khí cụ chức năng", unit: "cái", price: "15.000.000đ" },
          { name: "Tiểu phẫu thắng môi", unit: "lần", price: "1.000.000đ - 2.000.000đ" },
        ],
      },
    ],
  },
  {
    id: "tay-trang",
    label: "Tẩy Trắng & Đính Đá",
    groups: [
      {
        title: "Tẩy Trắng Răng",
        items: [
          { name: "Opalescence tại nhà", unit: "2 hàm", price: "1.000.000đ" },
          { name: "Laser tại phòng khám", unit: "2 hàm", price: "1.600.000đ" },
          { name: "Laser + Máng Fluoride", unit: "2 hàm", price: "2.000.000đ" },
        ],
      },
      {
        title: "Đính Đá Thẩm Mỹ",
        items: [
          { name: "Đính đá có sẵn", unit: "răng", price: "200.000đ" },
          { name: "Đính đá theo yêu cầu (loại 1)", unit: "răng", price: "700.000đ" },
          { name: "Đính đá theo yêu cầu (loại 2)", unit: "răng", price: "500.000đ" },
        ],
      },
    ],
  },
  {
    id: "nha-chu",
    label: "Điều Trị Nha Chu",
    groups: [
      {
        title: "Điều Trị Nha Chu",
        items: [
          { name: "Gói điều trị viêm nướu cơ bản", unit: "gói", price: "500.000đ" },
          { name: "Cạo vôi dưới nướu (1 vùng)", unit: "vùng", price: "500.000đ - 800.000đ" },
          { name: "Bơm rửa túi nha chu", unit: "lần", price: "200.000đ - 400.000đ" },
          { name: "Điều trị duy trì nha chu", unit: "lần", price: "300.000đ - 500.000đ" },
        ],
      },
    ],
  },
  {
    id: "cuoi-ho-loi",
    label: "Điều Trị Cười Hở Lợi",
    groups: [
      {
        title: "Các Phương Pháp Điều Trị",
        items: [
          { name: "Tư vấn & Chụp phim phân tích nụ cười", unit: "lần", price: "Miễn phí" },
          { name: "Cắt tạo hình nướu (Crown lengthening)", unit: "vùng", price: "Tư vấn trực tiếp" },
          { name: "Botox nướu", unit: "lần", price: "Tư vấn trực tiếp" },
        ],
      },
    ],
  },
];
